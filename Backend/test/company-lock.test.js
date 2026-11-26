import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { applyRecruiterCompanyDetails, isCompanyDetailsLocked, updateCompanyService, getLockedCompanyFields } = await import(
  "../src/modules/company/services/company.service.js"
);
const { default: Company } = await import("../src/modules/company/models/company.model.js");
const { default: Recruiter } = await import("../src/modules/recruiter/models/recruiter.model.js");
const { getMyCompanyService } = await import("../src/modules/company/services/company.service.js");

const complete = {
  _id: "c1",
  organizationName: "Acme Inc",
  officialEmail: "hr@acme.com",
  contactNumber: "9876543210",
  industry: "Technology",
  companySize: "51-200",
  headquartersLocation: "Pune",
  fullAddress: "MG Road, Pune",
  verificationStatus: "VERIFIED",
  createdBy: "admin-1",
  createdByModel: "Admin",
};

const typed = {
  officialEmail: "other@acme.com",
  contactNumber: "1111111111",
  companySize: "1-10",
  fullAddress: "New address",
  linkedin: "https://linkedin.com/company/acme",
};

const capture = async (run) => {
  const original = Company.findByIdAndUpdate;
  const updates = [];
  Company.findByIdAndUpdate = async (_id, update) => {
    updates.push(update);
    return { _id, ...update };
  };
  try {
    return await run(updates);
  } finally {
    Company.findByIdAndUpdate = original;
  }
};

test("a company with every required detail is locked", () => {
  assert.equal(isCompanyDetailsLocked(complete), true);
});

test("a missing detail or the signup placeholder number keeps it unlocked", () => {
  assert.equal(isCompanyDetailsLocked({ ...complete, fullAddress: "" }), false);
  assert.equal(isCompanyDetailsLocked({ ...complete, contactNumber: "0000000000" }), false);
});

test("a locked company cannot be changed by any recruiter, not even the creator", async () => {
  const creatorOwned = { ...complete, createdBy: "r1", createdByModel: "Recruiter" };

  await capture(async (updates) => {
    assert.equal(await applyRecruiterCompanyDetails(complete, typed, { _id: "r2" }), complete);
    assert.equal(await applyRecruiterCompanyDetails(creatorOwned, typed, { _id: "r1" }), creatorOwned);
    assert.equal(updates.length, 0);
  });
});

test("another recruiter can only fill the empty fields of an unfinished company", async () => {
  const unfinished = { ...complete, companySize: "", fullAddress: "", contactNumber: "0000000000" };

  await capture(async (updates) => {
    await applyRecruiterCompanyDetails(unfinished, typed, { _id: "r2" });

    assert.deepEqual(updates[0], {
      contactNumber: "1111111111",
      companySize: "1-10",
      fullAddress: "New address",
      linkedin: "https://linkedin.com/company/acme",
    });
    assert.equal("officialEmail" in updates[0], false, "an existing email is not overwritten");
  });
});

test("the creator can finish and correct their own unfinished company", async () => {
  const own = {
    ...complete,
    companySize: "",
    verificationStatus: "PENDING",
    createdBy: "r1",
    createdByModel: "Recruiter",
  };

  await capture(async (updates) => {
    await applyRecruiterCompanyDetails(
      own,
      { ...typed, verificationStatus: "VERIFIED", createdBy: "someone-else" },
      { _id: "r1" },
    );

    assert.equal(updates[0].officialEmail, "other@acme.com");
    assert.equal(updates[0].companySize, "1-10");
    assert.equal(updates[0].verificationStatus, "PENDING", "status can never be changed by a recruiter");
    assert.equal("createdBy" in updates[0], false);
  });
});

const ownedBy = (company, recruiterId) => ({ ...company, createdBy: recruiterId, createdByModel: "Recruiter" });

const withCompany = async (company, run) => {
  const originalFind = Company.findById;
  const originalUpdate = Company.findByIdAndUpdate;
  const updates = [];
  Company.findById = async () => company;
  Company.findByIdAndUpdate = async (_id, update) => {
    updates.push(update);
    return { ...company, ...update };
  };
  try {
    return await run(updates);
  } finally {
    Company.findById = originalFind;
    Company.findByIdAndUpdate = originalUpdate;
  }
};

test("the company update endpoint refuses a filled company, even for the recruiter who created it", async () => {
  const filled = ownedBy(complete, "r1");

  await withCompany(filled, async (updates) => {
    await assert.rejects(() => updateCompanyService("c1", "r1", { officialEmail: "new@acme.com" }), (error) => {
      assert.equal(error.statusCode, 403);
      assert.match(error.message, /locked.*contact the HireShala admin/i);
      return true;
    });
    assert.equal(updates.length, 0);
  });
});

test("the company update endpoint still lets the creator finish a company that is not filled yet", async () => {
  const unfinished = ownedBy({ ...complete, fullAddress: "" }, "r1");

  await withCompany(unfinished, async (updates) => {
    await updateCompanyService("c1", "r1", { fullAddress: "MG Road, Pune" });

    assert.equal(updates.length, 1);
  });
});

test("another recruiter still cannot update a company they do not own", async () => {
  const unfinished = ownedBy({ ...complete, fullAddress: "" }, "r1");

  await withCompany(unfinished, async (updates) => {
    await assert.rejects(() => updateCompanyService("c1", "r2", { fullAddress: "x" }), { statusCode: 403 });
    assert.equal(updates.length, 0);
  });
});

test("a recruiter who did not create the company cannot change any detail that already has a value", () => {
  const partlyFilled = {
    ...complete,
    createdBy: "r-old",
    createdByModel: "Recruiter",
    contactNumber: "0000000000", // the sign-up placeholder counts as empty
    registrationNumber: "",
    cinNumber: "234567876543234567",
  };

  const locked = getLockedCompanyFields(partlyFilled, { _id: "r-new" });

  assert.ok(locked.includes("organizationName"));
  assert.ok(locked.includes("officialEmail"));
  assert.ok(locked.includes("cinNumber"));
  assert.equal(locked.includes("contactNumber"), false, "a placeholder can still be filled");
  assert.equal(locked.includes("registrationNumber"), false, "an empty field can still be filled");
});

test("nothing is locked on the screen for the recruiter who created the company, or when there is no company", () => {
  const own = { ...complete, createdBy: "r1", createdByModel: "Recruiter" };

  assert.deepEqual(getLockedCompanyFields(own, { _id: "r1" }), []);
  assert.deepEqual(getLockedCompanyFields(null, { _id: "r1" }), []);
  assert.deepEqual(getLockedCompanyFields(own, null), []);
});

test("a company created by an admin is locked field by field for a recruiter", () => {
  const byAdmin = { ...complete, createdBy: "admin-1", createdByModel: "Admin" };

  assert.ok(getLockedCompanyFields(byAdmin, { _id: "r1" }).includes("fullAddress"));
});

const asRecruiterQuery = (recruiter) => {
  const query = { select: () => query, lean: async () => recruiter, then: (resolve) => resolve(recruiter) };
  return query;
};

const loadMyCompany = async (company, recruiter) => {
  const originalFindOne = Recruiter.findOne;
  const originalFindById = Company.findById;
  Recruiter.findOne = () => asRecruiterQuery(recruiter);
  Company.findById = async () => company;
  try {
    return await getMyCompanyService("user-1");
  } finally {
    Recruiter.findOne = originalFindOne;
    Company.findById = originalFindById;
  }
};

test("the company screen is told which fields are locked for a recruiter who did not create the company", async () => {
  const company = { ...complete, createdBy: "r-old", createdByModel: "Recruiter", cinNumber: "C-1" };

  const result = await loadMyCompany(company, { _id: "r-new", companyId: "c1" });

  assert.ok(result.lockedFields.includes("organizationName"));
  assert.ok(result.lockedFields.includes("cinNumber"));
  assert.equal(result.officialEmail, "hr@acme.com");
});

test("the creator sees no locked fields on the company screen, and no company means no result", async () => {
  const company = { ...complete, createdBy: "r1", createdByModel: "Recruiter" };

  assert.deepEqual((await loadMyCompany(company, { _id: "r1", companyId: "c1" })).lockedFields, []);
});
