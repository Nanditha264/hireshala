import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { getRecruiterProfile, updateRecruiterProfile } = await import(
  "../src/modules/recruiter/services/profile.service.js"
);
const { default: Recruiter } = await import(
  "../src/modules/recruiter/models/recruiter.model.js"
);
const { default: Company } = await import(
  "../src/modules/company/models/company.model.js"
);

const recruiterData = {
  firstName: "Asha",
  lastName: "Rao",
  companyName: "Acme Inc",
  personalEmail: "asha@acme.com",
  contactNumber: "9876543210",
  whatsappNumber: "9876543211",
  designation: "HR Manager",
  workLocation: "Bengaluru",
};

const companyData = {
  organizationName: "Acme Inc",
  officialEmail: "hr@acme.com",
  contactNumber: "9876543210",
  industry: "Technology",
  companySize: "51-200",
  headquartersLocation: "Bengaluru",
  fullAddress: "MG Road, Bengaluru",
};

test("getRecruiterProfile exposes completion metadata", async () => {
  const originalFindOne = Recruiter.findOne;
  const originalCompanyFindById = Company.findById;
  Recruiter.findOne = async () => ({
    ...recruiterData,
    companyId: "company-id",
  });
  Company.findById = () => ({ lean: async () => companyData });

  try {
    const profile = await getRecruiterProfile("user-id");
    assert.equal(profile.profileCompletion.completed, true);
    assert.equal(profile.companyCompletion.completed, true);
    assert.equal(profile.canPostOpportunities, true);
  } finally {
    Recruiter.findOne = originalFindOne;
    Company.findById = originalCompanyFindById;
  }
});

test("getRecruiterProfile handles a recruiter without a company", async () => {
  const originalFindOne = Recruiter.findOne;
  Recruiter.findOne = async () => ({ ...recruiterData, companyId: null });

  try {
    const profile = await getRecruiterProfile("user-id");
    assert.equal(profile.profileCompletion.completed, true);
    assert.equal(profile.companyCompletion.completed, false);
    assert.equal(profile.canPostOpportunities, false);
  } finally {
    Recruiter.findOne = originalFindOne;
  }
});

test("updateRecruiterProfile recalculates profileCompleted from all fields", async () => {
  const originalFindOne = Recruiter.findOne;
  const originalUpdate = Recruiter.findOneAndUpdate;
  let captured = null;
  Recruiter.findOne = async () => ({
    ...recruiterData,
    companyId: null,
    toObject: () => ({ ...recruiterData, companyId: null }),
  });
  Recruiter.findOneAndUpdate = async (_filter, update) => {
    captured = update.$set;
    return { ...recruiterData, ...captured };
  };

  try {
    const complete = await updateRecruiterProfile("user-id", {
      ...recruiterData,
      companyId: null,
      contactNo: recruiterData.contactNumber,
      whatsappNo: recruiterData.whatsappNumber,
    });
    assert.equal(complete.profileCompleted, true);

    await updateRecruiterProfile("user-id", {
      ...recruiterData,
      companyId: null,
      designation: "",
      contactNo: recruiterData.contactNumber,
      whatsappNo: recruiterData.whatsappNumber,
    });
    assert.equal(captured.profileCompleted, false);
  } finally {
    Recruiter.findOne = originalFindOne;
    Recruiter.findOneAndUpdate = originalUpdate;
  }
});
