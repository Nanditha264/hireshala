import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const {
  notificationIdParamSchema,
  notificationQuerySchema,
  validateNotificationQuery,
} = await import("../src/modules/notification/validations/notification.validation.js");

test("notification query validation applies defaults", () => {
  const result = notificationQuerySchema.safeParse({});

  assert.equal(result.success, true);
  assert.deepEqual(result.data, {
    page: 1,
    limit: 20,
  });
});

test("notification query validation treats blank optional filters as omitted", () => {
  const result = notificationQuerySchema.safeParse({
    page: "",
    limit: " ",
    isRead: "",
    type: "",
  });

  assert.equal(result.success, true);
  assert.deepEqual(result.data, {
    page: 1,
    limit: 20,
  });
});

test("notification query validation parses read status and type", () => {
  const result = notificationQuerySchema.safeParse({
    page: "2",
    limit: "5",
    isRead: "false",
    type: "INTERVIEW_SCHEDULED",
  });

  assert.equal(result.success, true);
  assert.deepEqual(result.data, {
    page: 2,
    limit: 5,
    isRead: false,
    type: "INTERVIEW_SCHEDULED",
  });
});

test("notification query validation rejects invalid filters", () => {
  const result = notificationQuerySchema.safeParse({
    page: "0",
    limit: "101",
    isRead: "yes",
    type: "UNKNOWN",
  });

  assert.equal(result.success, false);
  assert.deepEqual(
    result.error.issues.map((issue) => issue.path.join(".")),
    ["page", "limit", "isRead", "type"]
  );
});

test("notification id validation accepts only MongoDB object ids", () => {
  assert.equal(notificationIdParamSchema.safeParse({ id: "507f1f77bcf86cd799439011" }).success, true);
  assert.equal(notificationIdParamSchema.safeParse({ id: "not-an-id" }).success, false);
});

test("notification query middleware stores parsed data without replacing Express 5 query", () => {
  const req = {};
  Object.defineProperty(req, "query", {
    get: () => ({
      page: "2",
      limit: "10",
      isRead: "true",
    }),
    enumerable: true,
    configurable: true,
  });

  let nextCalled = false;

  assert.doesNotThrow(() => validateNotificationQuery(req, {}, () => {
    nextCalled = true;
  }));
  assert.equal(nextCalled, true);
  assert.deepEqual(req.validatedQuery, {
    page: 2,
    limit: 10,
    isRead: true,
  });
});
