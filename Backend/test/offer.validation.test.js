import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const {
  offerQuerySchema,
  sendOfferBodySchema,
} = await import("../src/modules/offer/validations/offer.validation.js");
const {
  formatCurrency,
  formatDate,
} = await import("../src/modules/offer/services/offer.helpers.js");

test("offer query validation defaults pagination dynamically", () => {
  const result = offerQuerySchema.safeParse({});

  assert.equal(result.success, true);
  assert.deepEqual(result.data, {
    page: 1,
    limit: 10,
    sortBy: "createdAt",
    sortOrder: "desc",
  });
});

test("send offer validation requires jobId for job offers", () => {
  const result = sendOfferBodySchema.safeParse({
    offerType: "JOB",
    targetDoj: "2026-07-01",
  });

  assert.equal(result.success, false);
  assert.equal(result.error.issues[0].path.join("."), "jobId");
});

test("send offer validation requires internshipId for internship offers", () => {
  const result = sendOfferBodySchema.safeParse({
    offerType: "INTERNSHIP",
    targetDoj: "2026-07-01",
  });

  assert.equal(result.success, false);
  assert.equal(result.error.issues[0].path.join("."), "internshipId");
});

test("offer query validation accepts on-hold status", () => {
  const result = offerQuerySchema.safeParse({ status: "on hold" });

  assert.equal(result.success, true);
  assert.equal(result.data.status, "ON_HOLD");
});
test("offer helpers keep invalid compensation and date display safe", () => {
  const invalidLpa = formatCurrency("abc", "LPA");
  const invalidMonthly = formatCurrency(undefined, "MONTHLY");

  assert.equal(invalidLpa.includes("NaN"), false);
  assert.equal(invalidLpa.endsWith("0 LPA"), true);
  assert.equal(invalidMonthly.includes("NaN"), false);
  assert.equal(invalidMonthly.endsWith("0 per month"), true);
  assert.equal(formatDate("2026-07-01"), "2026-07-01");
  assert.equal(formatDate("not-a-date"), "");
});
