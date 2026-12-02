import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

import careerGuidanceService from "../src/modules/career-guidance/services/career-guidance.service.js";
import { buildEnrollmentRow } from "../src/modules/admin/career-guidance-management/utils/career-support-enrollments.utils.js";
import CareerGuidance from "../src/modules/career-guidance/models/career-guidance.model.js";
import Candidate from "../src/modules/candidate/models/candidate.model.js";

const DAY = 86400000;
const oid = () => new mongoose.Types.ObjectId();
const daysAgo = (n) => new Date(Date.now() - n * DAY);

const candidate = { _id: oid(), userId: oid(), firstName: "Asha", lastName: "Rao" };

const bookingFor = (planId, planDuration, paidDaysAgo) => ({
  _id: oid(),
  candidateId: candidate._id,
  fullName: "Asha Rao",
  emailAddress: "asha@example.com",
  mobileNumber: "9876543210",
  planId,
  planName: `${planDuration} plan`,
  planDuration,
  planPrice: 199,
  totalSessions: 5,
  paymentStatus: "SUCCESS",
  paymentDate: daysAgo(paidDaysAgo),
  tickets: [],
});

const withStudentBooking = async (booking, run) => {
  const originals = { candidateFindOne: Candidate.findOne, guidanceFindOne: CareerGuidance.findOne };
  Candidate.findOne = async () => candidate;
  CareerGuidance.findOne = async () => booking;
  try {
    return await run();
  } finally {
    Candidate.findOne = originals.candidateFindOne;
    CareerGuidance.findOne = originals.guidanceFindOne;
  }
};

// [plan id, plan duration text, days since the student paid, should it still be active?]
const CASES = [
  ["oneMonth", "1 Month", 5, true],
  ["oneMonth", "1 Month", 29, true],
  ["oneMonth", "1 Month", 32, false],
  ["threeMonths", "3 Months", 80, true],
  ["threeMonths", "3 Months", 100, false],
  ["sixMonths", "6 Months", 170, true],
  ["sixMonths", "6 Months", 190, false],
  ["oneYear", "12 Months", 300, true],
  ["oneYear", "12 Months", 400, false],
];

for (const [planId, planDuration, paidDaysAgo, shouldBeActive] of CASES) {
  test(`${planDuration} plan paid ${paidDaysAgo} days ago is ${shouldBeActive ? "Active" : "Expired"} for the student and for the admin`, async () => {
    const booking = bookingFor(planId, planDuration, paidDaysAgo);

    const dashboard = await withStudentBooking(booking, () =>
      careerGuidanceService.getCandidateDashboardData(String(candidate.userId))
    );
    const adminRow = buildEnrollmentRow({ booking, candidate });

    // The student's page and the admin's page tell the same story.
    assert.equal(dashboard.plan.isActive, shouldBeActive, "student side");
    assert.equal(adminRow.status, shouldBeActive ? "Active" : "Expired", "admin side");
    assert.equal(dashboard.plan.expiryDate, adminRow.expiryDate, "same expiry date");
    assert.equal(dashboard.plan.enrollmentDate, adminRow.enrollmentDate, "same enrollment date");
  });
}

test("the student's page and the admin's page agree for a mix of plans at once", async () => {
  for (const [planId, planDuration, paidDaysAgo] of CASES) {
    const booking = bookingFor(planId, planDuration, paidDaysAgo);
    const dashboard = await withStudentBooking(booking, () =>
      careerGuidanceService.getCandidateDashboardData(String(candidate.userId))
    );

    assert.equal(dashboard.plan.isActive, buildEnrollmentRow({ booking, candidate }).status === "Active");
  }
});

test("once a plan has expired the student cannot raise a ticket, with a clear reason", async () => {
  const expired = bookingFor("oneMonth", "1 Month", 45);

  await assert.rejects(
    withStudentBooking(expired, () =>
      careerGuidanceService.createTicket(String(candidate.userId), {
        topic: "Resume help",
        availability: "10 AM–12 PM",
        summary: "Please review it.",
      })
    ),
    (error) => error.statusCode === 403 && /expired/i.test(error.message)
  );
});

test("a student whose plan is unpaid has no dashboard at all, so nothing can look active", async () => {
  const unpaid = { ...bookingFor("oneYear", "12 Months", 1), paymentStatus: "PENDING" };

  const dashboard = await withStudentBooking(unpaid, () =>
    careerGuidanceService.getCandidateDashboardData(String(candidate.userId))
  );

  assert.equal(dashboard, null);
});
