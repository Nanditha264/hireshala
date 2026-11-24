import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";

const mockNavigate = vi.fn();
vi.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
}));

vi.mock("../services/candidate/careerGuidanceApi", () => ({
  createConsultationDetails: vi.fn(),
  createPaymentOrder: vi.fn(),
  verifyPayment: vi.fn(),
}));

vi.mock("../utils/helper/loadRazorpay", () => ({
  loadRazorpay: vi.fn(() => Promise.resolve(true)),
}));

import ConsultationForm from "../pages/Candidate/CareerGuidance/Components/ConsultationForm";
import { createConsultationDetails, createPaymentOrder } from "../services/candidate/careerGuidanceApi";

describe("ConsultationForm full coverage", () => {
  beforeEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it("handles form inputs, validation errors, and submission", async () => {
    render(<ConsultationForm selectedPlan={{ id: "1-month", price: "₹199" }} />);

    const submitBtn = screen.getByRole("button", { name: /proceed to payment/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText(/full name is required/i)).toBeInTheDocument();

    const nameInput = screen.getByPlaceholderText("Harsh Kanojiya");
    const phoneInput = screen.getByPlaceholderText("9876543210");
    const emailInput = screen.getByPlaceholderText("harsh.kanojiya@example.com");
    const goalsInput = screen.getByPlaceholderText(/guidance on skills/i);

    fireEvent.change(nameInput, { target: { name: "fullName", value: "John Doe" } });
    fireEvent.change(phoneInput, { target: { name: "mobile", value: "9876543210" } });
    fireEvent.change(emailInput, { target: { name: "email", value: "john@example.com" } });
    fireEvent.change(goalsInput, { target: { name: "goals", value: "Looking for career transition advice." } });

    createConsultationDetails.mockResolvedValue({
      status: "success",
      data: { _id: "c123" },
    });

    createPaymentOrder.mockResolvedValue({
      status: "success",
      data: { order: { id: "order_123", amount: 19900, currency: "INR", key: "rzp_test" } },
    });

    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(createConsultationDetails).toHaveBeenCalled();
    });
  });

  it("handles invalid email and mobile inputs properly", () => {
    render(<ConsultationForm />);
    const phoneInput = screen.getByPlaceholderText("9876543210");
    const emailInput = screen.getByPlaceholderText("harsh.kanojiya@example.com");

    fireEvent.change(phoneInput, { target: { name: "mobile", value: "123" } });
    expect(phoneInput.value).toBe("");

    fireEvent.change(emailInput, { target: { name: "email", value: "invalid-email" } });
    const submitBtn = screen.getByRole("button", { name: /proceed to payment/i });
    fireEvent.click(submitBtn);

    expect(screen.getByText(/valid email address/i)).toBeInTheDocument();
  });
});
