import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
}));

vi.mock("../hooks/useProgramPricing", () => ({
  default: () => ({
    premiumOpportunity: {
      price: 249,
      description: "Custom admin premium opportunity text",
    },
    careerSupport: {
      description: "Custom admin career support overview",
      plans: {
        oneMonth: { price: 149 },
        threeMonths: { price: 399 },
      },
    },
  }),
}));

vi.mock("../utils/helper/loadRazorpay", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    loadRazorpay: vi.fn(),
  };
});

vi.mock("../services/student/premiumOpportunity.service", () => ({
  getPremiumOpportunityQuote: vi.fn().mockResolvedValue({
    data: { success: true, data: { amount: 199 } },
  }),
  createPremiumOpportunityOrder: vi.fn(),
  verifyPremiumOpportunityPayment: vi.fn(),
}));

import ForCandidates from "../pages/landing_page/Home/components/Forcandidates";
import PremiumApplyModal from "../pages/Candidate/managedhiring/PremiumApplyModal";
import { loadRazorpay } from "../utils/helper/loadRazorpay";
import { createPremiumOpportunityOrder } from "../services/student/premiumOpportunity.service";

describe("ForCandidates component", () => {
  beforeEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it("renders 3 candidate support cards with dynamic pricing and descriptions", () => {
    render(<ForCandidates />);

    expect(screen.getByText("For Candidates")).toBeInTheDocument();
    expect(screen.getByText("Choose the support you need.")).toBeInTheDocument();

    // Card 1 Free
    expect(screen.getByText("Job & Internship Marketplace")).toBeInTheDocument();
    expect(screen.getByText("FREE")).toBeInTheDocument();

    // Card 2 Premium Opportunities with dynamic price and desc
    expect(screen.getByText("Premium Opportunities")).toBeInTheDocument();
    expect(screen.getByText("₹249")).toBeInTheDocument();
    expect(screen.getByText("Custom admin premium opportunity text")).toBeInTheDocument();

    // Card 3 Career Support with lowest dynamic plan price
    expect(screen.getByText("Career Support")).toBeInTheDocument();
    expect(screen.getByText("Starting at just ₹149")).toBeInTheDocument();
    expect(screen.getByText("Custom admin career support overview")).toBeInTheDocument();
  });
});

describe("PremiumApplyModal", () => {
  beforeEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it("renders nothing when closed", () => {
    const { container } = render(
      <PremiumApplyModal isOpen={false} onClose={vi.fn()} opportunity={null} />
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("renders opportunity details and handles close callbacks", () => {
    const onClose = vi.fn();

    render(
      <PremiumApplyModal
        isOpen
        onClose={onClose}
        opportunityId="opp_1"
        opportunityTitle="Data Analyst"
        companyName="Acme Corp"
        opportunityType="JOB"
      />
    );

    expect(screen.getByText("Apply for Premium Opportunity")).toBeInTheDocument();
    expect(screen.getByText("Acme Corp")).toBeInTheDocument();

    const closeBtn = screen.getByRole("button", { name: /close modal/i });
    fireEvent.click(closeBtn);
    expect(onClose).toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: /dismiss backdrop/i }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("handles proceed to pay button click", async () => {
    createPremiumOpportunityOrder.mockResolvedValueOnce({
      data: { success: true, data: { id: "order_prem_1", amount: 199, keyId: "rzp_test_123" } },
    });
    loadRazorpay.mockResolvedValueOnce(false);

    render(
      <PremiumApplyModal
        isOpen
        onClose={vi.fn()}
        opportunityId="opp_1"
        opportunityTitle="Data Analyst"
        opportunityType="JOB"
      />
    );

    const payBtn = await screen.findByRole("button", { name: /proceed to pay/i });
    await waitFor(() => {
      expect(payBtn).not.toBeDisabled();
    });
    fireEvent.click(payBtn);

    await waitFor(() => {
      expect(loadRazorpay).toHaveBeenCalled();
    });
  });
});
