import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import CandidateVerification from "../CandidateSignup/CandidateVerification";

const mocks = vi.hoisted(() => ({
  sendOtpHandler: vi.fn(),
  verifyOtpHandler: vi.fn(),
  candidateSignup: vi.fn(),
  candidateLogin: vi.fn(),
  navigate: vi.fn(),
}));

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useNavigate: () => mocks.navigate,
  };
});
vi.mock("react-hot-toast", () => ({
  default: { success: vi.fn(), error: vi.fn() },
}));
vi.mock("../../../services/constants/constantServices", () => ({
  sendOtpHandler: mocks.sendOtpHandler,
  verifyOtpHandler: mocks.verifyOtpHandler,
}));
vi.mock("../../../services/candidate/candidate-auth/candidate-authentication", () => ({
  candidateSignup: mocks.candidateSignup,
  candidateLogin: mocks.candidateLogin,
}));
vi.mock("../CandidateLogin/components/LeftPanel", () => ({
  default: ({ children }) => <div>{children}</div>,
}));

describe("candidate verification signup handoff", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    sessionStorage.clear();
    sessionStorage.setItem(
      "pendingCandidateSignup",
      JSON.stringify({
        firstName: "Asha",
        lastName: "Rao",
        email: "asha@example.com",
        password: "Strong@123",
        confirmPassword: "Strong@123",
      })
    );
    mocks.verifyOtpHandler.mockResolvedValue({ success: true });
    mocks.candidateSignup.mockResolvedValue({ success: true });
    mocks.candidateLogin.mockResolvedValue({ success: true });
  });

  it("requests candidate-only storage cleanup for the post-signup login", async () => {
    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: "/student-signup/verify",
            state: { email: "asha@example.com", fromSignup: true },
          },
        ]}
      >
        <CandidateVerification />
      </MemoryRouter>
    );

    screen.getAllByLabelText("OTP digit").forEach((input, index) => {
      fireEvent.change(input, { target: { value: String(index + 1) } });
    });
    fireEvent.click(screen.getByRole("button", { name: "Verify Email" }));

    await waitFor(() =>
      expect(mocks.candidateLogin).toHaveBeenCalledWith({
        email: "asha@example.com",
        password: "Strong@123",
        preserveUnrelatedAuthStorage: true,
      })
    );
    expect(sessionStorage.getItem("pendingCandidateSignup")).toBeNull();
  });
});
