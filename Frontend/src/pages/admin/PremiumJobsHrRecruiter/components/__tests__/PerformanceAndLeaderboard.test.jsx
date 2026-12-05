import { describe, it, expect, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup, within } from "@testing-library/react";
import PerformanceAndLeaderboard from "../PerformanceAndLeaderboard";

const makeHrs = (count) =>
  Array.from({ length: count }, (_, idx) => ({
    id: `hr-${idx + 1}`,
    hrId: `HSMR0${idx + 1}`,
    name: `Recruiter ${idx + 1}`,
    status: idx % 2 === 0 ? "Active" : "Inactive",
    today: idx + 1,
    thisMonth: (count - idx) * 2,
    thisYear: (count - idx) * 5,
    allTime: (count - idx) * 10,
    postedJobs: [{ category: "Internships" }],
  }));

describe("PerformanceAndLeaderboard leaderboard pagination", () => {
  afterEach(() => {
    cleanup();
  });

  const getLeaderboardCard = () =>
    screen.getByText("HR Performance & Leaderboard").closest(".bg-white");

  it("shows 5 HR accounts per page and preserves global ranks across pages", () => {
    render(<PerformanceAndLeaderboard hrAccounts={makeHrs(7)} />);

    const card = getLeaderboardCard();
    const scoped = within(card);

    expect(scoped.getByText(/Showing/i)).toHaveTextContent("Showing 1–5 of 7 HRs");
    expect(scoped.getByText("Recruiter 1")).toBeInTheDocument();
    expect(scoped.getByText("Recruiter 5")).toBeInTheDocument();
    expect(scoped.queryByText("Recruiter 6")).toBeNull();
    expect(scoped.queryByText("Recruiter 7")).toBeNull();

    // Go to page 2
    fireEvent.click(scoped.getByRole("button", { name: "Page 2" }));
    expect(scoped.getByText(/Showing/i)).toHaveTextContent("Showing 6–7 of 7 HRs");
    expect(scoped.getByText("Recruiter 6")).toBeInTheDocument();
    expect(scoped.getByText("Recruiter 7")).toBeInTheDocument();
    expect(scoped.queryByText("Recruiter 1")).toBeNull();

    // Global ranks continue at 6 and 7 without repeating rank 1 star
    expect(scoped.getByText("6")).toBeInTheDocument();
    const rank7Row = scoped.getByText("Recruiter 7").closest(".flex.items-center.justify-between");
    expect(within(rank7Row).getByText("7")).toBeInTheDocument();
    expect(scoped.getByText(/Recruiter 1 is leading this month/)).toBeInTheDocument();
  });

  it("resets back to page 1 when switching the leaderboard period filter", () => {
    render(<PerformanceAndLeaderboard hrAccounts={makeHrs(7)} />);

    const card = getLeaderboardCard();
    const scoped = within(card);

    fireEvent.click(scoped.getByRole("button", { name: "Page 2" }));
    expect(scoped.getByText("Recruiter 6")).toBeInTheDocument();

    fireEvent.click(scoped.getByRole("button", { name: "Today" }));
    expect(scoped.getByText(/Showing/i)).toHaveTextContent("Showing 1–5 of 7 HRs");
    expect(scoped.getByText("Recruiter 7")).toBeInTheDocument();
    expect(scoped.getByText("Recruiter 3")).toBeInTheDocument();
    expect(scoped.queryByText("Recruiter 1")).toBeNull();
  });

  it("clamps the active page when accounts shrink and hides pagination when empty", () => {
    const { rerender } = render(<PerformanceAndLeaderboard hrAccounts={makeHrs(7)} />);
    const card = getLeaderboardCard();
    const scoped = within(card);

    fireEvent.click(scoped.getByRole("button", { name: "Page 2" }));
    expect(scoped.getByText("Recruiter 6")).toBeInTheDocument();

    rerender(<PerformanceAndLeaderboard hrAccounts={makeHrs(3)} />);
    expect(scoped.getByText(/Showing/i)).toHaveTextContent("Showing 1–3 of 3 HRs");
    expect(scoped.getByText("Recruiter 1")).toBeInTheDocument();

    rerender(<PerformanceAndLeaderboard hrAccounts={[]} />);
    expect(scoped.queryByRole("button", { name: "Page 1" })).toBeNull();
    expect(scoped.getByText("No paid applications recorded for this month yet.")).toBeInTheDocument();
  });
});

describe("PerformanceAndLeaderboard All-Time HR Ranking pagination", () => {
  afterEach(() => {
    cleanup();
  });

  const getRankingCard = () =>
    screen.getByText("All-Time HR Ranking").closest(".bg-white");

  it("shows 5 HRs per page, continues numbered ranks on page 2, and resets on period change", () => {
    render(<PerformanceAndLeaderboard hrAccounts={makeHrs(7)} />);

    const card = getRankingCard();
    const scoped = within(card);

    expect(scoped.getByText(/Showing/i)).toHaveTextContent("Showing 1–5 of 7 HRs");
    expect(scoped.getByText("1. Recruiter 1")).toBeInTheDocument();
    expect(scoped.getByText("5. Recruiter 5")).toBeInTheDocument();
    expect(scoped.queryByText("6. Recruiter 6")).toBeNull();

    fireEvent.click(scoped.getByRole("button", { name: "Page 2" }));
    expect(scoped.getByText(/Showing/i)).toHaveTextContent("Showing 6–7 of 7 HRs");
    expect(scoped.getByText("6. Recruiter 6")).toBeInTheDocument();
    expect(scoped.getByText("7. Recruiter 7")).toBeInTheDocument();
    expect(scoped.queryByText("1. Recruiter 1")).toBeNull();
    expect(scoped.getByText(/Recruiter 1 is leading all time/)).toBeInTheDocument();

    fireEvent.click(scoped.getByRole("button", { name: "Today" }));
    expect(within(screen.getByText("Today's HR Ranking").closest(".bg-white")).getByText(/Showing/i)).toHaveTextContent("Showing 1–5 of 7 HRs");
    expect(within(screen.getByText("Today's HR Ranking").closest(".bg-white")).getByText("1. Recruiter 7")).toBeInTheDocument();
  });
});
