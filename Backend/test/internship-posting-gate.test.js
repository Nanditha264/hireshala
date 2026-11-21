import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { createInternshipService, RECRUITER_POSTING_SELECT } = await import(
  "../src/modules/internship/services/internship.service.js"
);
const { RECRUITER_COMPLETION_FIELDS } = await import(
  "../src/modules/recruiter/helper/profileCompletion.helper.js"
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

// Behaves like Mongoose: select() returns only the requested fields.
const projectedRecruiter = (fullRecruiter) => ({
  select: async (fields) => {
    const wanted = new Set(String(fields).split(/\s+/).filter(Boolean));
    return Object.fromEntries(
      Object.entries(fullRecruiter).filter(([key]) => wanted.has(key)),
    );
  },
});

const completeRecruiter = {
  _id: "recruiter-id",
  firstName: "Asha",
  lastName: "Rao",
  companyName: "Acme Inc",
  personalEmail: "asha@acme.com",
  contactNumber: "9876543210",
  whatsappNumber: "9876543210",
  designation: "HR Manager",
  workLocation: "Bengaluru",
};

test("posting query loads every field the completeness gate checks", () => {
  const selected = new Set(RECRUITER_POSTING_SELECT.split(" "));
  for (const { keys } of RECRUITER_COMPLETION_FIELDS) {
    for (const key of keys) {
      assert.ok(selected.has(key), `missing "${key}" in the recruiter query`);
    }
  }
});

test("a complete recruiter profile is not reported as incomplete", async () => {
  const originalFindOne = Recruiter.findOne;
  Recruiter.findOne = () => projectedRecruiter(completeRecruiter);

  try {
    await assert.rejects(
      createInternshipService(
        { title: "Intern" },
        { id: "user-id", role: "recruiter", email: "asha@acme.com" },
        { _id: "company-id", organizationName: "Acme Inc" },
      ),
      (error) =>
        error.statusCode === 400 &&
        error.code === "COMPANY_PROFILE_INCOMPLETE" &&
        !error.message.includes("Complete your profile before posting") &&
        !error.message.includes("First name"),
    );
  } finally {
    Recruiter.findOne = originalFindOne;
  }
});
