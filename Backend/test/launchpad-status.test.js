import test from "node:test";
import assert from "node:assert/strict";
import { buildLaunchpadStatus as build } from "../src/modules/premium/utils/launchpadStatus.util.js";




const paid = { paymentDate: "2026-12-01T10:00:00.000Z", selectedProfile: "Data Science", selectedCandidateType: "Student" };
const stateOf = (result, key) => result.history.find((step) => step.key === key).state;

test("someone who has not registered has nothing to show", async () => {
  const result = build({ payment: null, application: null, enrollment: null });

  assert.equal(result.registered, false);
  assert.equal(result.selectedProfile, null);
  assert.equal(stateOf(result, "registered"), "current");

});

test("right after paying, the review is the next step and the choice is remembered", async () => {
  const result = build({
    payment: paid,
    application: { applicationStatus: "SUBMITTED", careerPreferences: null },
    enrollment: { status: "PENDING", enrollmentId: "LPE-2026-0001", createdAt: "2026-12-01T10:00:05.000Z" },
  });

  assert.equal(result.registered, true);
  assert.equal(result.enrollmentId, "LPE-2026-0001");
  assert.equal(result.selectedProfile, "Data Science");
  assert.equal(result.selectedCandidateType, "Student");
  assert.deepEqual(result.status, { code: "PENDING", label: "Not Approved" });
  assert.equal(stateOf(result, "registered"), "done");
  assert.equal(stateOf(result, "review"), "current");
  assert.equal(stateOf(result, "decision"), "upcoming");
  assert.equal(result.history.find((s) => s.key === "registered").date.toISOString(), "2026-12-01T10:00:00.000Z");
});

test("there is no application form step, whatever the application holds", async () => {
  const result = build({
    payment: paid,
    application: { careerPreferences: null, reviewStatus: "UNDER_REVIEW", selectedProfile: "Cloud & DevOps" },
    enrollment: { status: "PENDING" },
  });

  assert.equal(result.history.some((step) => step.key === "application"), false);
  assert.equal("applicationFormFilled" in result, false);
  assert.deepEqual(result.history.map((step) => step.key), ["registered", "review", "decision", "completed"]);
  assert.equal(result.selectedProfile, "Cloud & DevOps", "the application's choice wins over the payment's");
  assert.equal(stateOf(result, "review"), "current");
});

test("an approved candidate is shown as approved, with the start date", async () => {
  const result = build({
    payment: paid,
    application: { reviewStatus: "ACCEPTED", updatedAt: "2026-12-03T09:00:00.000Z" },
    enrollment: { status: "ONGOING", startDate: "2026-12-03T09:00:00.000Z" },
  });

  assert.deepEqual(result.status, { code: "ONGOING", label: "Approved/Payment Due" });
  assert.equal(stateOf(result, "decision"), "done");
  assert.equal(result.history.find((s) => s.key === "decision").date.toISOString(), "2026-12-03T09:00:00.000Z");
  assert.equal(stateOf(result, "completed"), "current");
});

test("a finished program is shown as completed with its date", async () => {
  const result = build({
    payment: paid,
    application: { careerPreferences: {}, reviewStatus: "ACCEPTED" },
    enrollment: { status: "COMPLETED", startDate: "2026-12-03T09:00:00.000Z", completedAt: "2027-02-01T09:00:00.000Z" },
  });

  assert.deepEqual(result.status, { code: "COMPLETED", label: "Payment Completed" });
  assert.equal(stateOf(result, "completed"), "done");
  assert.equal(result.history.find((s) => s.key === "completed").date.toISOString(), "2027-02-01T09:00:00.000Z");
});

test("a rejected application ends in a rejected step, with no later steps", async () => {
  const result = build({
    payment: paid,
    application: { careerPreferences: {}, reviewStatus: "REJECTED", updatedAt: "2026-12-04T09:00:00.000Z" },
    enrollment: { status: "PENDING" },
  });

  assert.deepEqual(result.status, { code: "REJECTED", label: "Rejected" });
  assert.equal(stateOf(result, "decision"), "rejected");
  assert.equal(result.history.some((step) => step.key === "completed"), false);
});

test("a step with no record behind it never gets a date", async () => {
  const result = build({
    payment: paid,
    application: { careerPreferences: null },
    enrollment: { status: "PENDING" },
  });

  for (const key of ["review", "decision", "completed"]) {
    assert.equal(result.history.find((step) => step.key === key).date, null, key);
  }
});
