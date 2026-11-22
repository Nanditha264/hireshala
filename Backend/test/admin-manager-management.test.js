import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

// Validations
import {
  createManagerSchema,
  updateManagerSchema,
  assignHrSchema,
  unassignHrSchema,
  validateCreateManager,
  validateUpdateManager,
  validateAssignHr,
  validateUnassignHr,
} from "../src/modules/admin/hrmanager-management/validations/manager.validation.js";

// Controllers
import {
  createManager as createManagerCtrl,
  getAllManagers as getAllManagersCtrl,
  getManagerStats as getManagerStatsCtrl,
  getManagerById as getManagerByIdCtrl,
  updateManager as updateManagerCtrl,
  toggleManagerStatus as toggleManagerStatusCtrl,
  deleteManager as deleteManagerCtrl,
  assignHr as assignHrCtrl,
  unassignHr as unassignHrCtrl,
} from "../src/modules/admin/hrmanager-management/controllers/manager.controller.js";

// Service
import managerService from "../src/modules/admin/hrmanager-management/services/manager.service.js";

// Repositories
import * as managerRepo from "../src/modules/admin/hrmanager-management/repositories/manager.repository.js";
import * as authRepo from "../src/modules/auth/repositories/auth.repository.js";
import { formatHrRecord } from "../src/modules/admin/recruiter-management/repositories/managed-hr-management.repository.js";

// Models
import Manager from "../src/modules/admin/hrmanager-management/models/manager.model.js";
import Counter from "../src/modules/admin/hrmanager-management/models/counter.model.js";
import User from "../src/modules/auth/models/user.model.js";
import Recruiter from "../src/modules/recruiter/models/recruiter.model.js";
import Application from "../src/modules/application/models/application.model.js";
import Job from "../src/modules/job/models/job.model.js";
import Internship from "../src/modules/internship/models/internship.model.js";
import ApiError from "../src/utils/apiError.util.js";

/* =========================================================================
   1. VALIDATION SCHEMA & MIDDLEWARE TESTS
   ========================================================================= */

test("createManagerSchema validates correct manager creation input", () => {
  const input = {
    fullName: "Rohan Verma",
    email: "rohan.v@example.com",
    mobileNumber: "9876543210",
    password: "Password@123",
    confirmPassword: "Password@123",
    status: "active",
    expiryDate: "2026-12-31",
  };
  const result = createManagerSchema.safeParse(input);
  assert.equal(result.success, true);
});

test("createManagerSchema accepts alternate field names name and mobile", () => {
  const input = {
    name: "Aman Gupta",
    email: "aman@example.com",
    mobile: "9123456789",
    password: "Password@123",
    confirmPassword: "Password@123",
    status: "Active",
  };
  const result = createManagerSchema.safeParse(input);
  assert.equal(result.success, true);
});

test("createManagerSchema rejects mismatched passwords", () => {
  const input = {
    fullName: "Rohan Verma",
    email: "rohan.v@example.com",
    mobileNumber: "9876543210",
    password: "Password@123",
    confirmPassword: "DifferentPassword@123",
    status: "active",
  };
  const result = createManagerSchema.safeParse(input);
  assert.equal(result.success, false);
});

test("createManagerSchema rejects invalid emails and weak passwords", () => {
  assert.equal(createManagerSchema.safeParse({ email: "invalid", password: "123" }).success, false);
});

test("updateManagerSchema validates partial update payloads", () => {
  const input = {
    fullName: "Vikram Sharma Updated",
    mobile: "9988776655",
    status: "inactive",
    expiryDate: null,
  };
  const result = updateManagerSchema.safeParse(input);
  assert.equal(result.success, true);
});

test("assignHrSchema validates recruiter and manager identifiers", () => {
  const valid = assignHrSchema.safeParse({
    recruiterId: "64f1234567890abcdef12345",
    managerId: "HSMG-001",
  });
  assert.equal(valid.success, true);

  const invalid = assignHrSchema.safeParse({
    recruiterId: "",
    managerId: "HSMG-001",
  });
  assert.equal(invalid.success, false);
});

test("unassignHrSchema requires recruiterId", () => {
  assert.equal(unassignHrSchema.safeParse({ recruiterId: "HS-HR-101" }).success, true);
  assert.equal(unassignHrSchema.safeParse({}).success, false);
});

test("validation middlewares pass or call next with error", async () => {
  const nextCalls = [];
  const next = (err) => nextCalls.push(err);

  // validateCreateManager
  const validReq = { body: { fullName: "Test", email: "test@example.com", mobileNumber: "9876543210", password: "Password@123", confirmPassword: "Password@123" } };
  validateCreateManager(validReq, {}, next);
  assert.equal(nextCalls.length, 1);
  assert.equal(nextCalls[0], undefined);

  const invalidReq = { body: {} };
  validateCreateManager(invalidReq, {}, next);
  assert.ok(nextCalls[1]);

  // validateUpdateManager
  validateUpdateManager({ body: { fullName: "Updated" } }, {}, next);
  assert.equal(nextCalls[2], undefined);

  // validateAssignHr
  validateAssignHr({ body: { recruiterId: "rec-1", managerId: "mgr-1" } }, {}, next);
  assert.equal(nextCalls[3], undefined);

  // validateUnassignHr
  validateUnassignHr({ body: { recruiterId: "rec-1" } }, {}, next);
  assert.equal(nextCalls[4], undefined);
});

/* =========================================================================
   2. CONTROLLER TESTS
   ========================================================================= */

const mockRes = () => {
  const res = {
    statusCode: 200,
    body: null,
    status(code) { res.statusCode = code; return res; },
    json(data) { res.body = data; return res; }
  };
  return res;
};

test("controller handlers invoke service and return ApiResponse", async () => {
  const origCreate = managerService.createManager;
  const origGetAll = managerService.getAllManagers;
  const origGetStats = managerService.getManagerStats;
  const origGetById = managerService.getManagerById;
  const origUpdate = managerService.updateManager;
  const origToggle = managerService.toggleManagerStatus;
  const origDelete = managerService.deleteManager;
  const origAssign = managerService.assignHrToManager;
  const origUnassign = managerService.unassignHrFromManager;

  try {
    managerService.createManager = async (b) => ({ id: "HSMG-001", ...b });
    managerService.getAllManagers = async (q) => [{ id: "HSMG-001" }];
    managerService.getManagerStats = async () => ({ totalManagers: 1 });
    managerService.getManagerById = async (id) => ({ id });
    managerService.updateManager = async (id, b) => ({ id, ...b });
    managerService.toggleManagerStatus = async (id, s) => ({ id, status: s });
    managerService.deleteManager = async (id) => ({ message: "deleted" });
    managerService.assignHrToManager = async (r, m) => ({ recruiterId: r, managerId: m });
    managerService.unassignHrFromManager = async (r) => ({ recruiterId: r, unassigned: true });

    // createManager
    const res1 = mockRes();
    await createManagerCtrl({ body: { email: "a@b.com" } }, res1);
    assert.equal(res1.statusCode, 201);
    assert.equal(res1.body.data.email, "a@b.com");

    // getAllManagers
    const res2 = mockRes();
    await getAllManagersCtrl({ query: { search: "test", status: "all" } }, res2);
    assert.equal(res2.statusCode, 200);
    assert.equal(res2.body.data.length, 1);

    // getManagerStats
    const res3 = mockRes();
    await getManagerStatsCtrl({}, res3);
    assert.equal(res3.statusCode, 200);
    assert.equal(res3.body.data.totalManagers, 1);

    // getManagerById
    const res4 = mockRes();
    await getManagerByIdCtrl({ params: { id: "HSMG-001" } }, res4);
    assert.equal(res4.statusCode, 200);
    assert.equal(res4.body.data.id, "HSMG-001");

    // updateManager
    const res5 = mockRes();
    await updateManagerCtrl({ params: { id: "HSMG-001" }, body: { fullName: "New Name" } }, res5);
    assert.equal(res5.statusCode, 200);
    assert.equal(res5.body.data.fullName, "New Name");

    // toggleManagerStatus
    const res6 = mockRes();
    await toggleManagerStatusCtrl({ params: { id: "HSMG-001" }, body: { status: "inactive" } }, res6);
    assert.equal(res6.statusCode, 200);

    // deleteManager
    const res7 = mockRes();
    await deleteManagerCtrl({ params: { id: "HSMG-001" } }, res7);
    assert.equal(res7.statusCode, 200);

    // assignHr
    const res8 = mockRes();
    await assignHrCtrl({ body: { recruiterId: "r1", managerId: "m1" } }, res8);
    assert.equal(res8.statusCode, 200);

    // unassignHr
    const res9 = mockRes();
    await unassignHrCtrl({ body: { recruiterId: "r1" } }, res9);
    assert.equal(res9.statusCode, 200);
  } finally {
    managerService.createManager = origCreate;
    managerService.getAllManagers = origGetAll;
    managerService.getManagerStats = origGetStats;
    managerService.getManagerById = origGetById;
    managerService.updateManager = origUpdate;
    managerService.toggleManagerStatus = origToggle;
    managerService.deleteManager = origDelete;
    managerService.assignHrToManager = origAssign;
    managerService.unassignHrFromManager = origUnassign;
  }
});

/* =========================================================================
   3. SERVICE ERROR & SUCCESS TESTS
   ========================================================================= */

test("managerService createManager creates user, manager profile, and handles duplicate", async () => {
  const origStartSession = mongoose.startSession;
  const origUserFindOne = User.findOne;
  const origUserCreate = User.create;
  const origCounterUpdate = Counter.findOneAndUpdate;
  const origMgrCreate = Manager.create;

  const mockSession = {
    withTransaction: async (fn) => fn(),
    endSession: async () => {},
  };

  try {
    mongoose.startSession = async () => mockSession;

    const dummyUserId = new mongoose.Types.ObjectId();
    const dummyMgrId = new mongoose.Types.ObjectId();

    const createQuery = (val) => {
      const q = {
        select: () => q,
        session: () => q,
        then: (resolve) => Promise.resolve(val).then(resolve),
      };
      return q;
    };

    User.findOne = () => createQuery(null);
    User.create = async (arr) => {
      const data = Array.isArray(arr) ? arr[0] : arr;
      return [{ _id: dummyUserId, email: data.email, isActive: true }];
    };
    Counter.findOneAndUpdate = async () => ({ seq: 99 });
    Manager.create = async (arr) => {
      const data = Array.isArray(arr) ? arr[0] : arr;
      return [
        {
          _id: dummyMgrId,
          userId: dummyUserId,
          managerID: data.managerID,
          fullName: data.fullName,
          mobileNumber: data.mobileNumber,
          expiryDate: data.expiryDate,
          createdAt: new Date(),
        },
      ];
    };

    const res = await managerService.createManager({
      email: "newmgr@test.com",
      password: "Password@123",
      fullName: "New Manager",
      mobileNumber: "9876543210",
      expiryDate: "2027-01-01",
    });

    assert.equal(res.id, "HSMG-099");
    assert.equal(res.name, "New Manager");
    assert.equal(res.email, "newmgr@test.com");

    // Test duplicate email
    User.findOne = () => createQuery({ _id: dummyUserId, email: "exists@test.com" });
    await assert.rejects(
      async () => managerService.createManager({ email: "exists@test.com", password: "123" }),
      (err) => err instanceof ApiError && err.statusCode === 409
    );

    // Test code 11000 duplicate
    User.findOne = () => {
      const err = new Error("Duplicate");
      err.code = 11000;
      throw err;
    };
    await assert.rejects(
      async () => managerService.createManager({ email: "dup@test.com", password: "123" }),
      (err) => err.statusCode === 409 || err.code === 11000
    );
  } finally {
    mongoose.startSession = origStartSession;
    User.findOne = origUserFindOne;
    User.create = origUserCreate;
    Counter.findOneAndUpdate = origCounterUpdate;
    Manager.create = origMgrCreate;
  }
});

test("managerService delegates and handles 404s and errors", async () => {
  const origFindById = Manager.findById;
  const origFindOne = Manager.findOne;
  const origRecFind = Recruiter.findOne;

  try {
    Manager.findById = () => ({ populate: () => Promise.resolve(null) });
    Manager.findOne = () => ({ populate: () => Promise.resolve(null) });
    Recruiter.findOne = () => Promise.resolve(null);

    // getManagerById 404
    await assert.rejects(
      async () => managerService.getManagerById("nonexistent-id-999"),
      (err) => err instanceof ApiError && err.statusCode === 404
    );

    // updateManager 404
    await assert.rejects(
      async () => managerService.updateManager("nonexistent-id-999", { fullName: "X" }),
      (err) => err instanceof ApiError && err.statusCode === 404
    );

    // toggleManagerStatus 404
    await assert.rejects(
      async () => managerService.toggleManagerStatus("nonexistent-id-999", "active"),
      (err) => err instanceof ApiError && err.statusCode === 404
    );

    // deleteManager 404
    await assert.rejects(
      async () => managerService.deleteManager("nonexistent-id-999"),
      (err) => err instanceof ApiError && err.statusCode === 404
    );

    // assignHrToManager error
    await assert.rejects(
      async () => managerService.assignHrToManager("invalid-rec", "invalid-mgr"),
      (err) => err instanceof ApiError && err.statusCode === 400
    );

    // unassignHrFromManager error
    await assert.rejects(
      async () => managerService.unassignHrFromManager("invalid-rec"),
      (err) => err instanceof ApiError && err.statusCode === 400
    );
  } finally {
    Manager.findById = origFindById;
    Manager.findOne = origFindOne;
    Recruiter.findOne = origRecFind;
  }
});

/* =========================================================================
   4. REPOSITORY METHOD TESTS WITH MOCKED MONGOOSE
   ========================================================================= */

test("manager.repository generateManagerID produces sequential HSMG ids", async () => {
  const origFindOneAndUpdate = Counter.findOneAndUpdate;
  try {
    Counter.findOneAndUpdate = async () => ({ seq: 7 });
    const id = await managerRepo.generateManagerID({});
    assert.equal(id, "HSMG-007");
  } finally {
    Counter.findOneAndUpdate = origFindOneAndUpdate;
  }
});

test("manager.repository findManagerByIdOrManagerID handles ObjectId and string ID", async () => {
  const origFindById = Manager.findById;
  const origFindOne = Manager.findOne;

  try {
    const fakeManager = {
      _id: new mongoose.Types.ObjectId(),
      managerID: "HSMG-001",
      userId: { email: "mgr@test.com", isActive: true },
    };

    Manager.findById = (id) => ({
      populate: () => Promise.resolve(fakeManager),
    });
    Manager.findOne = (q) => ({
      populate: () => Promise.resolve(fakeManager),
    });

    const res1 = await managerRepo.findManagerByIdOrManagerID(fakeManager._id.toString());
    assert.equal(res1.managerID, "HSMG-001");

    const res2 = await managerRepo.findManagerByIdOrManagerID("HSMG-001");
    assert.equal(res2.managerID, "HSMG-001");
  } finally {
    Manager.findById = origFindById;
    Manager.findOne = origFindOne;
  }
});

test("manager.repository findAllManagersWithStats filters and aggregates correctly", async () => {
  const origManagerFind = Manager.find;
  const origManagerFindOne = Manager.findOne;
  const origManagerFindById = Manager.findById;
  const origRecruiterFind = Recruiter.find;
  const origRecruiterCount = Recruiter.countDocuments;
  const origJobFind = Job.find;
  const origInternshipFind = Internship.find;
  const origAppAggregate = Application.aggregate;

  try {
    const dummyMgrId = new mongoose.Types.ObjectId();
    const dummyRecId = new mongoose.Types.ObjectId();

    Recruiter.countDocuments = async () => 1;

    const dummyManagerList = [
      {
        _id: dummyMgrId,
        managerID: "HSMG-001",
        fullName: "Rohan Verma",
        mobileNumber: "9876543210",
        expiryDate: new Date("2026-12-31"),
        createdAt: new Date(),
        userId: { email: "rohan@test.com", isActive: true, lastLogin: new Date() },
      },
    ];

    Manager.find = () => ({
      populate: () => ({
        sort: () => ({
          lean: () => Promise.resolve(dummyManagerList),
        }),
        lean: () => Promise.resolve(dummyManagerList),
      }),
    });

    Manager.findOne = () => ({
      populate: () => Promise.resolve(dummyManagerList[0]),
    });
    Manager.findById = () => ({
      populate: () => Promise.resolve(dummyManagerList[0]),
    });

    Recruiter.find = () => ({
      select: () => ({
        lean: () => Promise.resolve([
          {
            _id: dummyRecId,
            managedHiringHrId: "HS-HR-001",
            fullName: "Priya HR",
            email: "priya@test.com",
            mobileNumber: "9123456780",
            manager: dummyMgrId,
            accountStatus: "active",
            createdAt: new Date(),
          },
        ]),
      }),
    });

    Job.find = () => ({
      select: () => ({
        lean: () => Promise.resolve([
          { _id: new mongoose.Types.ObjectId(), recruiterId: dummyRecId },
        ]),
      }),
    });

    Internship.find = () => ({
      select: () => ({
        lean: () => Promise.resolve([]),
      }),
    });

    Application.aggregate = () => Promise.resolve([
      {
        _id: dummyRecId,
        total: 10,
        today: 2,
        thisMonth: 5,
        thisYear: 10,
        interviewsCompleted: 3,
        selected: 1,
      },
    ]);

    // Test with all statuses and empty search
    const list1 = await managerRepo.findAllManagersWithStats({ search: "", status: "all" });
    assert.equal(list1.length, 1);
    assert.equal(list1[0].managerID, "HSMG-001");
    assert.equal(list1[0].assignedHrs, 1);

    // Test with search filter match
    const list2 = await managerRepo.findAllManagersWithStats({ search: "rohan", status: "active" });
    assert.equal(list2.length, 1);

    // Test with search filter mismatch
    const list3 = await managerRepo.findAllManagersWithStats({ search: "nonexistent", status: "all" });
    assert.equal(list3.length, 0);

    // Test getManagerStats
    const stats = await managerRepo.getManagerStats();
    assert.equal(stats.totalManagers, 1);
    assert.equal(stats.activeManagers, 1);
    assert.equal(stats.assignedHrs, 1);

    // Test getManagerWithAssignedHrs
    const mgrWithHrs = await managerRepo.getManagerWithAssignedHrs("HSMG-001");
    assert.equal(mgrWithHrs.managerID, "HSMG-001");
    assert.equal(mgrWithHrs.assignedHrsList.length, 1);
  } finally {
    Manager.find = origManagerFind;
    Manager.findOne = origManagerFindOne;
    Manager.findById = origManagerFindById;
    Recruiter.find = origRecruiterFind;
    Recruiter.countDocuments = origRecruiterCount;
    Job.find = origJobFind;
    Internship.find = origInternshipFind;
    Application.aggregate = origAppAggregate;
  }
});

test("manager.repository update, toggle, delete, assign, unassign workflows", async () => {
  const origFindById = Manager.findById;
  const origFindOne = Manager.findOne;
  const origMgrUpdate = Manager.findByIdAndUpdate;
  const origUserUpdate = User.findByIdAndUpdate;
  const origMgrDelete = Manager.findByIdAndDelete;
  const origUserDelete = User.findByIdAndDelete;
  const origRecUpdateMany = Recruiter.updateMany;
  const origRecFindOne = Recruiter.findOne;

  try {
    const dummyMgrId = new mongoose.Types.ObjectId();
    const dummyUserId = new mongoose.Types.ObjectId();
    const dummyRecId = new mongoose.Types.ObjectId();

    const fakeManager = {
      _id: dummyMgrId,
      managerID: "HSMG-001",
      userId: { _id: dummyUserId, email: "m@test.com", isActive: true },
      save: async () => fakeManager,
    };

    Manager.findById = () => ({
      populate: () => Promise.resolve(fakeManager),
    });
    Manager.findOne = () => ({
      populate: () => Promise.resolve(fakeManager),
    });

    Manager.findByIdAndUpdate = async (id, data) => ({ ...fakeManager, ...data });
    User.findByIdAndUpdate = async (id, data) => ({ _id: id, ...data });
    Manager.findByIdAndDelete = async () => fakeManager;
    User.findByIdAndDelete = async () => ({ _id: dummyUserId });
    Recruiter.updateMany = async () => ({ modifiedCount: 1 });

    // updateManager
    const updated = await managerRepo.updateManager("HSMG-001", {
      fullName: "Updated Manager",
      mobileNumber: "9988776655",
      status: "Inactive",
      expiryDate: "2027-01-01",
    });
    assert.ok(updated);

    // toggleManagerStatus
    const toggled = await managerRepo.toggleManagerStatus("HSMG-001", "inactive");
    assert.equal(toggled.status, "Inactive");

    // deleteManager
    const deleted = await managerRepo.deleteManager("HSMG-001");
    assert.equal(deleted, true);

    // assignHrToManager
    const fakeRecruiter = {
      _id: dummyRecId,
      fullName: "Priya HR",
      managedHiringHrId: "HS-HR-001",
      manager: null,
      save: async () => fakeRecruiter,
    };
    Recruiter.findOne = () => Promise.resolve(fakeRecruiter);

    const assignRes = await managerRepo.assignHrToManager(dummyRecId.toString(), "HSMG-001");
    assert.equal(assignRes.managerId, "HSMG-001");

    // unassignHrFromManager
    fakeRecruiter.manager = dummyMgrId;
    const unassignRes = await managerRepo.unassignHrFromManager(dummyRecId.toString());
    assert.equal(unassignRes.unassigned, true);
  } finally {
    Manager.findById = origFindById;
    Manager.findOne = origFindOne;
    Manager.findByIdAndUpdate = origMgrUpdate;
    User.findByIdAndUpdate = origUserUpdate;
    Manager.findByIdAndDelete = origMgrDelete;
    User.findByIdAndDelete = origUserDelete;
    Recruiter.updateMany = origRecUpdateMany;
    Recruiter.findOne = origRecFindOne;
  }
});

/* =========================================================================
   5. MANAGED-HR-MANAGEMENT REPOSITORY FORMATTING TESTS
   ========================================================================= */

test("formatHrRecord correctly formats populated manager and computed metrics", () => {
  const dummyMgrId = new mongoose.Types.ObjectId();
  const dummyRecId = new mongoose.Types.ObjectId();

  const recruiterDoc = {
    _id: dummyRecId,
    managedHiringHrId: "HS-HR-001",
    fullName: "Priya Sharma",
    email: "priya@example.com",
    mobileNumber: "9876543210",
    accountStatus: "active",
    createdAt: new Date("2026-01-15"),
    manager: {
      _id: dummyMgrId,
      managerID: "HSMG-001",
      fullName: "Rohan Verma",
    },
  };

  const stats = {
    jobs: 10,
    applications: 25,
    today: 4,
    interviewsCompleted: 8,
    candidatesSelected: 3,
  };

  const record = formatHrRecord(recruiterDoc, stats, Array(10).fill({}));
  assert.equal(record.id, "HS-HR-001");
  assert.equal(record.assignedManagerId, "HSMG-001");
  assert.equal(record.assignedManagerName, "Rohan Verma");
  assert.equal(record.totalJobsPosted, 10);
  assert.equal(record.applicationsToday, 4);
  assert.equal(record.interviewsCompleted, 8);
  assert.equal(record.candidatesSelected, 3);
});
