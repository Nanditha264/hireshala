import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
}));

vi.mock("../hooks/usePostingQuota", () => ({
  default: () => ({
    total: 5,
    used: 2,
    remaining: 3,
    paidPrice: "₹2,999",
  }),
}));

vi.mock("../hooks/useProgramPricing", () => ({
  default: () => ({
    paidJobPost: { price: 2900 },
  }),
}));

import FormFooter from "../pages/recruiter/PostOpportunity/components/FormFooter";
import PublishingPlanModal from "../pages/recruiter/PostOpportunity/components/PublishingPlanModal";

describe("FormFooter", () => {
  beforeEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it("renders Free Plan summary and handles draft and submit", () => {
    const onSaveDraft = vi.fn();
    const onCancel = vi.fn();

    render(
      <FormFooter
        opportunityType="Job"
        postingPlan="free"
        onSaveDraft={onSaveDraft}
        onCancel={onCancel}
      />
    );

    expect(screen.getByText("Summary Details")).toBeInTheDocument();
    expect(screen.getByText("Ready to Publish")).toBeInTheDocument();
    expect(screen.getByText("Free Plan")).toBeInTheDocument();
    expect(screen.getByText("100% Free")).toBeInTheDocument();
    expect(screen.getByText("Publish Job")).toBeInTheDocument();

    const saveDraftBtn = screen.getByRole("button", { name: /save as draft/i });
    fireEvent.click(saveDraftBtn);
    expect(onSaveDraft).toHaveBeenCalled();

    const cancelBtn = screen.getByRole("button", { name: /cancel/i });
    fireEvent.click(cancelBtn);
    expect(onCancel).toHaveBeenCalled();
  });

  it("renders Starter Plan summary for Internship with dynamic price and handles default cancel", () => {
    render(
      <FormFooter
        opportunityType="Internship"
        postingPlan="premium"
      />
    );

    expect(screen.getByText("Internship")).toBeInTheDocument();
    expect(screen.getByText("Starter (Per Job Post)")).toBeInTheDocument();
    expect(screen.getByText("Pay & Publish Internship")).toBeInTheDocument();
    expect(screen.getByText("₹2,900")).toBeInTheDocument();

    const cancelBtn = screen.getByRole("button", { name: /cancel/i });
    fireEvent.click(cancelBtn);
    expect(mockNavigate).toHaveBeenCalledWith("/recruiter/jobs");
  });

  it("handles loading states during submission and saving draft", () => {
    render(
      <FormFooter
        opportunityType="Job"
        postingPlan="free"
        isSavingDraft
        isSubmitting
        onSaveDraft={vi.fn()}
      />
    );

    expect(screen.getByText("Saving Draft...")).toBeInTheDocument();
    expect(screen.getByText("Publishing...")).toBeInTheDocument();
  });
});

describe("PublishingPlanModal", () => {
  beforeEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it("renders nothing when closed", () => {
    const { container } = render(
      <PublishingPlanModal isOpen={false} onClose={vi.fn()} onSelectPlan={vi.fn()} />
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("renders plan choices when open and selects Starter plan", () => {
    const onClose = vi.fn();
    const onSelectPlan = vi.fn();

    render(
      <PublishingPlanModal
        isOpen
        onClose={onClose}
        onSelectPlan={onSelectPlan}
        opportunityType="job"
        selectedPlan="starter"
      />
    );

    expect(screen.getByText("Publishing Options")).toBeInTheDocument();
    expect(screen.getAllByText("Free Plan").length).toBeGreaterThan(0);

    const starterBtn = screen.getByRole("button", { name: /choose per job post/i });
    fireEvent.click(starterBtn);
    expect(onSelectPlan).toHaveBeenCalledWith("premium");

    const closeBtn = screen.getByRole("button", { name: /close modal/i });
    fireEvent.click(closeBtn);
    expect(onClose).toHaveBeenCalled();
  });

  it("disables free plan when monthly quota is exhausted", () => {
    const onSelectPlan = vi.fn();

    render(
      <PublishingPlanModal
        isOpen
        onClose={vi.fn()}
        onSelectPlan={onSelectPlan}
        freeLimit={5}
        usedCount={5}
        remainingCount={0}
      />
    );

    expect(screen.getAllByText(/Free Limit Reached/i).length).toBeGreaterThan(0);
  });
});
