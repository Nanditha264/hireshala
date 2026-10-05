import test from "node:test";
import assert from "node:assert/strict";
import express from "express";
import request from "supertest";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { ACCESS_MODULES, DEFAULT_ADMIN_ROLES } = await import("../src/modules/admin/access-management/services/access-management.service.js");
const {
  assertSubAdminAccessState,
  assertSubAdminPermission,
} = await import("../src/modules/admin/access-management/services/access-management.service.js");
const { requireAccessPermission } = await import("../src/middlewares/sub-admin-access.middleware.js");
const {
  createSubAdminSchema,
  updateSubAdminSchema,
} = await import("../src/modules/admin/access-management/validations/access-management.validation.js");
const { default: accessManagementRouter } = await import("../src/modules/admin/access-management/index.js");
const { default: adminRouter } = await import("../src/modules/admin/index.js");

test("access-management exposes the 16 UI permission modules", () => {
  assert.deepEqual(DEFAULT_ADMIN_ROLES, [
    "Operations Admin", "Recruiter Admin", "Candidate Support Admin",
    "Finance Admin", "Program Admin", "Compliance Admin", "Technical Admin",
  ]);
  assert.equal(ACCESS_MODULES.length, 16);
  assert.deepEqual(ACCESS_MODULES.map(({ label }) => label), [
    "Dashboard", "Industry Partners", "Content Management", "Career Guidance",
    "Recruiter Account Status", "Internship Posted List", "Job Posted List",
    "Premium Internship Program", "Enroll Internship Program",
    "Corporate Launchpad Program", "Enroll Launchpad Program",
    "Account Status (Student)", "Payment Management",
    "Recruiter Account Management", "Roles and Permission", "Settings",
  ]);
  assert.ok(ACCESS_MODULES.every(({ actions }) =>
    JSON.stringify(actions) === JSON.stringify(["view", "create", "edit", "delete"])
  ));
});

test("sub-admin create payload validates roles and module permissions", () => {
  const parsed = createSubAdminSchema.safeParse({
    fullName: "Asha Sharma",
    email: "asha@example.com",
    password: "secure-password",
    confirmPassword: "secure-password",
    roleId: "507f1f77bcf86cd799439011",
    permissions: [{ module: "dashboard", actions: ["view", "edit"] }],
  });
  assert.ok(parsed.success);

  const mismatchedPasswords = createSubAdminSchema.safeParse({ ...parsed.data, confirmPassword: "other-password" });
  assert.equal(mismatchedPasswords.success, false);
});

test("sub-admin update payload accepts a status-only hold or activate request", () => {
  const parsed = updateSubAdminSchema.safeParse({ isActive: false });
  assert.ok(parsed.success);
  assert.equal(parsed.data.isActive, false);
});

test("sub-admin authorization rejects inactive and expired accounts", () => {
  assert.throws(
    () => assertSubAdminAccessState({ isActive: false, permissions: [] }),
    { statusCode: 403, message: "Sub-admin account is disabled" },
  );
  assert.throws(
    () => assertSubAdminAccessState({ isActive: true, expiryDate: new Date("2020-01-01"), permissions: [] }),
    { statusCode: 403, message: "Sub-admin account has expired" },
  );
});

test("sub-admin authorization allows granted permissions and rejects missing or invalid ones", () => {
  const profile = {
    isActive: true,
    expiryDate: new Date("2099-01-01"),
    permissions: [{ module: "dashboard", actions: ["view"] }],
  };
  assert.equal(assertSubAdminPermission(profile, "dashboard", "view"), profile);
  assert.throws(
    () => assertSubAdminPermission(profile, "dashboard", "delete"),
    { statusCode: 403, message: "You do not have permission to perform this action" },
  );
  assert.throws(
    () => assertSubAdminPermission(profile, "unknown-module", "view"),
    { statusCode: 400, message: "Unsupported permission module: unknown-module" },
  );
  assert.throws(
    () => assertSubAdminPermission(profile, "dashboard", "approve"),
    { statusCode: 400, message: "Unsupported permission action: approve" },
  );
});

test("sub-admin update payload requires a matching confirmation when changing password", () => {
  const parsed = updateSubAdminSchema.safeParse({
    password: "new-secure-password",
    confirmPassword: "different-password",
  });
  assert.equal(parsed.success, false);
});

test("permission middleware returns 403 when a sub-admin permission is absent", async () => {
  const app = express();
  app.use((req, _res, next) => {
    req.user = { role: "subadmin" };
    req.subAdminProfile = {
      isActive: true,
      expiryDate: new Date("2099-01-01"),
      permissions: [{ module: "dashboard", actions: ["view"] }],
    };
    next();
  });
  app.get("/dashboard", requireAccessPermission("dashboard", "view"), (_req, res) => res.sendStatus(204));
  app.delete("/dashboard", requireAccessPermission("dashboard", "delete"), (_req, res) => res.sendStatus(204));
  app.use((error, _req, res, _next) => res.status(error.statusCode || 500).json({ message: error.message }));

  await request(app).get("/dashboard").expect(204);
  await request(app).delete("/dashboard").expect(403, { message: "You do not have permission to perform this action" });
});

test("access-management router contains the add, list, view, update, status and delete flow", async () => {
  const routeSignatures = accessManagementRouter.stack
    .filter((layer) => layer.route)
    .map((layer) => `${Object.keys(layer.route.methods).sort().join(",")} ${layer.route.path}`);

  assert.deepEqual(routeSignatures, [
    "get /modules",
    "get /stats",
    "get,post /roles",
    "delete,patch /roles/:roleId",
    "get,post /sub-admins",
    "delete,get,patch /sub-admins/:subAdminId",
    "patch /sub-admins/:subAdminId/status",
  ]);
  const app = express();
  app.use("/admin", adminRouter);
  app.use((error, _req, res, _next) => res.status(error.statusCode || 500).json({ message: error.message }));
  await request(app).get("/admin/access-management/modules").expect(401);
});
