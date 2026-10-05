import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { publicJobQuerySchema, validatePublicJobQuery } = await import("../src/modules/job/validations/job.validation.js");

test("public job query validation applies defaults", () => {
  const result = publicJobQuerySchema.safeParse({});

  assert.equal(result.success, true);
  assert.deepEqual(result.data, {
    page: 1,
    limit: 10,
  });
});

test("public job query validation treats blank optional query values as omitted", () => {
  const result = publicJobQuerySchema.safeParse({
    page: "",
    limit: " ",
    search: "   ",
    department: "",
    category: " ",
    workMode: "",
  });

  assert.equal(result.success, true);
  assert.deepEqual(result.data, {
    page: 1,
    limit: 10,
  });
});

test("public job query validation accepts department and category filters", () => {
  const result = publicJobQuerySchema.safeParse({
    department: " Engineering ",
    category: " Software Development ",
  });

  assert.equal(result.success, true);
  assert.deepEqual(result.data, {
    page: 1,
    limit: 10,
    department: "Engineering",
    category: "Software Development",
  });
});

test("public job query validation normalizes work mode casing", () => {
  const result = publicJobQuerySchema.safeParse({
    workMode: " remote ",
  });

  assert.equal(result.success, true);
  assert.equal(result.data.workMode, "REMOTE");
});

test("public job query validation rejects invalid pagination and work mode", () => {
  const result = publicJobQuerySchema.safeParse({
    page: "0",
    limit: "51",
    workMode: "onsite",
  });

  assert.equal(result.success, false);
  assert.deepEqual(
    result.error.issues.map((issue) => issue.path.join(".")),
    ["page", "limit", "workMode"]
  );
});

test("public job query middleware stores parsed data without replacing Express 5 query", () => {
  const req = {};
  Object.defineProperty(req, "query", {
    get: () => ({
      page: "",
      limit: "",
      workMode: "remote",
    }),
    enumerable: true,
    configurable: true,
  });

  let nextCalled = false;

  assert.doesNotThrow(() => validatePublicJobQuery(req, {}, () => {
    nextCalled = true;
  }));
  assert.equal(nextCalled, true);
  assert.deepEqual(req.query, {
    page: "",
    limit: "",
    workMode: "remote",
  });
  assert.deepEqual(req.validatedQuery, {
    page: 1,
    limit: 10,
    workMode: "REMOTE",
  });
});
