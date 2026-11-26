import "@testing-library/jest-dom/vitest";
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import OpportunityKpiCards from "../OpportunityKpiCards";

describe("OpportunityKpiCards", () => {
  it("renders with provided stats", () => {
    const stats = {
      totalOpportunities: 120,
      thisMonth: 15,
      thisYear: 80,
      active: 100,
      inactive: 20,
      totalApplications: 450,
    };

    render(<OpportunityKpiCards stats={stats} />);

    expect(screen.getByText("Total Opportunities")).toBeInTheDocument();
    expect(screen.getByText("120")).toBeInTheDocument();
    expect(screen.getByText("This Month")).toBeInTheDocument();
    expect(screen.getByText("15")).toBeInTheDocument();
    expect(screen.getByText("This Year")).toBeInTheDocument();
    expect(screen.getByText("80")).toBeInTheDocument();
    expect(screen.getByText("Active")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
    expect(screen.getByText("Inactive")).toBeInTheDocument();
    expect(screen.getByText("20")).toBeInTheDocument();
    expect(screen.getByText("Total Applications")).toBeInTheDocument();
    expect(screen.getByText("450")).toBeInTheDocument();
  });

  it("renders zero defaults when stats is undefined or empty", () => {
    render(<OpportunityKpiCards />);

    expect(screen.getByText("Total Opportunities")).toBeInTheDocument();
    const zeroElements = screen.getAllByText("0");
    expect(zeroElements.length).toBe(6);
  });
});
