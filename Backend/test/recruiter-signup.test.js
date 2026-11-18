import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { isRegistrationVerified } = await import(
  "../src/modules/recruiter/services/signup.service.js"
);

test("registration OTP counts as verified only after OTP check", () => {
  assert.equal(isRegistrationVerified(null), false);
  assert.equal(isRegistrationVerified({ isVerified: false }), false);
  assert.equal(isRegistrationVerified({ isVerified: true }), true);
});
