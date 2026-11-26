
import { describe, it, expect } from "vitest";
import {
  formatDateDisplay,
  toIsoDateString,
  formatDateRangeLabel,
  getDynamicPresets,
} from "../components/admin/common/dateRangeUtils";

const toLocalISO = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

describe("formatDateDisplay", () => {
  it("returns an empty string for an empty value", () => {
    expect(formatDateDisplay("")).toBe("");
  });

  it("returns an empty string for null", () => {
    expect(formatDateDisplay(null)).toBe("");
  });

  it("returns an empty string for undefined", () => {
    expect(formatDateDisplay(undefined)).toBe("");
  });

  it("formats an ISO date correctly", () => {
    expect(formatDateDisplay("2025-10-12")).toBe("12 Oct 2025");
  });

  it.each([
    ["2025-01-05", "5 Jan 2025"],
    ["2025-02-15", "15 Feb 2025"],
    ["2025-03-20", "20 Mar 2025"],
    ["2025-04-01", "1 Apr 2025"],
    ["2025-05-31", "31 May 2025"],
    ["2025-06-10", "10 Jun 2025"],
    ["2025-07-04", "4 Jul 2025"],
    ["2025-08-19", "19 Aug 2025"],
    ["2025-09-30", "30 Sep 2025"],
    ["2025-10-12", "12 Oct 2025"],
    ["2025-11-22", "22 Nov 2025"],
    ["2025-12-25", "25 Dec 2025"],
  ])("formats %s as %s", (input, expected) => {
    expect(formatDateDisplay(input)).toBe(expected);
  });

  it("falls back to the original month string for an invalid month", () => {
    expect(formatDateDisplay("2025-13-05")).toBe("5 13 2025");
  });

  it("handles a non-padded day", () => {
    expect(formatDateDisplay("2025-10-5")).toBe("5 Oct 2025");
  });

  it("returns the original value when it is not an ISO date", () => {
    expect(formatDateDisplay("October 12, 2025")).toBe(
      "October 12, 2025"
    );
  });

  it("returns the original value when the string has an unexpected number of parts", () => {
    expect(formatDateDisplay("2025-10")).toBe("2025-10");
  });

  it("converts numeric input to a string before formatting", () => {
    expect(formatDateDisplay(20251012)).toBe(20251012);
  });
});

describe("toIsoDateString", () => {
  it("formats a Date object as YYYY-MM-DD", () => {
    expect(toIsoDateString(new Date(2025, 9, 12))).toBe("2025-10-12");
  });

  it("pads a single-digit month and day", () => {
    expect(toIsoDateString(new Date(2025, 0, 5))).toBe("2025-01-05");
  });

  it("formats the last day of a year", () => {
    expect(toIsoDateString(new Date(2025, 11, 31))).toBe("2025-12-31");
  });

  it("formats a leap-year date", () => {
    expect(toIsoDateString(new Date(2024, 1, 29))).toBe("2024-02-29");
  });

  it("formats year, month index, and day arguments", () => {
    expect(toIsoDateString(2025, 9, 12)).toBe("2025-10-12");
  });

  it("pads numeric month and day arguments", () => {
    expect(toIsoDateString(2025, 0, 5)).toBe("2025-01-05");
  });

  it("handles December correctly", () => {
    expect(toIsoDateString(2025, 11, 31)).toBe("2025-12-31");
  });

  it("handles string month and day arguments", () => {
    expect(toIsoDateString(2025, "8", "7")).toBe("2025-09-07");
  });

  it("handles a year boundary", () => {
    expect(toIsoDateString(new Date(2026, 0, 1))).toBe("2026-01-01");
  });
});

describe("formatDateRangeLabel", () => {
  it("returns the default label when both dates are empty", () => {
    expect(formatDateRangeLabel("", "")).toBe("Select Date Range");
  });

  it("returns the default label when both dates are missing", () => {
    expect(formatDateRangeLabel()).toBe("Select Date Range");
  });

  it("formats a range with different start and end dates", () => {
    expect(
      formatDateRangeLabel("2025-10-01", "2025-10-12")
    ).toBe("1 Oct 2025 - 12 Oct 2025");
  });

  it("returns one formatted date when start and end are equal", () => {
    expect(
      formatDateRangeLabel("2025-10-12", "2025-10-12")
    ).toBe("12 Oct 2025");
  });

  it("returns a From label when only start date exists", () => {
    expect(formatDateRangeLabel("2025-10-01", "")).toBe(
      "From 1 Oct 2025"
    );
  });

  it("returns an Until label when only end date exists", () => {
    expect(formatDateRangeLabel("", "2025-10-12")).toBe(
      "Until 12 Oct 2025"
    );
  });
});

describe("getDynamicPresets", () => {
  const referenceDate = new Date(2025, 9, 15, 12, 0, 0);

  it("returns all eight date presets", () => {
    const presets = getDynamicPresets(referenceDate);

    expect(presets).toHaveLength(8);
  });

  it("returns the expected preset IDs and labels", () => {
    const presets = getDynamicPresets(referenceDate);

    expect(presets.map(({ id, label }) => ({ id, label }))).toEqual([
      { id: "today", label: "Today" },
      { id: "yesterday", label: "Yesterday" },
      { id: "last7", label: "Last 7 Days" },
      { id: "last30", label: "Last 30 Days" },
      { id: "thisMonth", label: "This Month" },
      { id: "lastMonth", label: "Last Month" },
      { id: "thisYear", label: "This Year" },
      { id: "all", label: "All Time" },
    ]);
  });

  it("calculates the Today preset", () => {
    const presets = getDynamicPresets(referenceDate);
    const today = presets.find((preset) => preset.id === "today");

    expect(today).toEqual({
      id: "today",
      label: "Today",
      start: "2025-10-15",
      end: "2025-10-15",
    });
  });

  it("calculates the Yesterday preset", () => {
    const presets = getDynamicPresets(referenceDate);
    const yesterday = presets.find(
      (preset) => preset.id === "yesterday"
    );

    expect(yesterday.start).toBe("2025-10-14");
    expect(yesterday.end).toBe("2025-10-14");
  });

  it("calculates the Last 7 Days preset", () => {
    const presets = getDynamicPresets(referenceDate);
    const last7 = presets.find((preset) => preset.id === "last7");

    expect(last7.start).toBe("2025-10-09");
    expect(last7.end).toBe("2025-10-15");
  });

  it("calculates the Last 30 Days preset", () => {
    const presets = getDynamicPresets(referenceDate);
    const last30 = presets.find((preset) => preset.id === "last30");

    expect(last30.start).toBe("2025-09-16");
    expect(last30.end).toBe("2025-10-15");
  });

  it("calculates the current month boundaries", () => {
    const presets = getDynamicPresets(referenceDate);
    const thisMonth = presets.find(
      (preset) => preset.id === "thisMonth"
    );

    expect(thisMonth.start).toBe("2025-10-01");
    expect(thisMonth.end).toBe("2025-10-31");
  });

  it("calculates the previous month boundaries", () => {
    const presets = getDynamicPresets(referenceDate);
    const lastMonth = presets.find(
      (preset) => preset.id === "lastMonth"
    );

    expect(lastMonth.start).toBe("2025-09-01");
    expect(lastMonth.end).toBe("2025-09-30");
  });

  it("calculates the current year boundaries", () => {
    const presets = getDynamicPresets(referenceDate);
    const thisYear = presets.find(
      (preset) => preset.id === "thisYear"
    );

    expect(thisYear.start).toBe("2025-01-01");
    expect(thisYear.end).toBe("2025-12-31");
  });

  it("returns empty dates for the All Time preset", () => {
    const presets = getDynamicPresets(referenceDate);
    const all = presets.find((preset) => preset.id === "all");

    expect(all.start).toBe("");
    expect(all.end).toBe("");
  });

  it("handles a January reference date and previous-year boundary", () => {
    const presets = getDynamicPresets(new Date(2025, 0, 15, 12));
    const lastMonth = presets.find(
      (preset) => preset.id === "lastMonth"
    );

    expect(lastMonth.start).toBe("2024-12-01");
    expect(lastMonth.end).toBe("2024-12-31");
  });

  it("handles a year boundary for the Yesterday preset", () => {
    const presets = getDynamicPresets(new Date(2025, 0, 1, 12));
    const yesterday = presets.find(
      (preset) => preset.id === "yesterday"
    );

    expect(yesterday.start).toBe("2024-12-31");
    expect(yesterday.end).toBe("2024-12-31");
  });

  it("handles leap-year February boundaries", () => {
    const presets = getDynamicPresets(new Date(2024, 1, 15, 12));
    const thisMonth = presets.find(
      (preset) => preset.id === "thisMonth"
    );

    expect(thisMonth.start).toBe("2024-02-01");
    expect(thisMonth.end).toBe("2024-02-29");
  });

  it("uses the current date when no reference date is supplied", () => {
    const before = new Date();
    const presets = getDynamicPresets();
    const after = new Date();

    const today = presets.find((preset) => preset.id === "today");

    expect(today.start).toBe(today.end);
    expect(today.start >= toLocalISO(before)).toBe(true);
    expect(today.start <= toLocalISO(after)).toBe(true);
  });
});

