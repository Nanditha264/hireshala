import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const {
  validateCreateManagedHiring,
  validateManagedHiringQuery,
  validateManagedHiringParams,
  validateManagedHiringStatus,
} = await import("../src/modules/managedHiring/validations/managed-hiring.validation.js");

const validPayload = {
  companyName: "Tech Solutions Pvt Ltd",
  contactPersonName: "Rahul Sharma",
  designation: "HR Manager",
  workEmail: "RAHUL@techsolutions.com",
  phoneNumber: "9876543210",
  companyWebsite: "https://www.techsolutions.com",
  companyAddress: "Sector 62, Noida, Uttar Pradesh",
  country: "India",
  jobRole: "MERN Stack Developer",
  hiringType: ["FULL_TIME", "INTERNSHIP"],
  candidateType: ["EXPERIENCED", "BOTH"],
  numberOfOpenings: "5",
  jobLocation: ["HYBRID", "REMOTE"],
  experienceRequired: "1-2_YEARS",
  salaryRange: "6-10 LPA",
  expectedHiringTimeline: "WITHIN_30_DAYS",
  hiringRequirement: "We are looking for MERN Stack Developers with strong React and Node.js experience.",
};

const run = (mw, req) => new Promise((resolve) => {
  mw(req, {}, (err) => resolve(err));
});

test("create managed hiring validation accepts payload and normalizes fields", async () => {
  const req = { body: validPayload };
  const err = await run(validateCreateManagedHiring, req);
  assert.equal(err, undefined);
  assert.equal(req.validatedBody.status, "NEW");
  assert.equal(req.validatedBody.workEmail, "rahul@techsolutions.com");
  assert.equal(req.validatedBody.numberOfOpenings, 5);
  assert.equal(req.validatedBody.designation, "HR Manager");
  assert.equal("personDesignation" in req.validatedBody, false);
});

test("create managed hiring validation accepts personDesignation alias", async () => {
  const { designation, ...rest } = validPayload;
  const req = { body: { ...rest, personDesignation: "Talent Lead" } };
  const err = await run(validateCreateManagedHiring, req);
  assert.equal(err, undefined);
  assert.equal(req.validatedBody.designation, "Talent Lead");
  assert.equal("personDesignation" in req.validatedBody, false);
});

test("create managed hiring validation rejects unknown fields (strict)", async () => {
  const req = { body: { ...validPayload, unknownField: "x" } };
  const err = await run(validateCreateManagedHiring, req);
  assert.ok(err);
  assert.equal(err.statusCode, 400);
  assert.equal(err.message, "Validation failed");
});

test("create managed hiring validation rejects missing required fields", async () => {
  const req = { body: { companyName: "A" } };
  const err = await run(validateCreateManagedHiring, req);
  assert.ok(err);
  assert.equal(err.statusCode, 400);
});

test("managed hiring query validation applies defaults and normalizes status", async () => {
  const req = { query: { status: "in_progress", page: "2", limit: "5", search: " tech " } };
  const err = await run(validateManagedHiringQuery, req);
  assert.equal(err, undefined);
  assert.deepEqual(req.validatedQuery, { page: 2, limit: 5, search: "tech", status: "IN_PROGRESS" });
});

test("managed hiring query validation rejects invalid status and limit", async () => {
  const req = { query: { status: "INVALID", limit: "101" } };
  const err = await run(validateManagedHiringQuery, req);
  assert.ok(err);
  assert.equal(err.statusCode, 400);
});

test("managed hiring params validation rejects invalid ObjectId", async () => {
  const req = { params: { id: "123" } };
  const err = await run(validateManagedHiringParams, req);
  assert.ok(err);
  assert.equal(err.statusCode, 400);
});

test("managed hiring params validation accepts valid ObjectId", async () => {
  const req = { params: { id: "507f1f77bcf86cd799439011" } };
  const err = await run(validateManagedHiringParams, req);
  assert.equal(err, undefined);
  assert.equal(req.validatedParams.id, "507f1f77bcf86cd799439011");
});

test("managed hiring status validation accepts and normalizes status", async () => {
  const req = { body: { status: "completed" } };
  const err = await run(validateManagedHiringStatus, req);
  assert.equal(err, undefined);
  assert.equal(req.validatedBody.status, "COMPLETED");
});

test("managed hiring status validation rejects invalid status", async () => {
  const req = { body: { status: "DONE" } };
  const err = await run(validateManagedHiringStatus, req);
  assert.ok(err);
  assert.equal(err.statusCode, 400);
});
