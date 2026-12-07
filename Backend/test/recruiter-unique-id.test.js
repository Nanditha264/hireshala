import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

process.env.SKIP_DB_CONNECTION = "true";

const {
  buildPrefixedId,
  generatePrefixedId,
  isDuplicateErrorForField,
} = await import("../src/modules/auth/utils/student-id.util.js");
const {
  default: Recruiter,
  assignRecruiterUniqueIdBeforeSave,
} = await import("../src/modules/recruiter/models/recruiter.model.js");
const {
  mapRecruiterToPlanDto,
  matchesRecruiterPlanSearch,
  findRecruitersForPlanManagement,
} = await import(
  "../src/modules/admin/recruiter-management/repositories/recruiter-plan.repository.js"
);
const { default: RecruiterAccessAction } = await import(
  "../src/modules/admin/recruiter-management/models/recruiter-access-action.model.js"
);
const { default: Job } = await import(
  "../src/modules/job/models/job.model.js"
);
const { default: Internship } = await import(
  "../src/modules/internship/models/internship.model.js"
);
const { default: PricingModel } = await import(
  "../src/modules/admin/content-management/models/pricing-model.model.js"
);

const recruiterObjectId = new mongoose.Types.ObjectId(
  "507f1f77bcf86cd7994390ab"
);

test("prefixed ID helpers build deterministic and random IDs", () => {
  assert.equal(buildPrefixedId(recruiterObjectId, "HSR"), "HSR4390AB");
  assert.equal(buildPrefixedId(null, "HSR"), "");
  assert.match(generatePrefixedId("HSR"), /^HSR[A-F0-9]{6}$/);
});

test("duplicate detection only accepts code 11000 for the requested field", () => {
  assert.equal(
    isDuplicateErrorForField({
      code: 11000,
      keyValue: { recruiterUniqueId: "HSR000001" },
    }, "recruiterUniqueId"),
    true
  );
  assert.equal(
    isDuplicateErrorForField(
      { code: 11000, keyPattern: { email: 1 } },
      "recruiterUniqueId"
    ),
    false
  );
  assert.equal(
    isDuplicateErrorForField(
      { code: 11001, keyPattern: { recruiterUniqueId: 1 } },
      "recruiterUniqueId"
    ),
    false
  );
});

test("new recruiter profiles receive an ID derived from their MongoDB _id", () => {
  const recruiter = {
    _id: recruiterObjectId,
    isNew: true,
    recruiterUniqueId: undefined,
  };
  assignRecruiterUniqueIdBeforeSave.call(recruiter);
  assert.equal(recruiter.recruiterUniqueId, "HSR4390AB");

  const existing = { ...recruiter, isNew: false, recruiterUniqueId: undefined };
  assignRecruiterUniqueIdBeforeSave.call(existing);
  assert.equal(existing.recruiterUniqueId, undefined);
});

test("recruiter creation retries a duplicate recruiterUniqueId with a random ID", async () => {
  const originalCreate = Recruiter.create;
  const attempts = [];
  Recruiter.create = async (data) => {
    attempts.push(data);
    if (attempts.length === 1) {
      const error = new Error("Duplicate recruiterUniqueId");
      error.code = 11000;
      error.keyPattern = { recruiterUniqueId: 1 };
      throw error;
    }
    return data;
  };

  try {
    const data = await Recruiter.createWithRecruiterUniqueId({
      _id: recruiterObjectId,
      userId: new mongoose.Types.ObjectId(),
    });
    assert.equal(attempts.length, 2);
    assert.equal(attempts[0].recruiterUniqueId, "HSR4390AB");
    assert.match(attempts[1].recruiterUniqueId, /^HSR[A-F0-9]{6}$/);
    assert.equal(data.recruiterUniqueId, attempts[1].recruiterUniqueId);
  } finally {
    Recruiter.create = originalCreate;
  }
});

test("recruiter creation does not retry duplicate keys for other fields", async () => {
  const originalCreate = Recruiter.create;
  let attempts = 0;
  Recruiter.create = async () => {
    attempts += 1;
    const error = new Error("Duplicate userId");
    error.code = 11000;
    error.keyPattern = { userId: 1 };
    throw error;
  };

  try {
    await assert.rejects(
      Recruiter.createWithRecruiterUniqueId({ userId: recruiterObjectId }),
      /Duplicate userId/
    );
    assert.equal(attempts, 1);
  } finally {
    Recruiter.create = originalCreate;
  }
});

test("recruiter creation stops after five duplicate recruiterUniqueId attempts", async () => {
  const originalCreate = Recruiter.create;
  let attempts = 0;
  Recruiter.create = async () => {
    attempts += 1;
    const error = new Error("Duplicate recruiterUniqueId");
    error.code = 11000;
    error.keyPattern = { recruiterUniqueId: 1 };
    throw error;
  };

  try {
    await assert.rejects(
      Recruiter.createWithRecruiterUniqueId({ userId: recruiterObjectId }),
      /Duplicate recruiterUniqueId/
    );
    assert.equal(attempts, 5);
  } finally {
    Recruiter.create = originalCreate;
  }
});

test("recruiter upserts retry only duplicate recruiterUniqueId errors", async () => {
  const originalFindOneAndUpdate = Recruiter.findOneAndUpdate;
  const updates = [];
  Recruiter.findOneAndUpdate = async (_filter, update) => {
    updates.push(update);
    if (updates.length === 1) {
      const error = new Error("Duplicate recruiterUniqueId");
      error.code = 11000;
      error.keyValue = { recruiterUniqueId: "HSR000001" };
      throw error;
    }
    return update;
  };

  try {
    const result = await Recruiter.findOneAndUpdateWithRecruiterUniqueId(
      { userId: recruiterObjectId },
      { $set: { companyName: "HireShala" } },
      { upsert: true, new: true }
    );
    assert.equal(updates.length, 2);
    assert.equal(
      updates[0].$setOnInsert.recruiterUniqueId,
      buildPrefixedId(updates[0].$setOnInsert._id, "HSR")
    );
    assert.match(
      updates[1].$setOnInsert.recruiterUniqueId,
      /^HSR[A-F0-9]{6}$/
    );
    assert.equal(result, updates[1]);
  } finally {
    Recruiter.findOneAndUpdate = originalFindOneAndUpdate;
  }
});

test("Recruiter schema has a unique sparse recruiterUniqueId index", () => {
  const index = Recruiter.schema
    .indexes()
    .find(([fields]) => fields.recruiterUniqueId === 1);
  assert.deepEqual(index, [
    { recruiterUniqueId: 1 },
    { unique: true, sparse: true },
  ]);
  assert.equal(Recruiter.schema.path("recruiterUniqueId").options.select, false);

  const recruiter = new Recruiter({
    recruiterUniqueId: "HSRPRIVATE",
  });
  assert.equal(recruiter.toJSON().recruiterUniqueId, undefined);
  assert.equal(recruiter.toObject().recruiterUniqueId, undefined);
});

test("plan mapper prefers the stored ID and computes the no-hyphen fallback", () => {
  const now = new Date("2026-12-07T00:00:00Z");
  const base = {
    _id: recruiterObjectId,
    firstName: "Test",
    lastName: "Recruiter",
    accountStatus: "approved",
  };

  assert.equal(
    mapRecruiterToPlanDto(
      { ...base, recruiterUniqueId: "HSRSTORED" },
      null,
      null,
      now
    ).uniqueId,
    "HSRSTORED"
  );
  assert.equal(
    mapRecruiterToPlanDto(base, null, null, now).uniqueId,
    "HSR4390AB"
  );
});

test("plan search matches hyphenated or unhyphenated IDs regardless of case", () => {
  assert.equal(
    matchesRecruiterPlanSearch(["HSRABC123"], "hsr-abc123"),
    true
  );
  assert.equal(
    matchesRecruiterPlanSearch(["HSR-ABC123"], "hsrabc123"),
    true
  );
  assert.equal(matchesRecruiterPlanSearch(["HireShala"], "hire"), true);
  assert.equal(matchesRecruiterPlanSearch(["HSRABC123"], "not-found"), false);
  assert.equal(matchesRecruiterPlanSearch(["HSRABC123"], ""), true);
});

test("plan list search normalizes stored recruiter IDs with or without a hyphen", async () => {
  const recruiters = [
    {
      _id: recruiterObjectId,
      recruiterUniqueId: "HSRABC123",
      firstName: "Stored",
      lastName: "Recruiter",
      accountStatus: "approved",
    },
    {
      _id: new mongoose.Types.ObjectId(),
      recruiterUniqueId: "HSR-XYZ123",
      firstName: "Legacy",
      lastName: "Recruiter",
      accountStatus: "approved",
    },
  ];
  const selections = [];
  const targets = [
    [Recruiter, "find", () => ({
      select(selection) {
        selections.push(selection);
        return this;
      },
      populate() {
        return this;
      },
      sort() {
        return this;
      },
      lean: async () => recruiters,
    })],
    [PricingModel, "findOne", () => ({ lean: async () => null })],
    [RecruiterAccessAction, "aggregate", async () => []],
    [Job, "aggregate", async () => []],
    [Internship, "aggregate", async () => []],
  ];
  const originals = targets.map(([target, key]) => target[key]);

  targets.forEach(([target, key, implementation]) => {
    target[key] = implementation;
  });

  try {
    const hyphenated = await findRecruitersForPlanManagement({
      search: "hsr-abc123",
    });
    const unhyphenated = await findRecruitersForPlanManagement({
      search: "hsrxyz123",
    });

    assert.deepEqual(
      hyphenated.items.map((item) => item.uniqueId),
      ["HSRABC123"]
    );
    assert.deepEqual(
      unhyphenated.items.map((item) => item.uniqueId),
      ["HSR-XYZ123"]
    );
    assert.ok(selections.includes("+recruiterUniqueId"));
  } finally {
    targets.forEach(([target, key], index) => {
      target[key] = originals[index];
    });
  }
});
