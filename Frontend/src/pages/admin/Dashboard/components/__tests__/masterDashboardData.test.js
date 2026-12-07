import { describe, it, expect } from "vitest";
import {
  buildModelMonthOptions,
  createEmptyMasterDashboardData,
  createEmptyModelWiseCards,
  createEmptyOverviewCards,
  formatInrCurrency,
} from "../../data/masterDashboardData";

const ALLOWED_TONES = ["slate", "emerald", "amber", "rose", "blue", "purple"];

describe("masterDashboardData formatters and original UI structural defaults", () => {
  it("formats INR values and deduplicates available model months cleanly", () => {
    expect(formatInrCurrency(0)).toBe("₹0");
    expect(formatInrCurrency(148650)).toBe("₹1,48,650");
    expect(formatInrCurrency(Number.NaN)).toBe("₹0");

    expect(
      buildModelMonthOptions([
        { value: "2026-12", label: "December 2026" },
        { value: "ALL_MONTHS", label: "Ignored" },
        { value: "2026-12", label: "December 2026" },
      ])
    ).toEqual([
      { value: "ALL_MONTHS", label: "All Months" },
      { value: "2026-12", label: "December 2026" },
    ]);
  });

  it("creates the exact 13 Platform Overview cards with zero defaults", () => {
    const cards = createEmptyOverviewCards();
    expect(cards).toHaveLength(13);
    for (const c of cards) {
      expect(c.id && c.label && c.subtext).toBeTruthy();
      expect(c.value).toBe("0");
      expect(ALLOWED_TONES).toContain(c.subtextTone);
    }
  });

  it("creates all 6 model cards and all 9 section defaults without hardcoded demo numbers", () => {
    const models = createEmptyModelWiseCards();
    expect(models).toHaveLength(6);
    expect(models.map((m) => m.id)).toEqual([
      "free-job-posting",
      "paid-job-posting",
      "managed-hiring",
      "career-support",
      "internship-program",
      "corporate-launchpad",
    ]);

    const empty = createEmptyMasterDashboardData();
    expect(empty.jobsAndInternships.kpis).toHaveLength(4);
    expect(empty.liveVacancies.kpis).toHaveLength(6);
    expect(empty.candidateActivity.preferenceRows).toHaveLength(4);
    expect(empty.recruiterCompany.kpis).toHaveLength(4);
    expect(empty.enquiryManagement.kpis).toHaveLength(3);
    expect(empty.pendingActions).toHaveLength(4);
    for (const alert of empty.pendingActions) {
      expect(alert.route.startsWith("/admin/")).toBe(true);
    }
  });
});
