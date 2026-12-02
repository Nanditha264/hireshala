import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

import {
  MAX_PLAN_SESSIONS,
  buildCareerGuidancePlans,
  getPlanSessionLimit,
  normalizePlanSessions,
} from "../src/modules/career-guidance/career-guidance-plans.util.js";
import { validateUpdatePricing } from "../src/modules/admin/content-management/validations/content-management.validation.js";
import {
  buildSessionCounts,
  buildTicketRow,
} from "../src/modules/admin/career-guidance-management/utils/career-support-tickets.utils.js";

const pricing = (plans) => ({ isActive: true, plans });

const plan = (over = {}) => ({ price: 199, isAvailable: true, label: "1 month plan", ...over });

const planById = (plans, id) => plans.find((p) => p.planId === id);

test("a plan gives the number of sessions the admin set for it", () => {
  const plans = buildCareerGuidancePlans(
    pricing({
      oneMonth: plan({ sessions: 3 }),
      threeMonths: plan({ price: 499, sessions: 8 }),
      sixMonths: plan({ price: 599, sessions: 12 }),
      oneYear: plan({ price: 999, sessions: 40 }),
    })
  );

  assert.deepEqual(plans.map((p) => p.totalSessions), [3, 8, 12, 40]);
});

test("a plan the admin gave no sessions to keeps the usual number for that plan", () => {
  const plans = buildCareerGuidancePlans(
    pricing({
      oneMonth: plan(),
      threeMonths: plan({ price: 499 }),
      sixMonths: plan({ price: 599 }),
      oneYear: plan({ price: 999 }),
    })
  );

  assert.deepEqual(plans.map((p) => p.totalSessions), [2, 5, 10, 20]);
});

test("a session count that is not a whole number from 1 to 100 is ignored, never used", () => {
  for (const bad of [0, -1, 1.5, 101, "abc", "", null, NaN, {}]) {
    const plans = buildCareerGuidancePlans(pricing({ oneMonth: plan({ sessions: bad }) }));
    assert.equal(planById(plans, "oneMonth").totalSessions, 2, `sessions: ${String(bad)}`);
  }
});

test("a count typed as text is understood", () => {
  const plans = buildCareerGuidancePlans(pricing({ oneMonth: plan({ sessions: "6" }) }));

  assert.equal(planById(plans, "oneMonth").totalSessions, 6);
});

test("the limits are 1 to 100", () => {
  assert.equal(MAX_PLAN_SESSIONS, 100);
  assert.equal(normalizePlanSessions(1), 1);
  assert.equal(normalizePlanSessions(100), 100);
  assert.equal(normalizePlanSessions(0), null);
  assert.equal(normalizePlanSessions(101), null);
});

test("a student who buys the plan is given the admin's number, which stays with their booking", () => {
  // createPaymentOrder copies the chosen plan's totalSessions onto the booking, and the
  // student's dashboard and ticket limit then read that number.
  const chosen = planById(buildCareerGuidancePlans(pricing({ oneMonth: plan({ sessions: 4 }) })), "oneMonth");
  const booking = { planId: "oneMonth", planDuration: "1 Month", totalSessions: chosen.totalSessions, tickets: [] };

  assert.equal(getPlanSessionLimit(1, booking.totalSessions), 4);

  // The admin later changes the plan to 9 sessions: the student who already bought keeps 4.
  const changed = planById(buildCareerGuidancePlans(pricing({ oneMonth: plan({ sessions: 9 }) })), "oneMonth");
  assert.equal(changed.totalSessions, 9);
  assert.equal(getPlanSessionLimit(1, booking.totalSessions), 4);
});

test("an older booking with no saved number still gets the usual allocation", () => {
  assert.equal(getPlanSessionLimit(1, undefined), 2);
  assert.equal(getPlanSessionLimit(3, null), 5);
  assert.equal(getPlanSessionLimit(6, 0), 10);
  assert.equal(getPlanSessionLimit(12, undefined), 20);
});

test("the admin screen shows how many sessions a student has and how many are used", () => {
  const booking = {
    planId: "oneMonth",
    planDuration: "1 Month",
    totalSessions: 4,
    tickets: [{ status: "Completed" }, { status: "Completed" }, { status: "In Progress" }],
  };

  assert.deepEqual(buildSessionCounts(booking), { sessionsTotal: 4, sessionsUsed: 2 });
});

test("closing a ticket is what uses a session: pending tickets do not count", () => {
  const open = { planId: "oneMonth", totalSessions: 2, tickets: [{ status: "In Progress" }] };
  const closed = { planId: "oneMonth", totalSessions: 2, tickets: [{ status: "Completed" }] };

  assert.equal(buildSessionCounts(open).sessionsUsed, 0);
  assert.equal(buildSessionCounts(closed).sessionsUsed, 1);
});

test("a ticket row carries its student's session counts", () => {
  const ticket = { _id: "665f1c2e8a1b2c3d4e5f6a7b", ticketId: "HS-2026-0001", status: "Completed" };
  const row = buildTicketRow({
    booking: { planId: "threeMonths", totalSessions: 7, tickets: [ticket, { status: "Completed" }] },
    ticket,
    candidate: undefined,
  });

  assert.equal(row.sessionsTotal, 7);
  assert.equal(row.sessionsUsed, 2);
});

const validate = (body) =>
  new Promise((resolve) => {
    validateUpdatePricing({ body }, {}, (error) => resolve(error));
  });

test("the admin can save whole-number sessions on every plan", async () => {
  const error = await validate({
    plans: {
      oneMonth: plan({ sessions: 3 }),
      threeMonths: plan({ price: 499, sessions: 100 }),
      sixMonths: plan({ price: 599 }),
    },
  });

  assert.equal(error, undefined);
});

test("saving a plan with a bad session count is refused, and says which plan", async () => {
  for (const sessions of [0, -2, 2.5, 101, "ten", ""]) {
    const error = await validate({ plans: { threeMonths: plan({ label: "3 months plan", sessions }) } });

    assert.ok(error, `should refuse sessions: ${JSON.stringify(sessions)}`);
    assert.equal(error.statusCode, 400);
  }

  const error = await validate({ plans: { oneMonth: plan({ label: "1 month plan", sessions: 0 }) } });
  assert.match(JSON.stringify(error), /1 month plan/);
});

test("pricing saves that do not touch plans are unaffected", async () => {
  assert.equal(await validate({ price: 211 }), undefined);
  assert.equal(await validate({ isActive: false }), undefined);
});
