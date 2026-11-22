import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { createCompanyService } = await import(
  "../src/modules/company/services/company.service.js"
);
const { default: Company, COMPANY_VERIFICATION_STATUS } = await import(
  "../src/modules/company/models/company.model.js"
);
const { default: Recruiter } = await import(
  "../src/modules/recruiter/models/recruiter.model.js"
);

test("saving details reuses and updates the signup pending company", async () => {
  const originalCompanyFindOne = Company.findOne;
  const originalUpdate = Company.findByIdAndUpdate;
  const originalRecruiterFindOne = Recruiter.findOne;
  const originalRecruiterUpdate = Recruiter.findByIdAndUpdate;

  const pending = {
    _id: "pending-company-id",
    organizationName: "Acme Inc",
    verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
    // Signup creates this pending company on behalf of the recruiter.
    createdBy: "recruiter-id",
    createdByModel: "Recruiter",
  };
  let capturedUpdate = null;

  Company.findOne = async (query) =>
    query.verificationStatus === COMPANY_VERIFICATION_STATUS.VERIFIED
      ? null
      : pending;
  Company.findByIdAndUpdate = async (_id, update) => {
    capturedUpdate = update;
    return { ...pending, ...update };
  };
  Recruiter.findOne = async () => ({ _id: "recruiter-id" });
  Recruiter.findByIdAndUpdate = async () => ({ _id: "recruiter-id" });

  try {
    const result = await createCompanyService(
      {
        organizationName: "Acme Inc",
        officialEmail: "hr@acme.com",
        contactNumber: "9876543210",
        companySize: "51-200",
        headquartersLocation: "Bengaluru",
        fullAddress: "MG Road, Bengaluru",
      },
      "recruiter-id",
    );

    assert.ok(capturedUpdate, "pending company should be updated with submitted details");
    assert.equal(capturedUpdate.fullAddress, "MG Road, Bengaluru");
    assert.equal(capturedUpdate.companySize, "51-200");
    assert.equal(capturedUpdate.officialEmail, "hr@acme.com");
    assert.equal(capturedUpdate.verificationStatus, COMPANY_VERIFICATION_STATUS.PENDING);
    assert.equal(result.fullAddress, "MG Road, Bengaluru");
  } finally {
    Company.findOne = originalCompanyFindOne;
    Company.findByIdAndUpdate = originalUpdate;
    Recruiter.findOne = originalRecruiterFindOne;
    Recruiter.findByIdAndUpdate = originalRecruiterUpdate;
  }
});
