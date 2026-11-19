import { render } from "@testing-library/react";
import { vi, test, expect, beforeEach } from "vitest";
import CollegeStatsCards from "./CollegeStatsCards";

const { gridSpy } = vi.hoisted(() => ({ gridSpy: vi.fn() }));

vi.mock("../../../../components/admin/common", () => ({
  AdminStatsGrid: (props) => {
    gridSpy(props);
    return null;
  },
}));

beforeEach(() => gridSpy.mockClear());

const getStats = () => gridSpy.mock.calls[0][0].stats;

test("uses TONE_MAP tone for known ids", () => {
  render(<CollegeStatsCards stats={[{ id: "received_today", label: "Today", value: 2 }]} />);
  expect(getStats()[0].tone).toBe("warning");
});

test("explicit tone wins over TONE_MAP", () => {
  render(<CollegeStatsCards stats={[{ id: "total_enquiries", tone: "red" }]} />);
  expect(getStats()[0].tone).toBe("red");
});

test("falls back to rotating tones for unknown ids", () => {
  const stats = [{ id: "a" }, { id: "b" }, { id: "c" }, { id: "d" }, { id: "e" }];
  render(<CollegeStatsCards stats={stats} />);
  expect(getStats().map((s) => s.tone)).toEqual([
    "blue", "warning", "success", "indigo", "blue",
  ]);
});

test("renders with no stats", () => {
  render(<CollegeStatsCards />);
  expect(getStats()).toEqual([]);
});