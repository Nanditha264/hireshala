import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const {
  calculateRecruiterCompletion,
  calculateCompanyCompletion,
  getPostingEligibility,
  assertCanPostOpportunity,
} = await import("../src/modules/recruiter/helper/profileCompletion.helper.js");

const recruiter = {
  firstName: "Asha",
  lastName: "Rao",
  companyName: "Acme Inc",
  personalEmail: "asha@acme.com",
  contactNumber: "9876543210",
  whatsappNumber: "9876543210",
  designation: "HR Manager",
  workLocation: "Bengaluru",
};

const company = {
  organizationName: "Acme Inc",
  officialEmail: "hr@acme.com",
  contactNumber: "9876543210",
  industry: "Technology",
  companySize: "51-200",
  headquartersLocation: "Bengaluru",
  fullAddress: "MG Road, Bengaluru",
};

test("recruiter completion reports missing fields", () => {
  const result = calculateRecruiterCompletion({ firstName: "Asha" });
  assert.equal(result.completed, false);
  assert.ok(result.incomplete.includes("Last name"));
  assert.ok(result.percentage < 100);
});

test("company completion accepts alternate field names", () => {
  const result = calculateCompanyCompletion({
    companyName: "Acme Inc",
    officeEmail: "hr@acme.com",
    contactNo: "9876543210",
    industry: "Technology",
    companySize: "51-200",
    location: "Bengaluru",
    fullAddress: "MG Road, Bengaluru",
  });
  assert.equal(result.completed, true);
  assert.equal(result.percentage, 100);
});

test("posting eligibility requires both profiles", () => {
  assert.equal(getPostingEligibility(recruiter, company).canPost, true);

  const result = getPostingEligibility({ ...recruiter, designation: "" }, { ...company, fullAddress: "" });
  assert.equal(result.canPost, false);
  assert.equal(result.reasons.length, 2);
  assert.ok(result.reasons[0].message.includes("Designation"));
  assert.ok(result.reasons[1].message.includes("Full company address"));
});

test("assertCanPostOpportunity blocks incomplete profiles", () => {
  assert.equal(assertCanPostOpportunity(recruiter, company).canPost, true);
  assert.throws(
    () => assertCanPostOpportunity({ ...recruiter, lastName: "" }, company),
    (error) => error.code === "RECRUITER_PROFILE_INCOMPLETE",
  );
});
