import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { applyRecruiterCompanyDetails, isCompanyDetailsLocked } = await import(
  "../src/modules/company/services/company.service.js"
);
const { default: Company } = await import("../src/modules/company/models/company.model.js");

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
