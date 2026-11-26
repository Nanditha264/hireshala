import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  addCalendarMonths,
  buildCareerGuidancePlans,
  getPlanDurationMonths,
  getPlanSessionLimit,
} from "../src/modules/career-guidance/career-guidance-plans.util.js";

describe("Career Guidance plan mapping", () => {
  const pricing = {
    isActive: true,
    plans: {
      oneMonth: {
        price: 250,
        label: "Monthly Support",
        description: "Monthly guidance.",
        features: ["Resume review"],
        isAvailable: true,
      },
      threeMonths: {
        price: 500,
        label: "Quarterly Support",
        isAvailable: false,
      },
      sixMonths: { price: 800, isAvailable: true },
      oneYear: { price: 0, isAvailable: true },
    },
  };

  it("maps enabled plans with stable IDs and configured pricing", () => {
    assert.deepEqual(buildCareerGuidancePlans(pricing), [
      {
        id: "oneMonth",
        planId: "oneMonth",
        name: "Monthly Support",
        planName: "Monthly Support",
        price: 250,
        duration: "1 Month",
        durationMonths: 1,
        totalSessions: 2,
        description: "Monthly guidance.",
        features: ["Resume review"],
        isAvailable: true,
      },
      {
        id: "sixMonths",
        planId: "sixMonths",
        name: "6 Months Career Support",
        planName: "6 Months Career Support",
        price: 800,
        duration: "6 Months",
        durationMonths: 6,
        totalSessions: 10,
        description: "",
        features: [],
        isAvailable: true,
      },
    ]);
  });

  it("returns no purchasable plans when the program is disabled", () => {
    assert.deepEqual(
      buildCareerGuidancePlans({ ...pricing, isActive: false }),
      [],
    );
    assert.deepEqual(buildCareerGuidancePlans(null), []);
    assert.deepEqual(buildCareerGuidancePlans({ isActive: true, plans: null }), []);
    assert.deepEqual(buildCareerGuidancePlans({ isActive: true, plans: [] }), []);
  });

  it("omits unavailable or invalid plans and applies display defaults", () => {
    const result = buildCareerGuidancePlans({
      isActive: true,
      plans: {
        oneMonth: { price: 99, label: "  ", features: "not-an-array" },
        threeMonths: { price: "invalid" },
        sixMonths: { price: 0 },
        oneYear: { price: 100, isAvailable: false },
      },
    });

    assert.deepEqual(result, [
      {
        id: "oneMonth",
        planId: "oneMonth",
        name: "1 Month Career Support",
        planName: "1 Month Career Support",
        price: 99,
        duration: "1 Month",
        durationMonths: 1,
        totalSessions: 2,
        description: "",
        features: [],
        isAvailable: true,
      },
    ]);
  });
});

describe("Career Guidance plan dates and limits", () => {
  it("adds calendar months without overflowing short months", () => {
    assert.equal(
      addCalendarMonths(new Date("2026-01-31T12:00:00.000Z"), 1).toISOString(),
      "2026-02-28T12:00:00.000Z",
    );
  });

  it("handles legacy year durations and known session allocations", () => {
    assert.equal(getPlanDurationMonths(null, "1 Year"), 12);
    assert.equal(getPlanDurationMonths("oneYear", "1 Month"), 12);
    assert.equal(getPlanDurationMonths(null, "6 Months"), 6);
    assert.equal(getPlanDurationMonths(null, ""), 3);
    assert.equal(getPlanSessionLimit(6, 0), 10);
    assert.equal(getPlanSessionLimit(3, 7), 7);
    assert.equal(getPlanSessionLimit(1, null), 2);
    assert.equal(getPlanSessionLimit(9, null), 20);
  });
});
