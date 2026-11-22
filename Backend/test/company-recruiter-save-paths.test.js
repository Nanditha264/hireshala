import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { createCompanyService, resolveUnlistedCompany } = await import(
  "../src/modules/company/services/company.service.js"
);
const { findCompanyByRecruiterId } = await import(
  "../src/modules/company/repositories/company.repository.js"
);
const { default: Company } = await import("../src/modules/company/models/company.model.js");
const { default: Recruiter } = await import("../src/modules/recruiter/models/recruiter.model.js");

// Mongoose-style query: awaitable and chainable with .select().
const query = (value) => Object.assign(Promise.resolve(value), { select: () => Promise.resolve(value) });

const USER_ID = "507f1f77bcf86cd799439012";
const COMPANY_ID = "507f1f77bcf86cd799439013";

const withModels = async (stubs, run) => {
  const originals = {
    companyFindOne: Company.findOne,
    companyFindById: Company.findById,
    companyUpdate: Company.findByIdAndUpdate,
    recruiterFindOne: Recruiter.findOne,
    recruiterUpdate: Recruiter.findByIdAndUpdate,
  };
  const updates = [];

  Company.findOne = stubs.companyFindOne ?? (() => query(null));
  Company.findById = stubs.companyFindById ?? (() => query(null));
  Company.findByIdAndUpdate = async (_id, update) => {
    updates.push(update);
    return { ...(stubs.companyBase || {}), _id, ...update };
  };
  Recruiter.findOne = stubs.recruiterFindOne ?? (() => query(null));
  Recruiter.findByIdAndUpdate = async () => ({ _id: "r1" });

  try {
    return await run(updates);
  } finally {
    Company.findOne = originals.companyFindOne;
    Company.findById = originals.companyFindById;
    Company.findByIdAndUpdate = originals.companyUpdate;
    Recruiter.findOne = originals.recruiterFindOne;
    Recruiter.findByIdAndUpdate = originals.recruiterUpdate;
  }
};

const verifiedBlank = {
  _id: COMPANY_ID,
  organizationName: "Acme Inc",
  verificationStatus: "VERIFIED",
  industry: "Technology",
  createdBy: "admin-1",
  createdByModel: "Admin",
};

test("picking a verified company from the list links it and fills only its blank details", async () => {
  await withModels(
    {
      recruiterFindOne: () => query({ _id: "r1" }),
      companyFindById: () => query(verifiedBlank),
      companyBase: verifiedBlank,
    },
    async (updates) => {
      const result = await createCompanyService(
        { companyId: COMPANY_ID, organizationName: "acme inc", officialEmail: "hr@acme.com", industry: "Retail" },
        USER_ID,
      );

      assert.deepEqual(updates[0], { officialEmail: "hr@acme.com" }, "existing industry is kept");
      assert.equal(result.officialEmail, "hr@acme.com");
    },
  );
});

test("saving without a company name completes the recruiter's own pending company", async () => {
  const own = {
    _id: COMPANY_ID,
    organizationName: "Acme Inc",
    verificationStatus: "PENDING",
    createdBy: "r1",
    createdByModel: "Recruiter",
  };

  await withModels(
    {
      recruiterFindOne: () => query({ _id: "r1", companyId: COMPANY_ID }),
      companyFindById: () => query(own),
      companyBase: own,
    },
    async (updates) => {
      await createCompanyService({ officialEmail: "hr@acme.com", companySize: "11-50" }, USER_ID);

      assert.equal(updates[0].officialEmail, "hr@acme.com");
      assert.equal(updates[0].verificationStatus, "PENDING");
    },
  );
});

test("a recruiter with a pending company of another name keeps that company and completes it", async () => {
  const own = {
    _id: COMPANY_ID,
    organizationName: "Old Name",
    verificationStatus: "PENDING",
    createdBy: "r1",
    createdByModel: "Recruiter",
  };

  await withModels(
    {
      recruiterFindOne: () => query({ _id: "r1", companyId: COMPANY_ID }),
      companyFindById: () => query(own),
      companyBase: own,
    },
    async (updates) => {
      const result = await resolveUnlistedCompany({
        Recruiter,
        recruiter: { _id: "r1" },
        payload: { organizationName: "New Name", officialEmail: "hr@new.com" },
        normalizedName: "new name",
      });

      assert.equal(updates[0].organizationName, "New Name");
      assert.equal(updates[0].verificationStatus, "PENDING");
      assert.equal(result._id, COMPANY_ID);
    },
  );
});

test("the company lookup by name returns null instead of throwing when the lookup fails", async () => {
  await withModels(
    {
      recruiterFindOne: () => {
        throw new Error("db down");
      },
    },
    async () => {
      assert.equal(await findCompanyByRecruiterId(USER_ID), null);
    },
  );
});
