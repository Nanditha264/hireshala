import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({ toast: vi.fn() }));

vi.mock("react-hot-toast", () => ({ default: h.toast }));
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
      <span data-testid="selected">{selectedPlan ? `${selectedPlan.name} ${selectedPlan.price}` : "none"}</span>
      {plans.map((plan) => (
        <button key={plan.id} onClick={() => onSelectPlan(plan)}>
          Select {plan.name}
        </button>
      ))}
    </div>
  ),
}));
vi.mock("../pages/Candidate/CareerGuidance/Components/CareerSupportDetails", () => ({
  default: () => null,
}));
vi.mock("../pages/Candidate/CareerGuidance/Components/CareerSupportEnrollBanner", () => ({
  default: ({ onPriceChanged }) => <button onClick={onPriceChanged}>Payment says price changed</button>,
}));
vi.mock("../pages/Candidate/CareerGuidance/CareerSupportDashboard", () => ({
  default: () => <div>Active Career Support Dashboard</div>,
}));

import CareerGuidance from "../pages/Candidate/CareerGuidance/CareerGuidance";
import { PRICING_REFRESH_MS } from "../hooks/useProgramPricing";
import {
  getCareerDashboardData,
  getCareerGuidancePlans,
  getMyBooking,
} from "../services/candidate/careerGuidanceApi";

const plans = (oneMonth, oneYear) => ({
  success: true,
  data: {
    data: [
      { planId: "oneMonth", name: "One Month", durationMonths: 1, price: oneMonth },
      { planId: "oneYear", name: "One Year", durationMonths: 12, price: oneYear },
    ],
  },
});

const settle = (ms = 0) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });

const selected = () => screen.getByTestId("selected").textContent;

describe("Career Support plans stay current while the page is open", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
    getMyBooking.mockResolvedValue({ success: true, data: { data: { paymentStatus: "PENDING" } } });
    getCareerDashboardData.mockResolvedValue({ success: true, data: { data: { plan: { isActive: false } } } });
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("shows a new price without a reload, and tells the candidate", async () => {
    getCareerGuidancePlans.mockResolvedValueOnce(plans(299, 999)).mockResolvedValueOnce(plans(299, 1199));
    render(<CareerGuidance />);
    await settle();
    expect(selected()).toBe("One Year ₹999");

    await settle(PRICING_REFRESH_MS);

    expect(selected()).toBe("One Year ₹1,199");
    expect(h.toast).toHaveBeenCalledWith("The price of One Year is now ₹1,199.");
  });

  it("keeps the plan the candidate chose and shows its latest price", async () => {
    getCareerGuidancePlans.mockResolvedValueOnce(plans(299, 999)).mockResolvedValueOnce(plans(349, 999));
    render(<CareerGuidance />);
    await settle();
    fireEvent.click(screen.getByRole("button", { name: "Select One Month" }));
    expect(selected()).toBe("One Month ₹299");

    await settle(PRICING_REFRESH_MS);

    expect(selected()).toBe("One Month ₹349");
  });

  it("says nothing when the prices did not change", async () => {
    getCareerGuidancePlans.mockImplementation(async () => plans(299, 999));
    render(<CareerGuidance />);
    await settle();

    await settle(PRICING_REFRESH_MS * 2);

    expect(getCareerGuidancePlans).toHaveBeenCalledTimes(3);
    expect(h.toast).not.toHaveBeenCalled();
  });

  it("moves to another plan when the admin switches the chosen one off", async () => {
    getCareerGuidancePlans.mockResolvedValueOnce(plans(299, 999)).mockResolvedValueOnce({
      success: true,
      data: { data: [{ planId: "oneYear", name: "One Year", durationMonths: 12, price: 999 }] },
    });
    render(<CareerGuidance />);
    await settle();
    fireEvent.click(screen.getByRole("button", { name: "Select One Month" }));

    await settle(PRICING_REFRESH_MS);

    expect(selected()).toBe("One Year ₹999");
    expect(screen.queryByRole("button", { name: "Select One Month" })).not.toBeInTheDocument();
  });

  it("shows the unavailable message when every plan is switched off, and the plans again when they return", async () => {
    getCareerGuidancePlans
      .mockResolvedValueOnce(plans(299, 999))
      .mockResolvedValueOnce({ success: true, data: { data: [] } })
      .mockResolvedValueOnce(plans(299, 999));
    render(<CareerGuidance />);
    await settle();

    await settle(PRICING_REFRESH_MS);
    expect(screen.getByText(/plans are currently unavailable/i)).toBeInTheDocument();

    await settle(PRICING_REFRESH_MS);
    expect(selected()).toBe("One Year ₹999");
  });

  it("keeps what is on screen when a refresh fails or returns something unusable", async () => {
    getCareerGuidancePlans
      .mockResolvedValueOnce(plans(299, 999))
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce({ success: false, message: "Server busy" })
      .mockResolvedValueOnce({ success: true, data: { data: "nope" } });
    render(<CareerGuidance />);
    await settle();

    await settle(PRICING_REFRESH_MS * 3);

    expect(selected()).toBe("One Year ₹999");
    expect(console.error).toHaveBeenCalledWith("Could not refresh Career Support plans:", expect.any(Error));
  });

  it("refreshes at once when the payment step reports that the price changed", async () => {
    getCareerGuidancePlans.mockResolvedValueOnce(plans(299, 999)).mockResolvedValueOnce(plans(299, 1099));
    render(<CareerGuidance />);
    await settle();

    fireEvent.click(screen.getByRole("button", { name: "Payment says price changed" }));
    await settle();

    expect(selected()).toBe("One Year ₹1,099");
  });

  it("does not refresh the plans of a candidate who is already enrolled", async () => {
    getMyBooking.mockResolvedValue({ success: true, data: { data: { paymentStatus: "SUCCESS" } } });
    getCareerDashboardData.mockResolvedValue({ success: true, data: { data: { plan: { isActive: true } } } });
    getCareerGuidancePlans.mockResolvedValue(plans(299, 999));
    render(<CareerGuidance />);
    await settle();
    expect(screen.getByText("Active Career Support Dashboard")).toBeInTheDocument();

    await settle(PRICING_REFRESH_MS * 3);

    expect(getCareerGuidancePlans).toHaveBeenCalledTimes(1);
  });

  it("stops refreshing when the page is left", async () => {
    getCareerGuidancePlans.mockResolvedValue(plans(299, 999));
    const { unmount } = render(<CareerGuidance />);
    await settle();
    unmount();

    await settle(PRICING_REFRESH_MS * 3);

    expect(getCareerGuidancePlans).toHaveBeenCalledTimes(1);
  });
});
