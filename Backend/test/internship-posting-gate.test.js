import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { createInternshipService } = await import(
  "../src/modules/internship/services/internship.service.js"
);
const { default: Recruiter } = await import(
  "../src/modules/recruiter/models/recruiter.model.js"
);

test("internship posting is blocked while profiles are incomplete", async () => {
  const originalFindOne = Recruiter.findOne;
  Recruiter.findOne = () => ({
    select: async () => ({ _id: "recruiter-id", firstName: "Asha" }),
  });

  try {
    await assert.rejects(
      createInternshipService(
        { title: "Intern" },
        { id: "user-id", role: "recruiter", email: "asha@acme.com" },
        { _id: "company-id", organizationName: "Acme Inc" },
      ),
      (error) =>
        error.statusCode === 400 &&
        (error.code === "RECRUITER_PROFILE_INCOMPLETE" ||
          error.code === "COMPANY_PROFILE_INCOMPLETE"),
    );
  } finally {
    Recruiter.findOne = originalFindOne;
  }
});
