import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const mockGetCandidateProfile = vi.fn();
const mockSendEmailOtp = vi.fn();
const mockVerifyEmailOtp = vi.fn();
const mockChangeEmail = vi.fn();

vi.mock("../../../../services/candidate/candidateServices.js", () => ({
  updateCandidatePersonal: vi.fn(),
  getCandidateProfile: (...args) => mockGetCandidateProfile(...args),
  lookupCandidatePincode: vi.fn(),
}));

vi.mock("../../../../services/candidate/candidate-auth/candidate-change", () => ({
  sendEmailOtp: (...args) => mockSendEmailOtp(...args),
  verifyEmailOtp: (...args) => mockVerifyEmailOtp(...args),
  changeEmail: (...args) => mockChangeEmail(...args),
}));

vi.mock("react-hot-toast", () => ({
  default: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }),
}));

import PersonalInfo from "../steps/PersonalInfo";

describe("PersonalInfo Change Email action", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    mockGetCandidateProfile.mockResolvedValue({
      success: true,
      data: {
        data: {
          firstName: "Asha",
          lastName: "Rao",
          email: "studentgoogle@gmail.com",
          personal: {},
        },
      },
    });
    mockSendEmailOtp.mockResolvedValue({ success: true, data: {} });
    mockVerifyEmailOtp.mockResolvedValue({ success: true, data: {} });
    mockChangeEmail.mockResolvedValue({ success: true, data: {} });
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it("opens UpdateEmail modal from PersonalInfo and updates the email input on completion", async () => {
    render(
      <MemoryRouter>
        <PersonalInfo />
      </MemoryRouter>,
    );

    const emailInput = await screen.findByPlaceholderText("abc@gmail.com");
    await waitFor(() => {
      expect(emailInput).toHaveValue("studentgoogle@gmail.com");
    });
    expect(emailInput).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Change Email" }));
    expect(
      screen.getByRole("heading", { name: "UPDATE E-MAIL ID" }),
    ).toBeInTheDocument();

    const currentEmailSection = screen
      .getByLabelText("CURRENT E-MAIL ID")
      .closest("div");
    fireEvent.click(
      within(currentEmailSection).getByRole("button", { name: "Send OTP" }),
    );
    await waitFor(() => expect(mockSendEmailOtp).toHaveBeenCalled());

    for (let digit = 1; digit <= 6; digit += 1) {
      fireEvent.change(screen.getByLabelText(`OTP digit ${digit}`), {
        target: { value: String(digit) },
      });
    }
    fireEvent.click(screen.getByRole("button", { name: "Verify E-mail Id" }));
    await waitFor(() =>
      expect(screen.getByText("Current e-mail verified.")).toBeInTheDocument(),
    );

    fireEvent.change(screen.getByLabelText("NEW E-MAIL ID"), {
      target: { value: "studentmail@gmail.com" },
    });
    const newEmailSection = screen
      .getByLabelText("NEW E-MAIL ID")
      .closest("div");
    fireEvent.click(
      within(newEmailSection).getByRole("button", { name: "Send OTP" }),
    );
    await waitFor(() =>
      expect(mockSendEmailOtp).toHaveBeenCalledWith({
        email: "studentmail@gmail.com",
        purpose: "CHANGE_EMAIL",
      }),
    );

    for (let digit = 1; digit <= 6; digit += 1) {
      fireEvent.change(screen.getByLabelText(`OTP digit ${digit}`), {
        target: { value: String(digit) },
      });
    }
    fireEvent.click(screen.getByRole("button", { name: "Verify OTP" }));
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "UPDATE E-MAIL ID" })).toBeEnabled(),
    );

    fireEvent.click(screen.getByRole("button", { name: "UPDATE E-MAIL ID" }));

    await waitFor(() => {
      expect(emailInput).toHaveValue("studentmail@gmail.com");
    });
  });
});
