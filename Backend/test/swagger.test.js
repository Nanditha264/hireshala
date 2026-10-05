import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";
process.env.SWAGGER_ENABLED = "true";
process.env.API_BASE_URL = "http://localhost:5000";

const { default: swaggerSpec } = await import("../src/config/swagger.config.js");

test("swagger spec includes Cloudinary upload endpoint", () => {
  assert.ok(swaggerSpec.paths["/api/v1/uploads/cloudinary"]);
  assert.ok(swaggerSpec.paths["/api/v1/uploads/cloudinary"].post);
});

test("swagger spec includes candidate signup endpoint", () => {
  assert.ok(swaggerSpec.paths["/api/v1/candidate/signup"]);
  assert.ok(swaggerSpec.paths["/api/v1/candidate/signup"].post);
});

test("swagger spec includes recruiter signup endpoint", () => {
  assert.ok(swaggerSpec.paths["/api/v1/recruiter/signup"]);
  assert.ok(swaggerSpec.paths["/api/v1/recruiter/signup"].post);
});

test("swagger spec includes auth send-otp endpoint", () => {
  assert.ok(swaggerSpec.paths["/api/v1/auth/send-otp"]);
  assert.ok(swaggerSpec.paths["/api/v1/auth/send-otp"].post);
});
test("Cloudinary upload endpoint accepts multipart file field", () => {

  const requestBody = swaggerSpec.paths["/api/v1/uploads/cloudinary"].post.requestBody;
  const schema = requestBody.content["multipart/form-data"].schema;

  assert.deepEqual(schema.required, ["file"]);
  assert.equal(schema.properties.file.type, "string");
  assert.equal(schema.properties.file.format, "binary");
  assert.equal(
    schema.properties.file.description,
    "JPG, PNG, WEBP, PDF, DOC, or DOCX file"
  );
});

test("swagger spec includes public jobs list endpoint", () => {
  assert.ok(swaggerSpec.paths["/api/v1/jobs"]);
  assert.ok(swaggerSpec.paths["/api/v1/jobs"].get);
});

test("swagger spec includes public job details endpoint", () => {
  assert.ok(swaggerSpec.paths["/api/v1/jobs/{id}"]);
  assert.ok(swaggerSpec.paths["/api/v1/jobs/{id}"].get);
});
test("swagger spec includes notification list endpoint", () => {
  assert.ok(swaggerSpec.paths["/api/v1/notifications"]);
  assert.ok(swaggerSpec.paths["/api/v1/notifications"].get);
});

test("swagger spec includes notification unread count endpoint", () => {
  assert.ok(swaggerSpec.paths["/api/v1/notifications/unread-count"]);
  assert.ok(swaggerSpec.paths["/api/v1/notifications/unread-count"].get);
});

test("swagger spec includes notification mark all read endpoint", () => {
  assert.ok(swaggerSpec.paths["/api/v1/notifications/read-all"]);
  assert.ok(swaggerSpec.paths["/api/v1/notifications/read-all"].patch);
});

test("swagger spec includes notification mark read endpoint", () => {
  assert.ok(swaggerSpec.paths["/api/v1/notifications/{id}/read"]);
  assert.ok(swaggerSpec.paths["/api/v1/notifications/{id}/read"].patch);
});
