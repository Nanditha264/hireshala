import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const {
  getDeletedOpportunitiesCount,
  getDeletedThisMonthCount,
} = await import("../src/modules/recruiter/services/deletedOpportunities.service.js");

test("deleted opportunity counts handle missing data", () => {
  assert.equal(getDeletedOpportunitiesCount(null), 0);
  assert.equal(getDeletedThisMonthCount(null), 0);
  assert.equal(getDeletedOpportunitiesCount({ deletedOpportunities: [] }), 0);
});

test("deleted opportunity counts include this month only for quota", () => {
  const now = new Date(2026, 10, 15);
  const recruiter = {
    deletedOpportunities: [
      { deletedAt: new Date(2026, 10, 2) },
      { deletedAt: new Date(2026, 10, 14) },
      { deletedAt: new Date(2026, 9, 28) },
    ],
  };
  assert.equal(getDeletedOpportunitiesCount(recruiter), 3);
  assert.equal(getDeletedThisMonthCount(recruiter, now), 2);
});
