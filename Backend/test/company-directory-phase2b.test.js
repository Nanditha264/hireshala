import test, { mock } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

// Models & Schemas
import Company, { COMPANY_VERIFICATION_STATUS } from "../src/modules/company/models/company.model.js";
import Recruiter from "../src/modules/recruiter/models/recruiter.model.js";
import Job from "../src/modules/job/models/job.model.js";
import Internship from "../src/modules/internship/models/internship.model.js";

// Validations
import {
  directoryQuerySchema,
  notListedQuerySchema,
  promoteCompanySchema,
} from "../src/modules/company/validations/company.validation.js";

// Services & Repositories
import {
  getDirectoryCompaniesService,
  getNotListedCompaniesService,
  promoteCompanyService,
  verifyCompanyService,
  deleteCompanyService,
  createCompanyService,
  normalizeCompanyName,
} from "../src/modules/company/services/company.service.js";

import {
  getDirectoryCompanies,
  getDirectoryCompaniesCount,
  getNotListedCompanies,
  getNotListedCompaniesCount,
  findCompanyByNormalizedName,
  countProtectedRecordsForCompany,
} from "../src/modules/company/repositories/company.repository.js";

import { updateRecruiterProfile } from "../src/modules/recruiter/services/profile.service.js";

// Middlewares
import { authMiddleware } from "../src/middlewares/auth.middleware.js";
import { adminMiddleware } from "../src/modules/company/permissions/company.permissions.js";

/* -------------------------------------------------------------------------- */
/* PHASE 2B MASTER TEST SUITE: DYNAMIC COMPANY DIRECTORY & RECRUITER SELECTION */
/* -------------------------------------------------------------------------- */

test("SCENARIO 1: Directory returns only VERIFIED companies", async (t) => {
  const verifiedCompanyId = new mongoose.Types.ObjectId();
  const mockAggregateData = [
    {
      _id: verifiedCompanyId,
      id: verifiedCompanyId,
      organizationName: "Tech Pioneers Inc",
      companyName: "Tech Pioneers Inc",
      logo: "https://res.cloudinary.com/demo/image/upload/tech.png",
      companyIcon: "https://res.cloudinary.com/demo/image/upload/tech.png",
      website: "https://techpioneers.io",
      companyWebsite: "https://techpioneers.io",
      industry: "Technology",
      companyType: "MNC",
      location: "Bengaluru",
      verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
      totalRecruiters: 2,
      totalPost: 5,
      totalSelections: 12,
    },
  ];

  let aggregatePipelineReceived = null;
  t.mock.method(Company, "aggregate", async (pipeline) => {
    aggregatePipelineReceived = pipeline;
    return mockAggregateData;
  });

  t.mock.method(Company, "countDocuments", async (filter) => {
    assert.strictEqual(
      filter.verificationStatus,
      COMPANY_VERIFICATION_STATUS.VERIFIED,
      "Count filter must target only VERIFIED companies"
    );
    return 1;
  });

  const result = await getDirectoryCompaniesService({ page: 1, limit: 10 });

  assert.ok(result.companies, "Must return companies array");
  assert.strictEqual(result.companies.length, 1);
  assert.strictEqual(result.companies[0].verificationStatus, COMPANY_VERIFICATION_STATUS.VERIFIED);
  assert.strictEqual(result.pagination.total, 1);

  // Verify the pipeline match stage enforced VERIFIED status
  const matchStage = aggregatePipelineReceived[0].$match;
  assert.strictEqual(
    matchStage.verificationStatus,
    COMPANY_VERIFICATION_STATUS.VERIFIED,
    "Aggregation pipeline must filter strictly by VERIFIED status"
  );
});

test("SCENARIO 2: Directory pagination and search filters", async (t) => {
  // Test validation schema parsing
  const parsedQuery = directoryQuerySchema.parse({
    page: "2",
    limit: "15",
    search: "  Alpha  ",
    companyType: "  Startup  ",
    industry: "  Fintech  ",
  });

  assert.strictEqual(parsedQuery.page, 2);
  assert.strictEqual(parsedQuery.limit, 15);
  assert.strictEqual(parsedQuery.search, "Alpha");
  assert.strictEqual(parsedQuery.companyType, "Startup");
  assert.strictEqual(parsedQuery.industry, "Fintech");

  let matchStageInspected = null;
  t.mock.method(Company, "aggregate", async (pipeline) => {
    matchStageInspected = pipeline[0].$match;
    return [];
  });

  t.mock.method(Company, "countDocuments", async (match) => {
    assert.strictEqual(match.verificationStatus, COMPANY_VERIFICATION_STATUS.VERIFIED);
    assert.strictEqual(match.organizationName.$options, "i");
    assert.strictEqual(match.organizationName.$regex, "Alpha");
    return 0;
  });

  const result = await getDirectoryCompaniesService(parsedQuery);
  assert.strictEqual(result.pagination.page, 2);
  assert.strictEqual(result.pagination.limit, 15);
  assert.strictEqual(matchStageInspected.verificationStatus, COMPANY_VERIFICATION_STATUS.VERIFIED);
  assert.strictEqual(matchStageInspected.organizationName.$regex, "Alpha");
  assert.strictEqual(matchStageInspected.companyType.$regex, "^Startup$");
  assert.strictEqual(matchStageInspected.industry.$regex, "^Fintech$");
});

test("SCENARIO 3: Directory counts (totalRecruiters, totalPost, totalSelections)", async (t) => {
  const compId = new mongoose.Types.ObjectId();
  t.mock.method(Company, "aggregate", async () => [
    {
      _id: compId,
      id: compId,
      organizationName: "Global Solutions",
      companyName: "Global Solutions",
      logo: "https://example.com/logo.png",
      companyIcon: "https://example.com/logo.png",
      website: "https://globalsolutions.com",
      companyWebsite: "https://globalsolutions.com",
      industry: "Consulting",
      verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
      totalRecruiters: 4,
      totalPost: 9,
      totalSelections: 27,
    },
  ]);
  t.mock.method(Company, "countDocuments", async () => 1);

  const result = await getDirectoryCompaniesService();
  const item = result.companies[0];

  assert.strictEqual(typeof item.totalRecruiters, "number");
  assert.strictEqual(typeof item.totalPost, "number");
  assert.strictEqual(typeof item.totalSelections, "number");
  assert.strictEqual(item.totalRecruiters, 4);
  assert.strictEqual(item.totalPost, 9);
  assert.strictEqual(item.totalSelections, 27);
  // Verify dual property aliases for frontend UI compatibility
  assert.strictEqual(item.companyName, item.organizationName);
  assert.strictEqual(item.companyIcon, item.logo);
  assert.strictEqual(item.companyWebsite, item.website);
});

test("SCENARIO 4: Not Listed returns pending submissions", async (t) => {
  const pendingId = new mongoose.Types.ObjectId();
  let pipelineInspected = null;

  t.mock.method(Company, "aggregate", async (pipeline) => {
    pipelineInspected = pipeline;
    return [
      {
        _id: pendingId,
        id: pendingId,
        organizationName: "Pending Ventures",
        companyName: "Pending Ventures",
        verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
        status: "Pending Approval",
        recruiterName: "Vikram Sharma",
        workEmail: "vikram@pendingventures.io",
        mobileNo: "9876543210",
        requestedAt: new Date("2026-02-01"),
      },
    ];
  });
  t.mock.method(Company, "countDocuments", async (match) => {
    assert.strictEqual(match.verificationStatus, COMPANY_VERIFICATION_STATUS.PENDING);
    return 1;
  });

  const result = await getNotListedCompaniesService({ page: 1, limit: 10 });
  assert.strictEqual(result.companies.length, 1);
  assert.strictEqual(result.companies[0].verificationStatus, COMPANY_VERIFICATION_STATUS.PENDING);
  assert.strictEqual(result.companies[0].status, "Pending Approval");

  const matchFilter = pipelineInspected[0].$match;
  assert.strictEqual(matchFilter.verificationStatus, COMPANY_VERIFICATION_STATUS.PENDING);
});

test("SCENARIO 5: Not Listed includes recruiter details (recruiterName, workEmail, mobileNo, requestedAt)", async (t) => {
  const mockRequestedAt = new Date("2026-03-01T10:00:00.000Z");
  t.mock.method(Company, "aggregate", async () => [
    {
      _id: new mongoose.Types.ObjectId(),
      organizationName: "Unlisted Logistics",
      companyName: "Unlisted Logistics",
      recruiterName: "Aarav Patel",
      workEmail: "aarav@logistics.in",
      mobileNo: "+91 9123456789",
      requestedAt: mockRequestedAt,
      createdAt: mockRequestedAt,
      totalRecruiters: 1,
      totalPost: 0,
      totalSelections: 0,
    },
  ]);
  t.mock.method(Company, "countDocuments", async () => 1);

  const result = await getNotListedCompaniesService();
  const company = result.companies[0];

  assert.strictEqual(company.recruiterName, "Aarav Patel");
  assert.strictEqual(company.workEmail, "aarav@logistics.in");
  assert.strictEqual(company.mobileNo, "+91 9123456789");
  assert.strictEqual(company.requestedAt, mockRequestedAt);
  assert.strictEqual(company.totalRecruiters, 1);
});

test("SCENARIO 6: Unauthenticated admin operation is rejected (401)", async () => {
  const req = {
    cookies: {},
    headers: {},
  };
  const res = {};
  let nextError = null;
  const next = (err) => {
    nextError = err;
  };

  await authMiddleware(req, res, next);
  assert.ok(nextError, "authMiddleware must reject unauthenticated requests");
  assert.strictEqual(nextError.statusCode, 401);
  assert.strictEqual(nextError.code, "ACCESS_TOKEN_MISSING");
});

test("SCENARIO 7: Non-admin promotion is rejected (403)", async () => {
  const req = {
    user: {
      id: new mongoose.Types.ObjectId().toString(),
      role: "recruiter",
    },
  };
  const res = {};
  let nextError = null;
  const next = (err) => {
    nextError = err;
  };

  await adminMiddleware(req, res, next);
  assert.ok(nextError, "adminMiddleware must reject non-admin users");
  assert.strictEqual(nextError.statusCode, 403);
  assert.match(nextError.message, /only admin/i);
});

test("SCENARIO 8: Admin promotion updates existing document in-place", async (t) => {
  const pendingId = new mongoose.Types.ObjectId();
  const adminId = new mongoose.Types.ObjectId();

  const mockPendingDoc = {
    _id: pendingId,
    organizationName: "NextGen Robotics",
    verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
    companyType: "",
    industry: "Robotics",
    createdBy: new mongoose.Types.ObjectId(),
    createdByModel: "Recruiter",
  };

  let updateCalledWith = null;

  t.mock.method(Company, "findById", async (id) => {
    if (String(id) === String(pendingId)) return mockPendingDoc;
    return null;
  });

  t.mock.method(Company, "findOne", async () => null); // No duplicate name collision

  t.mock.method(Company, "findByIdAndUpdate", async (id, update, options) => {
    updateCalledWith = { id, update, options };
    return {
      ...mockPendingDoc,
      ...update.$set,
      verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
      isVerified: true,
      verifiedBy: adminId,
    };
  });

  t.mock.method(Recruiter, "updateMany", async () => ({ modifiedCount: 1 }));

  const promoted = await promoteCompanyService(
    pendingId,
    {
      companyType: "Startup",
      website: "https://nextgenrobotics.ai",
      location: "Pune, India",
    },
    adminId
  );

  assert.strictEqual(promoted.verificationStatus, COMPANY_VERIFICATION_STATUS.VERIFIED);
  assert.strictEqual(promoted.companyType, "Startup");
  assert.strictEqual(promoted.website, "https://nextgenrobotics.ai");
  assert.strictEqual(String(updateCalledWith.id), String(pendingId));
  assert.strictEqual(updateCalledWith.update.$set.verificationStatus, COMPANY_VERIFICATION_STATUS.VERIFIED);
});

test("SCENARIO 9: Company _id remains unchanged after promotion", async (t) => {
  const originalCompanyId = new mongoose.Types.ObjectId();
  const originalDoc = {
    _id: originalCompanyId,
    organizationName: "CloudScale Systems",
    verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
  };

  t.mock.method(Company, "findById", async () => originalDoc);
  t.mock.method(Company, "findOne", async () => null);
  t.mock.method(Company, "findByIdAndUpdate", async (id, update) => ({
    _id: originalCompanyId,
    ...originalDoc,
    ...update.$set,
  }));
  t.mock.method(Recruiter, "updateMany", async () => ({}));

  const promoted = await promoteCompanyService(originalCompanyId, {}, new mongoose.Types.ObjectId());
  assert.strictEqual(
    String(promoted._id),
    String(originalCompanyId),
    "Promoted company must retain exact same _id"
  );
});

test("SCENARIO 10: Promotion rejects invalid IDs (400)", async () => {
  await assert.rejects(
    async () => {
      await promoteCompanyService("invalid-id-format", {}, new mongoose.Types.ObjectId());
    },
    (err) => {
      assert.strictEqual(err.statusCode, 400);
      assert.match(err.message, /invalid company id/i);
      return true;
    }
  );
});

test("SCENARIO 11: Duplicate promotion is rejected with 409 if verified company with same name exists", async (t) => {
  const pendingId = new mongoose.Types.ObjectId();
  const existingVerifiedId = new mongoose.Types.ObjectId();

  t.mock.method(Company, "findById", async () => ({
    _id: pendingId,
    organizationName: "Apex Software",
    verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
  }));

  // Mock finding an already existing verified company with the same name
  t.mock.method(Company, "findOne", async (filter) => {
    if (filter.verificationStatus === COMPANY_VERIFICATION_STATUS.VERIFIED) {
      return {
        _id: existingVerifiedId,
        organizationName: "Apex Software",
        verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
      };
    }
    return null;
  });

  await assert.rejects(
    async () => {
      await promoteCompanyService(
        pendingId,
        { organizationName: "Apex Software" },
        new mongoose.Types.ObjectId()
      );
    },
    (err) => {
      assert.strictEqual(err.statusCode, 409);
      assert.match(err.message, /already exists in the directory/i);
      return true;
    }
  );
});

test("SCENARIO 12: Pending company deletion succeeds when safe", async (t) => {
  const pendingId = new mongoose.Types.ObjectId();
  const adminUser = { id: new mongoose.Types.ObjectId(), role: "admin" };

  t.mock.method(Company, "findById", async () => ({
    _id: pendingId,
    organizationName: "SafeToDelete Inc",
    verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
  }));

  // No jobs or internships
  t.mock.method(Job, "countDocuments", async () => 0);
  t.mock.method(Internship, "countDocuments", async () => 0);

  let unlinkedRecruitersFilter = null;
  t.mock.method(Recruiter, "updateMany", async (filter, update) => {
    unlinkedRecruitersFilter = filter;
    assert.strictEqual(update.$set.companyId, null);
    return { modifiedCount: 1 };
  });

  let deletedCompanyId = null;
  t.mock.method(Company, "findByIdAndDelete", async (id) => {
    deletedCompanyId = id;
    return { _id: id };
  });

  const result = await deleteCompanyService(pendingId, adminUser);
  assert.strictEqual(result.message, "Pending company submission deleted successfully.");
  assert.strictEqual(String(deletedCompanyId), String(pendingId));
  assert.strictEqual(String(unlinkedRecruitersFilter.companyId), String(pendingId));
});

test("SCENARIO 13: Deletion is rejected (409) when active jobs/internships reference the company", async (t) => {
  const pendingId = new mongoose.Types.ObjectId();
  const adminUser = { id: new mongoose.Types.ObjectId(), role: "admin" };

  t.mock.method(Company, "findById", async () => ({
    _id: pendingId,
    organizationName: "HasJobs Corp",
    verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
  }));

  // 2 jobs reference this company
  t.mock.method(Job, "countDocuments", async () => 2);
  t.mock.method(Internship, "countDocuments", async () => 0);

  await assert.rejects(
    async () => {
      await deleteCompanyService(pendingId, adminUser);
    },
    (err) => {
      assert.strictEqual(err.statusCode, 409);
      assert.match(err.message, /protected records \(2 jobs, 0 internships\) reference this company/i);
      return true;
    }
  );
});

test("SCENARIO 14: Verified company deletion through pending workflow is rejected (400)", async (t) => {
  const verifiedId = new mongoose.Types.ObjectId();
  const adminUser = { id: new mongoose.Types.ObjectId(), role: "admin" };

  t.mock.method(Company, "findById", async () => ({
    _id: verifiedId,
    organizationName: "Enterprise Holdings",
    verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
  }));

  await assert.rejects(
    async () => {
      await deleteCompanyService(verifiedId, adminUser);
    },
    (err) => {
      assert.strictEqual(err.statusCode, 400);
      assert.match(err.message, /cannot delete a verified company through the pending company workflow/i);
      return true;
    }
  );
});

test("SCENARIO 15: Recruiter selects a verified company successfully", async (t) => {
  const recruiterUserId = new mongoose.Types.ObjectId();
  const recruiterDocId = new mongoose.Types.ObjectId();
  const verifiedCompanyId = new mongoose.Types.ObjectId();

  const mockRecruiter = {
    _id: recruiterDocId,
    userId: recruiterUserId,
    companyName: "Old Name",
    companyId: null,
  };

  const mockCompany = {
    _id: verifiedCompanyId,
    organizationName: "Google India",
    verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
  };

  t.mock.method(Recruiter, "findOne", async () => mockRecruiter);
  t.mock.method(Company, "findById", async () => mockCompany);

  let linkUpdate = null;
  t.mock.method(Recruiter, "findByIdAndUpdate", async (id, update) => {
    linkUpdate = update;
    return {
      ...mockRecruiter,
      companyId: verifiedCompanyId,
      companyName: mockCompany.organizationName,
    };
  });

  const selected = await createCompanyService(
    { companyId: verifiedCompanyId.toString() },
    recruiterUserId
  );

  assert.strictEqual(String(selected._id), String(verifiedCompanyId));
  assert.strictEqual(String(linkUpdate.$set.companyId), String(verifiedCompanyId));
  assert.strictEqual(linkUpdate.$set.companyName, "Google India");
});

test("SCENARIO 16: Recruiter cannot select pending or rejected companies", async (t) => {
  const recruiterUserId = new mongoose.Types.ObjectId();
  const pendingCompanyId = new mongoose.Types.ObjectId();
  const rejectedCompanyId = new mongoose.Types.ObjectId();

  t.mock.method(Recruiter, "findOne", async () => ({
    _id: new mongoose.Types.ObjectId(),
    userId: recruiterUserId,
  }));

  t.mock.method(Company, "findById", async (id) => {
    if (String(id) === String(pendingCompanyId)) {
      return {
        _id: pendingCompanyId,
        organizationName: "Pending Inc",
        verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
      };
    }
    if (String(id) === String(rejectedCompanyId)) {
      return {
        _id: rejectedCompanyId,
        organizationName: "Rejected Inc",
        verificationStatus: COMPANY_VERIFICATION_STATUS.REJECTED,
      };
    }
    return null;
  });

  // Rejects pending company selection
  await assert.rejects(
    async () => {
      await createCompanyService({ companyId: pendingCompanyId.toString() }, recruiterUserId);
    },
    (err) => {
      assert.strictEqual(err.statusCode, 400);
      assert.match(err.message, /only verified companies can be selected/i);
      return true;
    }
  );

  // Rejects rejected company selection
  await assert.rejects(
    async () => {
      await createCompanyService({ companyId: rejectedCompanyId.toString() }, recruiterUserId);
    },
    (err) => {
      assert.strictEqual(err.statusCode, 400);
      assert.match(err.message, /only verified companies can be selected/i);
      return true;
    }
  );
});

test("SCENARIO 17: Unlisted company submission creates a pending record", async (t) => {
  const recruiterUserId = new mongoose.Types.ObjectId();
  const recruiterDocId = new mongoose.Types.ObjectId();
  const newCompanyId = new mongoose.Types.ObjectId();

  t.mock.method(Recruiter, "findOne", async () => ({
    _id: recruiterDocId,
    userId: recruiterUserId,
  }));

  // No duplicate verified or pending matches
  t.mock.method(Company, "findOne", async () => null);

  let createdCompanyPayload = null;
  t.mock.method(Company, "create", async (payload) => {
    createdCompanyPayload = payload;
    return {
      _id: newCompanyId,
      ...payload,
    };
  });

  t.mock.method(Recruiter, "findByIdAndUpdate", async () => ({
    _id: recruiterDocId,
    companyId: newCompanyId,
  }));

  const created = await createCompanyService(
    {
      organizationName: "Brand New Unlisted Tech",
      industry: "AI",
      companyType: "Startup",
      website: "https://brandnew.ai",
      contactNumber: "9876543210",
      officialEmail: "contact@brandnew.ai",
      location: "Noida",
    },
    recruiterUserId
  );

  assert.strictEqual(created.verificationStatus, COMPANY_VERIFICATION_STATUS.PENDING);
  assert.strictEqual(createdCompanyPayload.verificationStatus, COMPANY_VERIFICATION_STATUS.PENDING);
  assert.strictEqual(String(createdCompanyPayload.createdBy), String(recruiterDocId));
  assert.strictEqual(createdCompanyPayload.createdByModel, "Recruiter");
});

test("SCENARIO 18: Duplicate verified company submission links existing record", async (t) => {
  const recruiterUserId = new mongoose.Types.ObjectId();
  const recruiterDocId = new mongoose.Types.ObjectId();
  const existingVerifiedId = new mongoose.Types.ObjectId();

  t.mock.method(Recruiter, "findOne", async () => ({
    _id: recruiterDocId,
    userId: recruiterUserId,
  }));

  const existingVerifiedCompany = {
    _id: existingVerifiedId,
    organizationName: "Infosys Limited",
    verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
  };

  // FindOne matches existing verified
  t.mock.method(Company, "findOne", async (filter) => {
    if (filter.verificationStatus === COMPANY_VERIFICATION_STATUS.VERIFIED) {
      return existingVerifiedCompany;
    }
    return null;
  });

  let createCompanyCalled = false;
  t.mock.method(Company, "create", async () => {
    createCompanyCalled = true;
  });

  let linkedCompanyId = null;
  t.mock.method(Recruiter, "findByIdAndUpdate", async (id, update) => {
    linkedCompanyId = update.$set.companyId;
    return { _id: recruiterDocId, ...update.$set };
  });

  // Submit manual company name with whitespace and differing case
  const result = await createCompanyService(
    { organizationName: "  infosys limited  " },
    recruiterUserId
  );

  assert.strictEqual(createCompanyCalled, false, "Must not create a new company document");
  assert.strictEqual(String(result._id), String(existingVerifiedId));
  assert.strictEqual(String(linkedCompanyId), String(existingVerifiedId));
});

test("SCENARIO 19: Duplicate pending company submission links existing pending record without duplicate", async (t) => {
  const recruiterUserId = new mongoose.Types.ObjectId();
  const recruiterDocId = new mongoose.Types.ObjectId();
  const existingPendingId = new mongoose.Types.ObjectId();

  t.mock.method(Recruiter, "findOne", async () => ({
    _id: recruiterDocId,
    userId: recruiterUserId,
  }));

  const existingPendingCompany = {
    _id: existingPendingId,
    organizationName: "Zeta Innovations",
    verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
  };

  t.mock.method(Company, "findOne", async (filter) => {
    if (filter.verificationStatus === COMPANY_VERIFICATION_STATUS.PENDING) {
      return existingPendingCompany;
    }
    return null;
  });

  let createCompanyCalled = false;
  t.mock.method(Company, "create", async () => {
    createCompanyCalled = true;
  });

  let linkedCompanyId = null;
  t.mock.method(Recruiter, "findByIdAndUpdate", async (id, update) => {
    linkedCompanyId = update.$set.companyId;
    return { _id: recruiterDocId, ...update.$set };
  });

  const result = await createCompanyService(
    { organizationName: "  zeta innovations  " },
    recruiterUserId
  );

  assert.strictEqual(createCompanyCalled, false, "Must not create a duplicate pending company document");
  assert.strictEqual(String(result._id), String(existingPendingId));
  assert.strictEqual(String(linkedCompanyId), String(existingPendingId));
});

test("SCENARIO 20: Recruiter companyName and companyId remain synchronized", async (t) => {
  const recruiterUserId = new mongoose.Types.ObjectId();
  const verifiedCompanyId = new mongoose.Types.ObjectId();

  const mockRecruiter = {
    _id: new mongoose.Types.ObjectId(),
    userId: recruiterUserId,
    firstName: "Neha",
    lastName: "Kapoor",
    companyName: "Old Company Name",
    companyId: null,
    toObject() {
      return { ...this };
    },
  };

  const mockCompany = {
    _id: verifiedCompanyId,
    organizationName: "Target Corporation",
    verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
  };

  t.mock.method(Recruiter, "findOne", async () => mockRecruiter);
  t.mock.method(Company, "findById", async () => mockCompany);

  let updatedDataPersisted = null;
  t.mock.method(Recruiter, "findOneAndUpdate", async (filter, update) => {
    updatedDataPersisted = update.$set;
    return { ...mockRecruiter, ...update.$set };
  });

  const updatedRecruiter = await updateRecruiterProfile(recruiterUserId, {
    companyId: verifiedCompanyId.toString(),
  });

  assert.strictEqual(String(updatedDataPersisted.companyId), String(verifiedCompanyId));
  assert.strictEqual(updatedDataPersisted.companyName, "Target Corporation");
  assert.strictEqual(updatedRecruiter.companyName, "Target Corporation");
});

test("SCENARIO 21: Legacy recruiter workflows continue working without companyId", async (t) => {
  const recruiterUserId = new mongoose.Types.ObjectId();

  const mockRecruiter = {
    _id: new mongoose.Types.ObjectId(),
    userId: recruiterUserId,
    firstName: "Rohan",
    lastName: "Verma",
    companyName: "Legacy Tech Works",
    companyId: null,
    toObject() {
      return { ...this };
    },
  };

  t.mock.method(Recruiter, "findOne", async () => mockRecruiter);

  let updatedData = null;
  t.mock.method(Recruiter, "findOneAndUpdate", async (filter, update) => {
    updatedData = update.$set;
    return { ...mockRecruiter, ...update.$set };
  });

  // Legacy update: only updating companyName and contact details, no companyId provided
  const updated = await updateRecruiterProfile(recruiterUserId, {
    companyName: "Updated Legacy Tech Works",
    designation: "Lead Technical Recruiter",
  });

  assert.strictEqual(updatedData.companyName, "Updated Legacy Tech Works");
  assert.strictEqual(updatedData.designation, "Lead Technical Recruiter");
  assert.strictEqual(updatedData.companyId, undefined);
  assert.strictEqual(updated.companyName, "Updated Legacy Tech Works");
});

test("SCENARIO 22: Existing homepage logo functionality and schema integration", () => {
  const newCompany = new Company({
    organizationName: "Omni Corp",
    officialEmail: "info@omnicorp.com",
    contactNumber: "9876543210",
    industry: "Manufacturing",
    location: "Gurugram",
    createdBy: new mongoose.Types.ObjectId(),
    createdByModel: "Admin",
  });

  // Homepage visibility must default to false
  assert.strictEqual(newCompany.showOnWebsite, false);
  assert.strictEqual(newCompany.verificationStatus, COMPANY_VERIFICATION_STATUS.PENDING);
  assert.strictEqual(newCompany.companyType, "");

  // Company normalize utility trims and collapses extra whitespace
  assert.strictEqual(normalizeCompanyName("   Tata   Consultancy    Services   "), "tata consultancy services");
  assert.strictEqual(normalizeCompanyName(""), "");
  assert.strictEqual(normalizeCompanyName(null), "");
});
