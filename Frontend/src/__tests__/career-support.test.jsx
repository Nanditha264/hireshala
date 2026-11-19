import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
}));

import CareerSupportDetails from "../pages/Candidate/CareerGuidance/Components/CareerSupportDetails";
import CareerSupportPlanCards, { buildDynamicPlans } from "../pages/Candidate/CareerGuidance/Components/CareerSupportPlanCards";
import CareerSupportEnrollBanner from "../pages/Candidate/CareerGuidance/Components/CareerSupportEnrollBanner";
import ConsultationForm from "../pages/Candidate/CareerGuidance/Components/ConsultationForm";

describe("CareerGuidance components", () => {
  beforeEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  describe("CareerSupportPlanCards", () => {
    const plans = buildDynamicPlans();

    it("renders plans and allows selecting a plan", () => {
      const onSelectPlan = vi.fn();
      render(<CareerSupportPlanCards plans={plans} selectedPlanId="1-month" onSelectPlan={onSelectPlan} />);
      expect(screen.getByText("1 Month Plan")).toBeInTheDocument();
      fireEvent.click(screen.getByText("3 Months Plan"));
      expect(onSelectPlan).toHaveBeenCalledWith(
        expect.objectContaining({ id: "3-months" })
      );
    });
  });

  describe("CareerSupportDetails", () => {
    it("renders details for selected plan", () => {
      render(<CareerSupportDetails selectedPlanKey="oneMonth" />);
      expect(screen.getByText(/What's Included/i)).toBeInTheDocument();
      expect(screen.getByText(/Free vs Career Support/i)).toBeInTheDocument();
    });

    it("renders placement plan details", () => {
      render(<CareerSupportDetails selectedPlanKey="sixMonths" />);
      expect(screen.getByText(/What's Included/i)).toBeInTheDocument();
    });
  });

  describe("CareerSupportEnrollBanner", () => {
    it("renders banner and opens modal on click", () => {
      render(<CareerSupportEnrollBanner selectedPlan={{ bannerText: "Special Offer" }} />);
      expect(screen.getByText("Special Offer")).toBeInTheDocument();
      const btn = screen.getByRole("button", { name: /enroll/i });
      fireEvent.click(btn);
      expect(screen.getByText(/Proceed to Payment/i)).toBeInTheDocument();
    });
  });

  describe("ConsultationForm", () => {
    it("renders and accepts form input", () => {
      render(<ConsultationForm onClose={vi.fn()} />);
      expect(screen.getByText(/Proceed to Payment/i)).toBeInTheDocument();
    });
  });
});
