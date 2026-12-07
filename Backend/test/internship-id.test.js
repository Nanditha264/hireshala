import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const {
  formatInternshipId,
  generateInternshipId,
  backfillLegacyInternshipIds,
} = await import("../src/modules/internship/utils/internshipId.util.js");
const { default: Internship } = await import(
  "../src/modules/internship/models/internship.model.js"
);
const { default: InternshipCounter } = await import(
  "../src/modules/internship/models/internshipCounter.model.js"
);
const { default: Recruiter } = await import(
  "../src/modules/recruiter/models/recruiter.model.js"
);
const { createInternshipController } = await import(
  "../src/modules/internship/controllers/internship.controller.js"
);
const { updateInternshipService } = await import(
  "../src/modules/internship/services/internship.service.js"
);
const { getAllPublicInternships } = await import(
  "../src/modules/internship/repositories/internship.repository.js"
);

const oid = () => new mongoose.Types.ObjectId();

const completeRecruiter = (rid) => ({
  _id: rid,
  personalEmail: "recruiter@example.com",
  firstName: "Asha",
  lastName: "Rao",
  companyName: "Acme Inc",
  contactNumber: "9876543210",
  whatsappNumber: "9876543211",
  designation: "HR Manager",
  workLocation: "Bengaluru",
  isAdminManaged: false,
});

const completeCompany = (cid) => ({
  _id: cid,
  organizationName: "Acme Inc",
  officialEmail: "hr@acme.com",
  contactNumber: "9876543210",
  industry: "Technology",
  companySize: "51-200",
  headquartersLocation: "Bengaluru",
  fullAddress: "MG Road, Bengaluru",
});

test("internship ID format uses HSPI prefix and zero padding until two digits", () => {
  assert.equal(formatInternshipId(1), "HSPI01");
  assert.equal(formatInternshipId(9), "HSPI09");
  assert.equal(formatInternshipId(10), "HSPI10");
  assert.equal(formatInternshipId(123), "HSPI123");
});

test("generated internship IDs are sequential and unique under concurrent calls", async () => {
  const originalFind = Internship.find;
  const originalUpdateOne = InternshipCounter.updateOne;
  const originalFindOneAndUpdate = InternshipCounter.findOneAndUpdate;
  let sequence = 0;

  Internship.find = () => ({ select: () => ({ lean: async () => [] }) });
  InternshipCounter.updateOne = async () => ({});
  InternshipCounter.findOneAndUpdate = async () => {
    await Promise.resolve();
    sequence += 1;
    return { sequence };
  };

  try {
    const ids = await Promise.all(
      Array.from({ length: 25 }, () => generateInternshipId()),
    );

    assert.equal(ids[0], "HSPI01");
    assert.equal(ids[9], "HSPI10");
    assert.equal(ids[24], "HSPI25");
    assert.equal(new Set(ids).size, 25);
  } finally {
    Internship.find = originalFind;
    InternshipCounter.updateOne = originalUpdateOne;
    InternshipCounter.findOneAndUpdate = originalFindOneAndUpdate;
  }
});

test("create internship persists generated internshipId, ignores client value, and keeps Mongo _id", async () => {
  const originalCreate = Internship.create;
  const originalRecruiterFindOne = Recruiter.findOne;
  const originalFindOneAndUpdate = InternshipCounter.findOneAndUpdate;
  const rid = oid();
  const cid = oid();
  const mongoId = oid();
  let sequence = 0;
  let createdData;

  InternshipCounter.findOneAndUpdate = async () => ({ sequence: ++sequence });
  Internship.create = async (data) => {
    createdData = data;
    return { _id: mongoId, ...data };
  };
  Recruiter.findOne = () => ({ select: async () => completeRecruiter(rid) });

  const req = {
    user: { id: "user-id", role: "recruiter", email: "recruiter@example.com" },
    company: completeCompany(cid),
    validatedBody: {
      title: "Automation Intern",
      status: "DRAFT",
      internshipId: "CLIENT_SUPPLIED_ID",
    },
  };

  const response = {
    statusCode: null,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };

  let forwardedError;

  try {
    await createInternshipController(req, response, (error) => {
      forwardedError = error;
    });

    assert.equal(forwardedError, undefined);
    assert.equal(response.statusCode, 201);
    assert.notEqual(createdData.internshipId, "CLIENT_SUPPLIED_ID");
    assert.equal(createdData.internshipId, "HSPI01");
    assert.equal(response.body.data.internshipId, "HSPI01");
    assert.equal(response.body.data._id, mongoId);
  } finally {
    Internship.create = originalCreate;
    Recruiter.findOne = originalRecruiterFindOne;
    InternshipCounter.findOneAndUpdate = originalFindOneAndUpdate;
  }
});

test("public internship listings select the formatted internshipId", async () => {
  const originalFind = Internship.find;
  let selectedFields = "";
  const query = {
    sort() { return this; },
    skip() { return this; },
    limit() { return this; },
    select(fields) {
      selectedFields = fields;
      return this;
    },
    populate() { return this; },
    lean: async () => [],
  };

  Internship.find = () => query;

  try {
    await getAllPublicInternships({ page: 1, limit: 10 });

    assert.match(selectedFields, /\binternshipId\b/);
  } finally {
    Internship.find = originalFind;
  }
});

test("internship updates cannot overwrite the generated internshipId", async () => {
  const originalRecruiterFindOne = Recruiter.findOne;
  const originalFindById = Internship.findById;
  const rid = oid();

  const existingDoc = {
    _id: oid(),
    recruiterId: rid,
    internshipId: "HSPI07",
    status: "DRAFT",
    set(fields) {
      Object.assign(this, fields);
    },
    async save() {
      return this;
    },
  };

  Recruiter.findOne = () => ({
    select: async () => completeRecruiter(rid),
  });
  Internship.findById = async () => existingDoc;

  try {
    const updated = await updateInternshipService(
      String(existingDoc._id),
      {
        internshipId: "CLIENT_SUPPLIED_ID",
        title: "Updated Title",
        status: "DRAFT",
      },
      "user-id",
    );

    assert.equal(updated.internshipId, "HSPI07");
    assert.equal(updated.title, "Updated Title");
  } finally {
    Recruiter.findOne = originalRecruiterFindOne;
    Internship.findById = originalFindById;
  }
});

test("legacy internships missing internshipId are backfilled without modifying existing IDs or _id", async () => {
  const originalFind = Internship.find;
  const originalUpdateOne = Internship.updateOne;
  const originalFindOneAndUpdate = InternshipCounter.findOneAndUpdate;
  let sequence = 5;
  const updates = [];
  let seenMissingFilter;

  Internship.find = (filter) => {
    if (Array.isArray(filter?.$or)) {
      seenMissingFilter = filter;
      return {
        select() { return this; },
        sort() { return this; },
        lean: async () => [{ _id: "legacy-int-1" }, { _id: "legacy-int-2" }],
      };
    }

    return {
      select: () => ({
        lean: async () => [{ internshipId: "HSPI05" }],
      }),
    };
  };
  Internship.updateOne = async (filter, update) => {
    updates.push({ filter, update });
    return { acknowledged: true };
  };
  InternshipCounter.findOneAndUpdate = async () => ({ sequence: ++sequence });

  try {
    await backfillLegacyInternshipIds();

    assert.ok(seenMissingFilter);
    assert.deepEqual(seenMissingFilter.$or, [
      { internshipId: { $exists: false } },
      { internshipId: null },
      { internshipId: "" },
    ]);
    assert.equal(updates.length, 2);
    assert.equal(updates[0].filter._id, "legacy-int-1");
    assert.equal(updates[0].update.$set.internshipId, "HSPI06");
    assert.equal(updates[1].filter._id, "legacy-int-2");
    assert.equal(updates[1].update.$set.internshipId, "HSPI07");
    assert.deepEqual(updates[0].filter.$or, seenMissingFilter.$or);
    assert.equal(updates[0].update.$set._id, undefined);
  } finally {
    Internship.find = originalFind;
    Internship.updateOne = originalUpdateOne;
    InternshipCounter.findOneAndUpdate = originalFindOneAndUpdate;
  }
});
