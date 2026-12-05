import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import OverviewAndRevenueSection from "../OverviewAndRevenueSection";

// Primitives are mocked so this test only covers OverviewAndRevenueSection.
// Add a separate test file for DashboardPrimitives.jsx.
vi.mock("../DashboardPrimitives", async (importOriginal) => ({
    ...(await importOriginal()),
  KpiCard: ({ label, value }) => (
    <div data-testid="kpi-card">{`${label}: ${value}`}</div>
  ),
  DashboardCard: ({ title, subtitle, action, children }) => (
    <section>
      <h3>{title}</h3>
      <p>{subtitle}</p>
      {action}
      {children}
    </section>
  ),
  ProgressBar: () => null,
}));

vi.mock("../../data/masterDashboardData", () => ({
  PLATFORM_OVERVIEW_CARDS: [
    { id: "p1", label: "Total Students", value: "1,200" },
    { id: "p2", label: "Total Recruiters", value: "340" },
  ],
  MODEL_WISE_BUSINESS_CARDS: [
    {
      id: "m1",
      month: "2026-12",
      title: "Mock Launchpad Model",
      subtitle: "Launchpad subtitle",
      metrics: [{ label: "Metric One", value: "120" }],
      rulesBox: { title: "Rules Title", items: ["Rule A", "Rule B"] },
      revenue: { label: "Collected Revenue", value: "₹10,000" },
      chart: {
        type: "donut",
        title: "Donut Title",
        rightText: "Right Text",
        percent: 40,
        items: [
          { label: "Donut Item", valueText: "10 units", percent: 50, color: "#000000" },
        ],
      },
      footer: "Mock footer text",
    },
    {
      id: "m2",
      month: "2026-11",
      title: "Mock Hiring Model",
      subtitle: "Hiring subtitle",
      metrics: [{ label: "Metric Two", value: "75" }],
      chart: {
        type: "columns",
        title: "Columns Title",
        badge: "Columns Badge",
        items: [
          { label: "Step1", valueText: "5", value: 5 },
          { label: "Step2", valueText: "60%", percent: 60, color: "#123456" },
        ],
      },
      footerSegments: [{ label: "Seg:", text: "one" }],
    },
    {
      id: "m3",
      month: "2026-12",
      date: "2026-12-10",
      title: "Mock Internship Model",
      subtitle: "Internship subtitle",
      metrics: [{ label: "Metric Three", value: "9" }],
      chart: {
        title: "Bars Title",
        badge: "Bars Badge",
        items: [
          { label: "Bar A", value: 4, color: "#111111" },
          { label: "Bar B", value: 2, color: "#222222" },
        ],
      },
    },
    {
      id: "m4",
      title: "Always Visible Model",
      subtitle: "No month or date",
      metrics: [{ label: "Metric Four", value: "1" }],
      chart: {
        type: "donut",
        title: "Fallback Donut",
        items: [{ label: "Only Item", valueText: "1", percent: 10, color: "#ff0000" }],
      },
    },
  ],
}));

const monthSelect = () =>
  screen.getByLabelText("Filter Model-wise Overview by Month");
const dateInput = () =>
  screen.getByLabelText("Filter Model-wise Overview by Specific Date");
const badge = () => document.getElementById("modelPeriodBadge");

const renderSection = () => render(<OverviewAndRevenueSection />);

describe("OverviewAndRevenueSection - platform overview", () => {
  it("renders the section headings and one KPI card per overview item", () => {
    renderSection();

    expect(screen.getByText("01. Platform Overview")).toBeTruthy();
    expect(screen.getByText("02. Model-wise Business Overview")).toBeTruthy();
    expect(screen.getByText("03.Revenue & Payment Analysis")).toBeTruthy();

    const cards = screen.getAllByTestId("kpi-card");
    expect(cards).toHaveLength(2);
    expect(cards[0].textContent).toBe("Total Students: 1,200");
    expect(cards[1].textContent).toBe("Total Recruiters: 340");
  });
});

describe("OverviewAndRevenueSection - model-wise filters", () => {
  it("defaults to December 2026 and hides models from other months", () => {
    renderSection();

    expect(badge().textContent).toBe("December 2026");
    expect(monthSelect().value).toBe("2026-12");
    expect(screen.getByText("Mock Launchpad Model")).toBeTruthy();
    expect(screen.getByText("Mock Internship Model")).toBeTruthy();
    expect(screen.getByText("Always Visible Model")).toBeTruthy();
    expect(screen.queryByText("Mock Hiring Model")).toBeNull();
    expect(screen.queryByRole("button", { name: "Reset" })).toBeNull();
  });

  it("filters by month and lets the user reset back to the default", () => {
    renderSection();

    fireEvent.change(monthSelect(), { target: { value: "2026-11" } });

    expect(badge().textContent).toBe("November 2026");
    expect(screen.getByText("Mock Hiring Model")).toBeTruthy();
    expect(screen.queryByText("Mock Launchpad Model")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Reset" }));

    expect(badge().textContent).toBe("December 2026");
    expect(monthSelect().value).toBe("2026-12");
    expect(screen.getByText("Mock Launchpad Model")).toBeTruthy();
    expect(screen.queryByText("Mock Hiring Model")).toBeNull();
    expect(screen.queryByRole("button", { name: "Reset" })).toBeNull();
  });

  it("shows every model when All Months is selected", () => {
    renderSection();

    fireEvent.change(monthSelect(), { target: { value: "ALL_MONTHS" } });

    expect(badge().textContent).toBe("All Months");
    expect(screen.getByText("Mock Launchpad Model")).toBeTruthy();
    expect(screen.getByText("Mock Hiring Model")).toBeTruthy();
    expect(screen.getByText("Mock Internship Model")).toBeTruthy();
    expect(screen.getByText("Always Visible Model")).toBeTruthy();
  });

  it("filters by a specific date and switches the month filter to All Months", () => {
    renderSection();

    fireEvent.change(dateInput(), { target: { value: "2026-01-01" } });

    expect(badge().textContent).toBe("Date: 2026-01-01");
    expect(monthSelect().value).toBe("ALL_MONTHS");
    // m3 has a date that does not match, so it is hidden
    expect(screen.queryByText("Mock Internship Model")).toBeNull();
    // models without a date are still shown
    expect(screen.getByText("Mock Launchpad Model")).toBeTruthy();
    expect(screen.getByText("Mock Hiring Model")).toBeTruthy();
  });

  it("keeps a model whose date matches the selected date", () => {
    renderSection();

    fireEvent.change(dateInput(), { target: { value: "2026-12-10" } });

    expect(screen.getByText("Mock Internship Model")).toBeTruthy();
  });

  it("clears the date when a month is picked afterwards", () => {
    renderSection();

    fireEvent.change(dateInput(), { target: { value: "2026-01-01" } });
    fireEvent.change(monthSelect(), { target: { value: "2026-10" } });

    expect(badge().textContent).toBe("October 2026");
    expect(dateInput().value).toBe("");
  });

  it("falls back to All Months when the date is cleared", () => {
    renderSection();

    fireEvent.change(dateInput(), { target: { value: "2026-01-01" } });
    fireEvent.change(dateInput(), { target: { value: "" } });

    expect(badge().textContent).toBe("All Months");
    expect(monthSelect().value).toBe("ALL_MONTHS");
  });
});

describe("OverviewAndRevenueSection - business model cards", () => {
  it("renders metrics, rules box, revenue, footer and donut chart", () => {
    renderSection();

    expect(screen.getByText("Launchpad subtitle")).toBeTruthy();
    expect(screen.getByText("Metric One")).toBeTruthy();
    expect(screen.getByText("120")).toBeTruthy();

    expect(screen.getByText("Rules Title")).toBeTruthy();
    expect(screen.getByText("Rule A")).toBeTruthy();
    expect(screen.getByText("Rule B")).toBeTruthy();

    expect(screen.getByText("Collected Revenue")).toBeTruthy();
    expect(screen.getByText("₹10,000")).toBeTruthy();

    expect(screen.getByText("Mock footer text")).toBeTruthy();

    expect(screen.getByText("Donut Title")).toBeTruthy();
    expect(screen.getByText("Right Text")).toBeTruthy();
    expect(screen.getByText("40%")).toBeTruthy();
    expect(screen.getByText("Donut Item")).toBeTruthy();
    expect(screen.getByText("10 units")).toBeTruthy();
  });

  it("uses the default 32% when a donut chart has no percent", () => {
    renderSection();

    expect(screen.getByText("Fallback Donut")).toBeTruthy();
    expect(screen.getByText("32%")).toBeTruthy();
  });

  it("renders the columns chart and footer segments", () => {
    renderSection();
    fireEvent.change(monthSelect(), { target: { value: "ALL_MONTHS" } });

    expect(screen.getByText("Columns Title")).toBeTruthy();
    expect(screen.getByText("Columns Badge")).toBeTruthy();
    expect(screen.getByText("Step1")).toBeTruthy();
    expect(screen.getByText("Step2")).toBeTruthy();
    expect(screen.getByText("60%")).toBeTruthy();

    expect(screen.getByText("Seg:")).toBeTruthy();
    expect(screen.getByText("one")).toBeTruthy();
  });

  it("renders the default bar chart when the chart has no type", () => {
    renderSection();

    expect(screen.getByText("Bars Title")).toBeTruthy();
    expect(screen.getByText("Bars Badge")).toBeTruthy();
    expect(screen.getByText("Bar A")).toBeTruthy();
    expect(screen.getByText("Bar B")).toBeTruthy();
  });
});

describe("OverviewAndRevenueSection - revenue and payment analysis", () => {
  it("renders the four revenue KPI tiles", () => {
    renderSection();

    expect(screen.getByText("Total Revenue")).toBeTruthy();
    expect(screen.getByText("₹1,48,65,400")).toBeTruthy();
    expect(screen.getByText("Today's Revenue")).toBeTruthy();
    expect(screen.getByText("₹1,42,890")).toBeTruthy();
    expect(screen.getByText("This Month Revenue")).toBeTruthy();
    expect(screen.getByText("₹3,18,500")).toBeTruthy();
    expect(screen.getByText("This Year Revenue")).toBeTruthy();
    expect(screen.getByText("₹1,12,40,900")).toBeTruthy();
  });

  it("renders the monthly revenue growth bars", () => {
    renderSection();

    expect(screen.getByText("Monthly Revenue Growth")).toBeTruthy();
    expect(screen.getByText("INR (Lakhs)")).toBeTruthy();
    ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].forEach((month) => {
      expect(screen.getByText(month)).toBeTruthy();
    });
    expect(screen.getByText("₹14.2L")).toBeTruthy();
    expect(screen.getByText("₹3.19L")).toBeTruthy();
  });

  it("renders the service revenue breakdown donut and legend", () => {
    renderSection();

    expect(screen.getByText("Service Revenue Breakdown")).toBeTruthy();
    expect(
      screen.getByRole("img", { name: "Service revenue breakdown chart" })
    ).toBeTruthy();
    expect(screen.getByText("5 Models")).toBeTruthy();
    expect(screen.getByText("Corporate Launchpad")).toBeTruthy();
    expect(screen.getByText("₹48,60,000")).toBeTruthy();
    expect(screen.getByText("Career Support")).toBeTruthy();
    expect(screen.getByText("₹10,60,000")).toBeTruthy();
  });
});