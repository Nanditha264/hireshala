import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

import candidateManagementService from "../src/modules/admin/candidate-management/services/candidate-management.service.js";
import candidateManagementRepository from "../src/modules/admin/candidate-management/repositories/candidate-management.repository.js";
import candidateManagementController from "../src/modules/admin/candidate-management/controllers/candidate-management.controller.js";
import Candidate from "../src/modules/candidate/models/candidate.model.js";
import User from "../src/modules/auth/models/user.model.js";
import ApiError from "../src/utils/apiError.util.js";

/* -------------------------------------------------------------------------- */
/*                     REPOSITORY UNIT TESTS                                  */
/* -------------------------------------------------------------------------- */

test("candidateManagementRepository.getAccountStats returns proper lifetime and calendar metrics", async () => {
  const InternshipProgram = (await import("../src/modules/premium/models/premiumApplication.model.js")).default;
  const CorporateLaunchpad = (await import("../src/modules/premium/models/corporateLaunchpadApplication.model.js")).default;
  const CareerGuidance = (await import("../src/modules/career-guidance/models/career-guidance.model.js")).default;

  const originalCandidateCount = Candidate.countDocuments;
  const originalInternshipCount = InternshipProgram.countDocuments;
  const originalCorporateCount = CorporateLaunchpad.countDocuments;
  const originalCareerCount = CareerGuidance.countDocuments;

  try {
    Candidate.countDocuments = async (filter) => {
      if (filter && filter.profileCompleted === true) return 3998;
      if (filter && filter.profileCompleted === false) return 892;
      if (filter && filter.createdAt && filter.createdAt.$gte) {
        return 142;
      }
      return 4892;
    };
    InternshipProgram.countDocuments = async () => 50;
    CorporateLaunchpad.countDocuments = async () => 30;
    CareerGuidance.countDocuments = async () => 20;

    const stats = await candidateManagementRepository.getAccountStats({});
    assert.strictEqual(stats.totalAccounts, 4892);
    assert.strictEqual(stats.accountsCreatedToday, 142);
    assert.strictEqual(stats.accountsCreatedThisMonth, 142);
    assert.strictEqual(stats.accountsCreatedThisYear, 142);
    assert.strictEqual(stats.completeProfile, 3998);
    assert.strictEqual(stats.completedProfile, 3998);
    assert.strictEqual(stats.incompleteProfile, 892);
    assert.strictEqual(stats.newCandidates, 142);
    assert.strictEqual(stats.internshipProgram, 50);
  } finally {
    Candidate.countDocuments = originalCandidateCount;
    InternshipProgram.countDocuments = originalInternshipCount;
    CorporateLaunchpad.countDocuments = originalCorporateCount;
    CareerGuidance.countDocuments = originalCareerCount;
  }
});

test("candidateManagementRepository.getStudentAnalytics batches aggregation cleanly", async () => {
  const originalAggregate = Candidate.aggregate;
  try {
    Candidate.aggregate = async (pipeline) => {
      assert.ok(Array.isArray(pipeline));
      assert.ok(pipeline.some((stage) => stage.$facet));
      return [
        {
          registrationsByMonth: [{ _id: "2026-11", count: 24 }],
          degreeDistribution: [{ _id: "B.Tech", count: 18 }, { _id: "MCA", count: 6 }],
          stateDistribution: [{ _id: "Maharashtra", count: 15 }, { _id: "Delhi", count: 9 }],
          profileCompletion: [{ _id: true, count: 18 }, { _id: false, count: 6 }],
          experienceBreakdown: [{ _id: true, count: 10 }, { _id: false, count: 14 }],
        },
      ];
    };

    const analytics = await candidateManagementRepository.getStudentAnalytics({});
    assert.strictEqual(analytics.registrationsByMonth.length, 1);
    assert.strictEqual(analytics.degreeDistribution[0]._id, "B.Tech");
    assert.strictEqual(analytics.stateDistribution[0]._id, "Maharashtra");
    assert.strictEqual(analytics.profileCompletion[0]._id, true);
    assert.strictEqual(analytics.experienceBreakdown[0]._id, true);
  } finally {
    Candidate.aggregate = originalAggregate;
  }
});

test("candidateManagementRepository.getStudents and getStudentsForExport build complex pipelines with all filters", async () => {
  const originalAggregate = Candidate.aggregate;
  try {
    let capturedPipeline = null;
    Candidate.aggregate = async (pipeline) => {
      capturedPipeline = pipeline;
      return [
        {
          students: [
            {
              candidateId: "66c111222333444555666777",
              name: "Rahul Sharma",
              email: "rahul@example.com",
            },
          ],
          total: [{ count: 1 }],
        },
      ];
    };

    // Test with all comprehensive filters
    const filterOptions = {
      dateFilter: { createdAt: { $gte: new Date("2026-01-01") } },
      search: "Rahul Sharma Noida B.Tech",
      gender: "Male",
      passingYear: 2025,
      lookingFor: "Full-Time",
      profileStatus: "complete",
      program: "internship",
      currentState: "Uttar Pradesh",
      birthplaceState: "Bihar",
      collegeState: "Delhi",
      degree: "B.Tech",
      tenthPercentage: "Above 60%",
      twelfthPercentage: "Below 60%",
      totalExp: "1+ yrs",
      internshipExp: "Yes",
      fullTimeExp: "No",
      openToWork: true,
      page: 2,
      limit: 5,
    };

    const result = await candidateManagementRepository.getStudents(filterOptions);
    assert.strictEqual(result.students.length, 1);
    assert.strictEqual(result.total, 1);
    assert.ok(Array.isArray(capturedPipeline));

    // Verify program branches
    for (const prog of ["corporate_launchpad", "career_guidance", "unknown"]) {
      await candidateManagementRepository.getStudents({
        ...filterOptions,
        program: prog,
        tenthPercentage: "70-80%",
        twelfthPercentage: "60-70%",
        internshipExp: "No",
        fullTimeExp: "Yes",
        totalExp: "0-1 yrs",
        openToWork: false,
        profileStatus: false,
        passingYear: "2024",
      });
    }

    // Verify single-word search condition branch without extra program lookups
    await candidateManagementRepository.getStudents({ search: "Developer" });
    const lookupStages = capturedPipeline.filter((stage) => stage.$lookup);
    assert.strictEqual(lookupStages.length, 1);
    assert.strictEqual(lookupStages[0].$lookup.from, "users");
    const addFieldsStage = capturedPipeline.find((stage) => stage.$addFields);
    assert.ok(addFieldsStage.$addFields.computedUniqueId);
    const projectStage = capturedPipeline.find((stage) => stage.$project);
    assert.strictEqual(projectStage.$project.uniqueId, "$computedUniqueId");
    assert.ok(projectStage.$project.profileCompletionPercentage);
    assert.strictEqual(projectStage.$project.lastLogin, "$user.lastLogin");

    // Test getStudentsForExport
    Candidate.aggregate = async (pipeline) => {
      capturedPipeline = pipeline;
      return [{ candidateId: "66c111222333444555666777", name: "Rahul Sharma" }];
    };
    const exportResult = await candidateManagementRepository.getStudentsForExport(filterOptions);
    assert.strictEqual(exportResult.length, 1);
  } finally {
    Candidate.aggregate = originalAggregate;
  }
});

/* -------------------------------------------------------------------------- */
/*                      SERVICE UNIT TESTS                                    */
/* -------------------------------------------------------------------------- */

test("candidateManagementService.getAccountStats handles period ranges", async () => {
  const originalGetStats = candidateManagementRepository.getAccountStats;
  try {
    let capturedFilter = null;
    candidateManagementRepository.getAccountStats = async (filter) => {
      capturedFilter = filter;
      return { totalAccounts: 100 };
    };

    // Default "all"
    let stats = await candidateManagementService.getAccountStats();
    assert.deepStrictEqual(capturedFilter, {});
    assert.strictEqual(stats.totalAccounts, 100);

    // "today", "this_week", "this_month", "this_year"
    for (const pName of ["today", "this_week", "this_month", "this_year"]) {
      stats = await candidateManagementService.getAccountStats({ period: pName });
      assert.ok(capturedFilter.createdAt.$gte instanceof Date);
      assert.ok(capturedFilter.createdAt.$lte instanceof Date);
      assert.strictEqual(capturedFilter.createdAt.$eq, undefined);
    }

    // "yesterday"
    stats = await candidateManagementService.getAccountStats({ period: "yesterday" });
    assert.ok(capturedFilter.createdAt);

    // "last_month"
    stats = await candidateManagementService.getAccountStats({ period: "last_month" });
    assert.ok(capturedFilter.createdAt);

    // "custom" with dates
    stats = await candidateManagementService.getAccountStats({
      period: "custom",
      startDate: "2026-01-01",
      endDate: "2026-02-01",
    });
    assert.ok(capturedFilter.createdAt);

    // "all" with custom dates provided
    stats = await candidateManagementService.getAccountStats({
      period: "all",
      startDate: "2026-01-01",
      endDate: "2026-02-01",
    });
    assert.ok(capturedFilter.createdAt);
  } finally {
    candidateManagementRepository.getAccountStats = originalGetStats;
  }
});

test("candidateManagementService.getStudentAnalytics handles periods", async () => {
  const originalGetAnalytics = candidateManagementRepository.getStudentAnalytics;
  try {
    let capturedFilter = null;
    candidateManagementRepository.getStudentAnalytics = async (filter) => {
      capturedFilter = filter;
      return { registrationsByMonth: [] };
    };

    const analytics = await candidateManagementService.getStudentAnalytics({
      period: "last_3_months",
    });
    assert.ok(capturedFilter.createdAt);
    assert.deepStrictEqual(analytics.registrationsByMonth, []);
  } finally {
    candidateManagementRepository.getStudentAnalytics = originalGetAnalytics;
  }
});

test("candidateManagementService.getStudents pagination validation and filter normalization", async () => {
  const originalGetStudents = candidateManagementRepository.getStudents;
  try {
    candidateManagementRepository.getStudents = async () => ({
      students: [{ candidateId: "c1", name: "Test Student" }],
      total: 15,
    });

    // Valid pagination
    const res = await candidateManagementService.getStudents({
      page: 1,
      limit: 10,
      search: " test ",
      gender: "Male",
      passingYear: "2025",
      lookingFor: "Full-Time",
      profileStatus: "complete",
      currentState: "Delhi",
      birthplaceState: "Bihar",
      collegeState: "UP",
      degree: "B.Tech",
      tenthPercentage: "Above 60%",
      twelfthPercentage: "Above 60%",
      totalExp: "1+ yrs",
      internshipExp: "Yes",
      fullTimeExp: "No",
      openToWork: true,
    });
    assert.strictEqual(res.students.length, 1);
    assert.strictEqual(res.pagination.total, 15);
    assert.strictEqual(res.pagination.page, 1);
    assert.strictEqual(res.pagination.limit, 10);
    assert.strictEqual(res.pagination.totalPages, 2);
    assert.strictEqual(res.pagination.hasNextPage, true);
    assert.strictEqual(res.pagination.hasPreviousPage, false);

    // Filter normalization with "All" and "incomplete"
    await candidateManagementService.getStudents({
      page: 2,
      limit: 10,
      gender: "All",
      passingYear: "All Years",
      lookingFor: "All",
      profileStatus: "incomplete",
      currentState: "All",
      birthplaceState: "All",
      collegeState: "All",
      degree: "All",
      tenthPercentage: "All",
      twelfthPercentage: "All",
      totalExp: "All",
      internshipExp: "All",
      fullTimeExp: "All",
      openToWork: "All",
    });

    // Pagination validation errors
    await assert.rejects(async () => candidateManagementService.getStudents({ page: -1 }), TypeError);
    await assert.rejects(async () => candidateManagementService.getStudents({ page: 1.5 }), TypeError);
    await assert.rejects(async () => candidateManagementService.getStudents({ page: 1, limit: 0 }), TypeError);
    await assert.rejects(async () => candidateManagementService.getStudents({ page: 1, limit: 150 }), TypeError);
  } finally {
    candidateManagementRepository.getStudents = originalGetStudents;
  }
});

test("candidateManagementService.getStudentsForExport forwards filters cleanly", async () => {
  const originalGetExport = candidateManagementRepository.getStudentsForExport;
  try {
    let capturedParams = null;
    candidateManagementRepository.getStudentsForExport = async (params) => {
      capturedParams = params;
      return [{ candidateId: "c1" }];
    };

    const res = await candidateManagementService.getStudentsForExport({
      search: "John",
      gender: "Male",
      passingYear: "2024",
    });
    assert.strictEqual(res.length, 1);
    assert.strictEqual(capturedParams.search, "John");
    assert.strictEqual(capturedParams.gender, "Male");
    assert.strictEqual(capturedParams.passingYear, 2024);
  } finally {
    candidateManagementRepository.getStudentsForExport = originalGetExport;
  }
});

test("candidateManagementService.toggleStudentStatus toggles active state and handles errors", async () => {
  const originalFindById = Candidate.findById;
  const originalFindOne = Candidate.findOne;
  const originalUserFindById = User.findById;

  try {
    // 1. Missing candidate throws 404
    Candidate.findById = () => ({
      select: async () => null,
    });
    Candidate.findOne = () => ({
      select: async () => null,
    });

    await assert.rejects(
      async () => candidateManagementService.toggleStudentStatus("nonexistent-id", { isBlocked: true }),
      (err) => err instanceof ApiError && err.statusCode === 404
    );

    // 2. Candidate found but User missing throws 404
    const dummyCandidate = {
      _id: new mongoose.Types.ObjectId(),
      userId: new mongoose.Types.ObjectId(),
      firstName: "Aman",
      lastName: "Mishra",
    };
    Candidate.findById = () => ({
      select: async () => dummyCandidate,
    });
    User.findById = async () => null;

    await assert.rejects(
      async () => candidateManagementService.toggleStudentStatus(dummyCandidate._id.toString(), { isBlocked: true }),
      (err) => err instanceof ApiError && err.statusCode === 404
    );

    // 3. Candidate and User found, explicit isBlocked
    const dummyUser = {
      _id: dummyCandidate.userId,
      email: "aman@example.com",
      isActive: true,
      save: async () => {},
    };
    User.findById = async () => dummyUser;

    let result = await candidateManagementService.toggleStudentStatus(dummyCandidate._id.toString(), { isBlocked: true });
    assert.strictEqual(result.isBlocked, true);
    assert.strictEqual(result.isActive, false);
    assert.strictEqual(result.status, "Blocked");

    // 4. Toggle without explicit isBlocked (inverts current)
    result = await candidateManagementService.toggleStudentStatus(dummyCandidate._id.toString(), {});
    assert.strictEqual(result.isActive, true);
    assert.strictEqual(result.isBlocked, false);
    assert.strictEqual(result.status, "Active");
  } finally {
    Candidate.findById = originalFindById;
    Candidate.findOne = originalFindOne;
    User.findById = originalUserFindById;
  }
});

test("candidateManagementService.deleteStudentAccount deletes both candidate and user", async () => {
  const originalFindById = Candidate.findById;
  const originalFindOne = Candidate.findOne;
  const originalCandDelete = Candidate.findByIdAndDelete;
  const originalUserDelete = User.findByIdAndDelete;

  try {
    // 1. Missing candidate throws 404
    Candidate.findById = () => ({ select: async () => null });
    Candidate.findOne = () => ({ select: async () => null });

    await assert.rejects(
      async () => candidateManagementService.deleteStudentAccount("nonexistent-id"),
      (err) => err instanceof ApiError && err.statusCode === 404
    );

    // 2. Existing candidate deletes records
    const candidateId = new mongoose.Types.ObjectId();
    const userId = new mongoose.Types.ObjectId();
    Candidate.findById = () => ({
      select: async () => ({ _id: candidateId, userId }),
    });

    let candDeletedId = null;
    let userDeletedId = null;
    Candidate.findByIdAndDelete = async (id) => { candDeletedId = id; };
    User.findByIdAndDelete = async (id) => { userDeletedId = id; };

    const result = await candidateManagementService.deleteStudentAccount(candidateId.toString());
    assert.strictEqual(result.deleted, true);
    assert.strictEqual(candDeletedId.toString(), candidateId.toString());
    assert.strictEqual(userDeletedId.toString(), userId.toString());
  } finally {
    Candidate.findById = originalFindById;
    Candidate.findOne = originalFindOne;
    Candidate.findByIdAndDelete = originalCandDelete;
    User.findByIdAndDelete = originalUserDelete;
  }
});

test("candidateManagementService.getStudentFullProfile fetches populated candidate profile", async () => {
  const originalFindById = Candidate.findById;
  try {
    Candidate.findById = () => ({
      populate: async () => null,
    });

    await assert.rejects(
      async () => candidateManagementService.getStudentFullProfile("nonexistent-id"),
      (err) => err instanceof ApiError && err.statusCode === 404
    );

    const dummyProfile = {
      _id: "c1",
      firstName: "Neha",
      lastName: "Singh",
      userId: { email: "neha@example.com", isActive: true },
    };
    Candidate.findById = () => ({
      populate: async () => dummyProfile,
    });

    const profile = await candidateManagementService.getStudentFullProfile("c1");
    assert.strictEqual(profile.firstName, "Neha");
    assert.strictEqual(profile.userId.email, "neha@example.com");
    assert.strictEqual(profile.uniqueId, "HSC1");
  } finally {
    Candidate.findById = originalFindById;
  }
});

test("candidateManagementService.createStudentManually validates fields and creates user + candidate", async () => {
  const originalFindOne = User.findOne;
  const originalUserCreate = User.create;
  const originalCandCreate = Candidate.create;

  try {
    // Missing required fields
    await assert.rejects(
      async () => candidateManagementService.createStudentManually({ email: "" }),
      (err) => err instanceof ApiError && err.statusCode === 400
    );

    // Duplicate email
    User.findOne = async () => ({ _id: "existing-user" });
    await assert.rejects(
      async () =>
        candidateManagementService.createStudentManually({
          email: "existing@example.com",
          firstName: "John",
          lastName: "Doe",
        }),
      (err) => err instanceof ApiError && err.statusCode === 409
    );

    // Successful creation
    User.findOne = async () => null;
    const dummyUser = {
      _id: new mongoose.Types.ObjectId(),
      email: "newstudent@example.com",
      role: "student",
      isActive: true,
    };
    User.create = async () => dummyUser;

    const dummyCandidate = {
      _id: new mongoose.Types.ObjectId(),
      userId: dummyUser._id,
      firstName: "Ananya",
      lastName: "Roy",
    };
    Candidate.create = async () => dummyCandidate;

    const result = await candidateManagementService.createStudentManually({
      email: "newstudent@example.com",
      firstName: "Ananya",
      lastName: "Roy",
      contactNumber: "9876543210",
      gender: "Female",
    });

    assert.strictEqual(result.email, "newstudent@example.com");
    assert.strictEqual(result.firstName, "Ananya");
    assert.strictEqual(result.status, "Active");
    assert.strictEqual(result.isBlocked, false);
  } finally {
    User.findOne = originalFindOne;
    User.create = originalUserCreate;
    Candidate.create = originalCandCreate;
  }
});

/* -------------------------------------------------------------------------- */
/*                    CONTROLLER UNIT TESTS                                   */
/* -------------------------------------------------------------------------- */

test("candidateManagementController handlers invoke service and handle successes & errors", async () => {
  const originalGetStats = candidateManagementService.getAccountStats;
  const originalGetAnalytics = candidateManagementService.getStudentAnalytics;
  const originalGetStudents = candidateManagementService.getStudents;
  const originalGetExport = candidateManagementService.getStudentsForExport;
  const originalGetById = candidateManagementService.getStudentFullProfile;
  const originalToggleStatus = candidateManagementService.toggleStudentStatus;
  const originalDelete = candidateManagementService.deleteStudentAccount;
  const originalCreate = candidateManagementService.createStudentManually;

  try {
    candidateManagementService.getAccountStats = async () => ({ totalAccounts: 120 });
    candidateManagementService.getStudentAnalytics = async () => ({ degreeDistribution: [] });
    candidateManagementService.getStudents = async () => ({ students: [], pagination: { total: 0 } });
    candidateManagementService.getStudentsForExport = async () => [];
    candidateManagementService.getStudentFullProfile = async () => ({ _id: "c1" });
    candidateManagementService.toggleStudentStatus = async () => ({ isBlocked: true });
    candidateManagementService.deleteStudentAccount = async () => ({ deleted: true });
    candidateManagementService.createStudentManually = async () => ({ candidateId: "c2" });

    const createMockRes = () => {
      let responseObj = null;
      let statusCode = null;
      return {
        get statusCode() { return statusCode; },
        get responseObj() { return responseObj; },
        status(code) { statusCode = code; return this; },
        json(data) { responseObj = data; return this; },
      };
    };

    // 1. getAccountStats
    let res = createMockRes();
    await candidateManagementController.getAccountStats({ query: {} }, res, () => {});
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.responseObj.success, true);
    assert.strictEqual(res.responseObj.data.totalAccounts, 120);

    // 2. getStudentAnalytics
    res = createMockRes();
    await candidateManagementController.getStudentAnalytics({ query: {} }, res, () => {});
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.responseObj.success, true);

    // 3. getStudents
    res = createMockRes();
    await candidateManagementController.getStudents({ query: {} }, res, () => {});
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.responseObj.success, true);

    // 4. getStudentsForExport
    res = createMockRes();
    await candidateManagementController.getStudentsForExport({ query: {} }, res, () => {});
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.responseObj.success, true);

    // 5. getStudentById
    res = createMockRes();
    await candidateManagementController.getStudentById({ params: { id: "c1" } }, res, () => {});
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.responseObj.data._id, "c1");

    // 6. toggleStudentStatus
    res = createMockRes();
    await candidateManagementController.toggleStudentStatus({ params: { id: "c1" }, body: { isBlocked: true } }, res, () => {});
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.responseObj.data.isBlocked, true);

    // 7. deleteStudent
    res = createMockRes();
    await candidateManagementController.deleteStudent({ params: { id: "c1" } }, res, () => {});
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.responseObj.data.deleted, true);

    // 8. createStudent
    res = createMockRes();
    await candidateManagementController.createStudent({ body: {} }, res, () => {});
    assert.strictEqual(res.statusCode, 201);
    assert.strictEqual(res.responseObj.data.candidateId, "c2");

    // Test error forwarding via next
    let capturedErr = null;
    candidateManagementService.getAccountStats = async () => { throw new Error("Database error"); };
    await candidateManagementController.getAccountStats({ query: {} }, res, (err) => { capturedErr = err; });
    assert.strictEqual(capturedErr.message, "Database error");
  } finally {
    candidateManagementService.getAccountStats = originalGetStats;
    candidateManagementService.getStudentAnalytics = originalGetAnalytics;
    candidateManagementService.getStudents = originalGetStudents;
    candidateManagementService.getStudentsForExport = originalGetExport;
    candidateManagementService.getStudentFullProfile = originalGetById;
    candidateManagementService.toggleStudentStatus = originalToggleStatus;
    candidateManagementService.deleteStudentAccount = originalDelete;
    candidateManagementService.createStudentManually = originalCreate;
  }
});
