import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";

import CareerSupportPlanCards from "../pages/Candidate/CareerGuidance/Components/CareerSupportPlanCards";
import { buildDynamicPlans } from "../pages/Candidate/CareerGuidance/Components/careerSupportPlans";

// Plans as the server sends them: the session count is the one the admin set for each plan.
const apiPlans = [
  { planId: "oneMonth", name: "1 month plan", price: 199, durationMonths: 1, duration: "1 Month", totalSessions: 1, isAvailable: true },
  { planId: "threeMonths", name: "3 months plan", price: 499, durationMonths: 3, duration: "3 Months", totalSessions: 8, isAvailable: true },
  { planId: "sixMonths", name: "6 months plan", price: 599, durationMonths: 6, duration: "6 Months", isAvailable: true },
];

describe("student plan cards: sessions included", () => {
  afterEach(cleanup);

  it("tell the student how many sessions each plan includes, from what the admin set", () => {
    render(<CareerSupportPlanCards plans={buildDynamicPlans(apiPlans)} selectedPlan={null} onSelectPlan={vi.fn()} />);

    expect(screen.getByText("1 session included")).toBeInTheDocument();
    expect(screen.getByText("8 sessions included")).toBeInTheDocument();
  });

  it("say nothing about sessions when the server did not send a count", () => {
    render(<CareerSupportPlanCards plans={buildDynamicPlans(apiPlans)} selectedPlan={null} onSelectPlan={vi.fn()} />);

    // Two of the three plans have a count; the third must not show a made-up one.
    expect(screen.getAllByText(/sessions? included/)).toHaveLength(2);
  });

  it("keep the price and the selection working", () => {
    const onSelectPlan = vi.fn();
    const plans = buildDynamicPlans(apiPlans);
    render(<CareerSupportPlanCards plans={plans} selectedPlan={plans[0]} onSelectPlan={onSelectPlan} />);

    expect(screen.getByText("₹199")).toBeInTheDocument();
    expect(screen.getByText("₹499")).toBeInTheDocument();

    fireEvent.click(screen.getByText("3 months plan"));
    expect(onSelectPlan).toHaveBeenCalledWith(expect.objectContaining({ planId: "threeMonths" }));
  });

  it("show nothing for no plans", () => {
    const { container } = render(<CareerSupportPlanCards plans={undefined} selectedPlan={null} onSelectPlan={vi.fn()} />);

    expect(container.querySelectorAll("[class*='cursor-pointer']")).toHaveLength(0);
  });
});
