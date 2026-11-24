import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import DashboardStats from "../DashboardStats";

const navigate = vi.fn();
vi.mock("react-router-dom", () => ({ useNavigate: () => navigate }));

describe("DashboardStats", () => {
  it("renders the deleted opportunities card after selected", () => {
    render(
      <DashboardStats
        stats={{
          activeOpportunities: 3,
          totalApplications: 9,
          shortlisted: 2,
          selected: 1,
          deletedOpportunities: 4,
        }}
      />
    );

    const labels = screen.getAllByText(/^(Active Opportunities|Total Applications|Shortlisted|Selected|Deleted)$/);
    expect(labels.map((el) => el.textContent)).toEqual([
      "Active Opportunities",
      "Total Applications",
      "Shortlisted",
      "Selected",
      "Deleted",
    ]);
    expect(screen.getByText("4")).toBeDefined();
  });

  it("defaults counts to zero when stats are missing", () => {
    render(<DashboardStats />);
    expect(screen.getByText("Deleted")).toBeDefined();
    expect(screen.getAllByText("0").length).toBeGreaterThan(0);
  });

  it("does not navigate when the deleted card is clicked", () => {
    render(<DashboardStats stats={{ deletedOpportunities: 2 }} />);
    const deletedLabel = screen.getByText("Deleted");
    fireEvent.click(deletedLabel.closest("button"));
    expect(navigate).not.toHaveBeenCalled();
  });
});
