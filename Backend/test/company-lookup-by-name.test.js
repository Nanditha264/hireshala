import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { findCompanyByRecruiterId } = await import(
  "../src/modules/company/repositories/company.repository.js"
);
const { default: Company } = await import(
  "../src/modules/company/models/company.model.js"
);
const { default: Recruiter } = await import(
  "../src/modules/recruiter/models/recruiter.model.js"
);

// Mongoose-style query: awaitable, and also chainable with .select().
const query = (value) => Object.assign(Promise.resolve(value), { select: () => Promise.resolve(value) });

const withStubs = async ({ recruiter, companies }, run) => {
  const originalRecruiterFindOne = Recruiter.findOne;
  const originalCompanyFindOne = Company.findOne;
  const originalCompanyFindById = Company.findById;

  Recruiter.findOne = () => query(recruiter);
  Company.findById = () => query(null);
  Company.findOne = (filter) => {
    const status = filter.verificationStatus;
    // Lookups by creator/recruiter id (no name) find nothing: B was never linked.
    if (!filter.organizationName) return query(null);
    return query(companies.find((c) => c.verificationStatus === status && filter.organizationName.$regex.test(c.organizationName)) || null);
  };

  try {
    return await run();
  } finally {
    Recruiter.findOne = originalRecruiterFindOne;
    Company.findOne = originalCompanyFindOne;
    Company.findById = originalCompanyFindById;
  }
};

const recruiterB = { _id: "507f1f77bcf86cd799439011", personalEmail: "b@x.com", companyName: "Acme Inc" };
const USER_ID = "507f1f77bcf86cd799439012";

test("an unlinked recruiter finds the company with the same name (verified first)", async () => {
  const companies = [
    { _id: "pending", organizationName: "acme inc", verificationStatus: "PENDING" },
    { _id: "verified", organizationName: "Acme Inc", verificationStatus: "VERIFIED" },
  ];

  const found = await withStubs({ recruiter: recruiterB, companies }, () => findCompanyByRecruiterId(USER_ID));

  assert.equal(found._id, "verified");
});

test("falls back to a pending company with the same name", async () => {
  const companies = [{ _id: "pending", organizationName: "Acme Inc", verificationStatus: "PENDING" }];

  const found = await withStubs({ recruiter: recruiterB, companies }, () => findCompanyByRecruiterId(USER_ID));

  assert.equal(found._id, "pending");
});

test("never matches a rejected company or a different name", async () => {
  const companies = [
    { _id: "rejected", organizationName: "Acme Inc", verificationStatus: "REJECTED" },
    { _id: "other", organizationName: "Acme Industries", verificationStatus: "VERIFIED" },
  ];

  const found = await withStubs({ recruiter: recruiterB, companies }, () => findCompanyByRecruiterId(USER_ID));

  assert.equal(found, null);
});

test("returns null when the recruiter has no company name", async () => {
  const found = await withStubs(
    { recruiter: { ...recruiterB, companyName: "" }, companies: [] },
    () => findCompanyByRecruiterId(USER_ID),
  );

  assert.equal(found, null);
});

test("regex characters in the company name are matched literally", async () => {
  const companies = [{ _id: "dots", organizationName: "A.B Corp", verificationStatus: "VERIFIED" }];

  const found = await withStubs(
    { recruiter: { ...recruiterB, companyName: "AxB Corp" }, companies },
    () => findCompanyByRecruiterId(USER_ID),
  );

  assert.equal(found, null);
});

test("two recruiters of one company resolve the same company and both pass the posting gate", async () => {
  const { getPostingEligibility } = await import("../src/modules/recruiter/helper/profileCompletion.helper.js");

  const company = {
    _id: "shared-company",
    organizationName: "Acme Inc",
    officialEmail: "hr@acme.com",
    contactNumber: "9876543210",
    industry: "Technology",
    companySize: "51-200",
    headquartersLocation: "Pune",
    fullAddress: "MG Road, Pune",
    verificationStatus: "VERIFIED",
  };
  const recruiter = (id) => ({
    _id: id,
    companyId: "shared-company",
    companyName: "Acme Inc",
    firstName: "Test",
    lastName: id,
    personalEmail: `${id}@acme.com`,
    contactNumber: "9876543210",
    whatsappNumber: "9876543210",
    designation: "HR",
    workLocation: "Pune",
  });

  const originalRecruiterFindOne = Recruiter.findOne;
  const originalCompanyFindById = Company.findById;
  let current;
  Recruiter.findOne = () => query(current);
  Company.findById = () => query(company);

  try {
    const seen = [];
    for (const id of ["recruiter-a", "recruiter-b", "recruiter-c"]) {
      current = recruiter(id);
      const found = await findCompanyByRecruiterId(USER_ID);
      seen.push(found._id);
      assert.equal(getPostingEligibility(current, found).canPost, true, `${id} should be able to post`);
    }
    assert.deepEqual(new Set(seen), new Set(["shared-company"]));
  } finally {
    Recruiter.findOne = originalRecruiterFindOne;
    Company.findById = originalCompanyFindById;
  }
});
