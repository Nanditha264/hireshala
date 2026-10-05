import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

// Import schemas and validations
const {
  validateInternshipQuery,
  validateInternshipParams,
  validateInternshipBody,
} = await import("../src/modules/admin/internship-management/validations/internship-management.validation.js");

test("internship query validation applies default page and limit", () => {
  const req = { query: {} };
  let nextCalled = false;
  validateInternshipQuery(req, {}, () => {
    nextCalled = true;
  });
  assert.ok(nextCalled);
  assert.equal(req.validatedQuery.page, 1);
  assert.equal(req.validatedQuery.limit, 10);
});

test("internship query validation accepts valid status and work mode", () => {
  const req = {
    query: {
      status: "published",
      workMode: "remote",
      search: "developer",
    },
  };
  let nextCalled = false;
  validateInternshipQuery(req, {}, () => {
    nextCalled = true;
  });
  assert.ok(nextCalled);
  assert.equal(req.validatedQuery.status, "PUBLISHED");
  assert.equal(req.validatedQuery.workMode, "REMOTE");
  assert.equal(req.validatedQuery.search, "developer");
});

test("internship query validation rejects invalid status or work mode", () => {
  const req = {
    query: {
      status: "INVALID_STATUS",
    },
  };
  let nextError = null;
  validateInternshipQuery(req, {}, (err) => {
    nextError = err;
  });
  assert.ok(nextError);
  assert.equal(nextError.statusCode, 400);
});

test("internship parameter validation accepts valid ObjectId", () => {
  const req = {
    params: {
      internshipId: "6a5e033b0b13db80e4a9c27f",
    },
  };
  let nextCalled = false;
  validateInternshipParams(req, {}, () => {
    nextCalled = true;
  });
  assert.ok(nextCalled);
  assert.equal(req.validatedParams.internshipId, "6a5e033b0b13db80e4a9c27f");
});

test("internship parameter validation rejects invalid ObjectId", () => {
  const req = {
    params: {
      internshipId: "invalid-id",
    },
  };
  let nextError = null;
  validateInternshipParams(req, {}, (err) => {
    nextError = err;
  });
  assert.ok(nextError);
  assert.equal(nextError.statusCode, 400);
});

test("internship body validation defaults status to ON_HOLD if empty or missing", () => {
  const req = {
    body: {},
  };
  let nextCalled = false;
  validateInternshipBody(req, {}, () => {
    nextCalled = true;
  });
  assert.ok(nextCalled);
  assert.equal(req.validatedBody.status, "ON_HOLD");
});

test("internship body validation accepts valid statuses", () => {
  const statuses = ["PUBLISHED", "REJECTED", "CLOSED", "ON_HOLD"];
  for (const status of statuses) {
    const req = {
      body: { status },
    };
    let nextCalled = false;
    validateInternshipBody(req, {}, () => {
      nextCalled = true;
    });
    assert.ok(nextCalled);
    assert.equal(req.validatedBody.status, status);
  }
});

test("internship body validation rejects other statuses", () => {
  const req = {
    body: { status: "DRAFT" },
  };
  let nextError = null;
  validateInternshipBody(req, {}, (err) => {
    nextError = err;
  });
  assert.ok(nextError);
  assert.equal(nextError.statusCode, 400);
});
