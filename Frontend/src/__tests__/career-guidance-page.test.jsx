import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../services/candidate/careerGuidanceApi", () => ({
  getCareerGuidancePlans: vi.fn(),
  getMyBooking: vi.fn(),
  getCareerDashboardData: vi.fn(),
}));
vi.mock("../pages/Candidate/CareerGuidance/Components/MentorshipSpotlight", () => ({
  default: () => null,
}));
vi.mock("../pages/Candidate/CareerGuidance/Components/CareerSupportPlanCards", () => ({
  default: ({ plans, selectedPlan, onSelectPlan }) => (
    <div>
      <span data-testid="selected-plan">{selectedPlan?.name}</span>
      {plans.map((plan) => (
        <button key={plan.id} onClick={() => onSelectPlan(plan)}>
          Select {plan.name}
        </button>
      ))}
    </div>
  ),
}));
vi.mock("../pages/Candidate/CareerGuidance/Components/CareerSupportDetails", () => ({
  default: ({ selectedPlan }) => <p>Details: {selectedPlan?.name}</p>,
}));
vi.mock("../pages/Candidate/CareerGuidance/Components/CareerSupportEnrollBanner", () => ({
  default: ({ selectedPlan, onEnrollSuccess }) => (
    <button onClick={onEnrollSuccess}>Enroll {selectedPlan.name}</button>
  ),
}));
vi.mock("../pages/Candidate/CareerGuidance/CareerSupportDashboard", () => ({
  default: () => <div>Active Career Support Dashboard</div>,
}));

import CareerGuidance from "../pages/Candidate/CareerGuidance/CareerGuidance";
import {
  getCareerDashboardData,
  getCareerGuidancePlans,
  getMyBooking,
} from "../services/candidate/careerGuidanceApi";

const validPlans = [
  { planId: "oneMonth", name: "One Month", durationMonths: 1, price: 349 },
  { planId: "oneYear", name: "One Year", durationMonths: 12, price: 2999 },
];
const success = (data) => ({ success: true, data: { data } });
const configureAvailableAccount = () => {
  getCareerGuidancePlans.mockResolvedValue(success(validPlans));
  getMyBooking.mockResolvedValue(success({ paymentStatus: "PENDING" }));
  getCareerDashboardData.mockResolvedValue(success({ plan: { isActive: false } }));
};

describe("CareerGuidance page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
    configureAvailableAccount();
  });

  it("loads plans, selects a plan, and reloads after enrollment", async () => {
    render(<CareerGuidance />);
    expect(screen.getByText("Loading Career Support plans...")).toBeInTheDocument();

    await screen.findByText("Details: One Year");
    expect(screen.getByTestId("selected-plan")).toHaveTextContent("One Year");
    fireEvent.click(screen.getByRole("button", { name: "Select One Month" }));
    expect(screen.getByTestId("selected-plan")).toHaveTextContent("One Month");

    fireEvent.click(screen.getByRole("button", { name: "Enroll One Month" }));
    await waitFor(() => expect(getCareerGuidancePlans).toHaveBeenCalledTimes(2));
  });

  it("shows a retry action when loading fails and recovers on retry", async () => {
    getCareerGuidancePlans
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce(success(validPlans));
    render(<CareerGuidance />);

    expect(await screen.findByText("offline")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByText("Details: One Year")).toBeInTheDocument();
  });

  it("shows the empty state when no valid plans are returned", async () => {
    getCareerGuidancePlans.mockResolvedValue(success([]));
    render(<CareerGuidance />);
    expect(await screen.findByText(/plans are currently unavailable/i)).toBeInTheDocument();
  });

  it("shows the dashboard only when both enrollment and plan are active", async () => {
    getMyBooking.mockResolvedValue(success({ paymentStatus: "SUCCESS" }));
    getCareerDashboardData.mockResolvedValue(success({ plan: { isActive: true } }));
    render(<CareerGuidance />);
    expect(await screen.findByText("Active Career Support Dashboard")).toBeInTheDocument();
  });

  it("reports an invalid plan response instead of rendering a false empty state", async () => {
    getCareerGuidancePlans.mockResolvedValue(success(null));
    render(<CareerGuidance />);
    expect(await screen.findByText(/invalid Career Support plan list/i)).toBeInTheDocument();
  });

  it("reports failures from each enrollment dependency", async () => {
    const cases = [
      ["plans", "Plan service failed"],
      ["booking", "Booking service failed"],
      ["dashboard", "Dashboard service failed"],
    ];

    for (const [service, message] of cases) {
      vi.clearAllMocks();
      configureAvailableAccount();
      const request = {
        plans: getCareerGuidancePlans,
        booking: getMyBooking,
        dashboard: getCareerDashboardData,
      }[service];
      request.mockResolvedValue({ success: false, message });

      const { unmount } = render(<CareerGuidance />);
      expect(await screen.findByText(message)).toBeInTheDocument();
      unmount();
    }
  });
});
