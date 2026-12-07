import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import OverviewAndRevenueSection from "../OverviewAndRevenueSection";
import { createEmptyMasterDashboardData } from "../../data/masterDashboardData";

describe("OverviewAndRevenueSection (exact UI layout with live data)", () => {
  it("renders Section 01, 02, and 03 structure cleanly from zero defaults", () => {
    const { container } = render(<OverviewAndRevenueSection />);

    expect(screen.getByText("01. Platform Overview")).toBeTruthy();
    expect(screen.getByText("02. Model-wise Business Overview")).toBeTruthy();
    expect(container.querySelector("#modelPeriodBadge")?.textContent).toBe("All Months");
    expect(screen.getByText(/Revenue & Payment Analysis/)).toBeTruthy();
    expect(screen.getByRole("img", { name: "Service revenue breakdown chart" })).toBeTruthy();
    expect(screen.getByText("5 Models")).toBeTruthy();
  });

  it("renders live Section 01, 02, and 03 metrics and triggers month/date/reset callbacks", () => {
    const sample = createEmptyMasterDashboardData();
    sample.availableMonths = [
      { value: "2026-12", label: "December 2026" },
      { value: "2026-11", label: "November 2026" },
    ];
    sample.overview[0].value = "245";
    sample.modelWiseBusiness[1].revenue.value = "₹45,000";
    sample.modelWiseBusiness[3].chart.percent = 64;
    sample.revenueAnalysis.kpis[0].value = "₹1,20,000";
    sample.revenueAnalysis.monthlyGrowth = [
      { month: "Nov", fullMonth: "Nov 2026", amountLakhs: 0.75, label: "₹75.0K", color: "#2f1a2a" },
      { month: "Dec", fullMonth: "Dec 2026", amountLakhs: 0.45, label: "₹45.0K", color: "#3B82F6" },
    ];
    sample.revenueAnalysis.serviceBreakdown[0].amount = "₹80,000";
    sample.revenueAnalysis.serviceBreakdown[0].percent = 66.7;
    sample.revenueAnalysis.serviceBreakdown[4].amount = "₹40,000";
    sample.revenueAnalysis.serviceBreakdown[4].percent = 33.3;

    const onMonthChange = vi.fn();
    const onDateChange = vi.fn();
    const onReset = vi.fn();

    render(
      <OverviewAndRevenueSection
        overview={sample.overview}
        modelWiseBusiness={sample.modelWiseBusiness}
        revenueAnalysis={sample.revenueAnalysis}
        availableMonths={sample.availableMonths}
        modelMonth="2026-12"
        modelDate=""
        onModelMonthChange={onMonthChange}
        onModelDateChange={onDateChange}
        onResetModelFilters={onReset}
      />
    );

    expect(screen.getByText("245")).toBeTruthy();
    expect(screen.getByText("₹45,000")).toBeTruthy();
    expect(screen.getByText("64%")).toBeTruthy();
    expect(screen.getByText("₹1,20,000")).toBeTruthy();
    expect(screen.getByText("₹80,000")).toBeTruthy();
    expect(screen.getByText("₹75.0K")).toBeTruthy();

    fireEvent.change(screen.getByLabelText("Filter Model-wise Overview by Month"), {
      target: { value: "2026-11" },
    });
    expect(onMonthChange).toHaveBeenCalledWith("2026-11");

    fireEvent.change(screen.getByLabelText("Filter Model-wise Overview by Specific Date"), {
      target: { value: "2026-12-05" },
    });
    expect(onDateChange).toHaveBeenCalledWith("2026-12-05");

    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});
