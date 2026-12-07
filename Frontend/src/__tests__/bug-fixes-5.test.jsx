import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup, act } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const mocks = vi.hoisted(() => ({
  apiGet: vi.fn().mockResolvedValue({ data: { data: [] } }),
  apiPost: vi.fn(),
  apiPatch: vi.fn(),
  toastSuccess: vi.fn(),
  toastError: vi.fn(),
  useJobs: vi.fn(),
  useInternships: vi.fn(),
}));

vi.mock("../utils/api", () => ({
  default: {
    get: mocks.apiGet,
    post: mocks.apiPost,
    patch: mocks.apiPatch,
  },
}));

vi.mock("../utils/privateApi", () => ({
  default: {
    post: vi.fn().mockResolvedValue({}),
  },
}));

vi.mock("react-hot-toast", () => ({
  default: {
    success: mocks.toastSuccess,
    error: mocks.toastError,
  },
}));

vi.mock("../features/jobs/hooks/useJobs", () => ({
  useJobs: mocks.useJobs,
}));

vi.mock("../features/internships/hooks/useInternships", () => ({
  useInternships: mocks.useInternships,
}));

vi.mock("../hooks/useSEO", () => ({
  useSEO: vi.fn(),
}));

vi.mock("../hooks/useIntersectionObserver", () => ({
  useIntersectionObserver: () => vi.fn(),
}));

import {
  ForotPasswordHandler,
  VerifyPasswordHandler,
  resetPasswordHandler,
} from "../services/constants/constantServices";
import { getApiErrorMessage } from "../pages/auth/components/useForgotPasswordForm";
import ForgotPassword from "../pages/auth/ForgotPassword/ForgotPassword";
import SettingForgotPassword from "../pages/auth/UpdatePassword/SettingForgotPassword";
import DobPicker from "../pages/Candidate/Onboarding/Components/DobPicker";
import BasicDetails from "../pages/Candidate/Onboarding/Components/BasicDetails";
import OpportunityGrid from "../components/cards/OpportunityCard/OpportunityGrid";
import StudentOpportunityListPage from "../pages/Candidate/Internships/StudentOpportunityListPage";
import ManagedHiringList from "../pages/landing_page/managedhiring/ManagedHiringList";
import ManagedHiring from "../pages/Candidate/managedhiring/ManagedHiring";

describe("Bug #1: Forgot Password functionality", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it("normalizes email and handles error rejections in constantServices handlers", async () => {
    mocks.apiPost.mockRejectedValue(new Error("Network down"));

    const forgotRes = await ForotPasswordHandler("  TEST@Mail.COM ");
    const verifyRes = await VerifyPasswordHandler(" TEST@Mail.COM ", "123456");
    const resetRes = await resetPasswordHandler(" TEST@Mail.COM ", "Pass@123", "Pass@123");

    expect(mocks.apiPost).toHaveBeenNthCalledWith(
      1,
      "/auth/forgot-password",
      { email: "test@mail.com" },
      { suppressErrorToast: true },
    );
    expect(mocks.apiPost).toHaveBeenNthCalledWith(
      2,
      "/auth/verify-reset-otp",
      { email: "test@mail.com", otp: "123456" },
      { suppressErrorToast: true },
    );
    expect(mocks.apiPost).toHaveBeenNthCalledWith(
      3,
      "/auth/reset-password",
      {
        email: "test@mail.com",
        newPassword: "Pass@123",
        confirmPassword: "Pass@123",
      },
      { suppressErrorToast: true },
    );

    expect(forgotRes.success).toBe(false);
    expect(verifyRes.success).toBe(false);
    expect(resetRes.success).toBe(false);

    expect(getApiErrorMessage({ data: { message: "From data" } }, "Fallback")).toBe("From data");
    expect(getApiErrorMessage({ error: { message: "From error" } }, "Fallback")).toBe("From error");
    expect(getApiErrorMessage({ message: "From message" }, "Fallback")).toBe("From message");
    expect(getApiErrorMessage(null, "Fallback")).toBe("Fallback");
  });

  it("normalizes email, sends OTP on Enter, surfaces backend verify/reset errors, and resets password", async () => {
    const onClose = vi.fn();

    mocks.apiPost
      .mockResolvedValueOnce({ data: { message: "OTP sent" } })
      .mockRejectedValueOnce({
        status: 400,
        response: { data: { message: "Invalid OTP" } },
      })
      .mockResolvedValueOnce({ data: { message: "Email verified" } })
      .mockRejectedValueOnce({
        status: 400,
        response: { data: { message: "Reset token expired" } },
      })
      .mockResolvedValueOnce({ data: { message: "Password reset successfully" } });

    render(<ForgotPassword onClose={onClose} />);

    const emailInput = screen.getByLabelText(/registered email address/i);
    fireEvent.change(emailInput, { target: { value: "  User@Example.COM " } });
    fireEvent.keyDown(emailInput, { key: "Enter" });

    await waitFor(() =>
      expect(mocks.apiPost).toHaveBeenCalledWith(
        "/auth/forgot-password",
        { email: "user@example.com" },
        { suppressErrorToast: true },
      )
    );

    // Fill 6-digit OTP -> auto-verify fails with backend error message
    const firstOtp = document.getElementById("otp-0");
    fireEvent.paste(firstOtp, {
      clipboardData: { getData: () => "123456" },
    });

    await waitFor(() =>
      expect(mocks.toastError).toHaveBeenCalledWith("Invalid OTP", {
        id: "forgot-password-error",
      })
    );

    // Fix OTP and verify again
    fireEvent.paste(firstOtp, {
      clipboardData: { getData: () => "654321" },
    });

    await waitFor(() =>
      expect(mocks.apiPost).toHaveBeenCalledWith(
        "/auth/verify-reset-otp",
        { email: "user@example.com", otp: "654321" },
        { suppressErrorToast: true },
      )
    );

    await waitFor(() =>
      expect(screen.getByRole("button", { name: /verified/i })).toBeDisabled()
    );

    fireEvent.change(screen.getByLabelText("New Password"), {
      target: { value: "Strong@123" },
    });
    fireEvent.change(screen.getByLabelText("Confirm New Password"), {
      target: { value: "Strong@123" },
    });

    // First submit surfaces backend error message inline, second succeeds
    fireEvent.click(screen.getByRole("button", { name: /update password/i }));
    await waitFor(() =>
      expect(screen.getByText("Reset token expired")).toBeInTheDocument()
    );

    fireEvent.click(screen.getByRole("button", { name: /update password/i }));
    await waitFor(() => expect(onClose).toHaveBeenCalled());
  });

  it("handles send-OTP errors and allows resending OTP after cooldown", async () => {
    vi.useFakeTimers();

    mocks.apiPost
      .mockRejectedValueOnce({
        status: 404,
        response: { data: { message: "Email is not registered" } },
      })
      .mockResolvedValueOnce({ data: { message: "OTP sent" } })
      .mockResolvedValueOnce({ data: { message: "OTP resent" } });

    render(
      <MemoryRouter>
        <SettingForgotPassword onClose={vi.fn()} />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText(/registered email address/i);
    fireEvent.change(emailInput, { target: { value: "missing@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Send Otp" }));

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(screen.getByText("Email is not registered")).toBeInTheDocument();

    fireEvent.change(emailInput, { target: { value: "valid@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Send Otp" }));

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(
      screen.getByText(/we've sent a 6-digit verification code/i)
    ).toBeInTheDocument();

    // Advance 60s countdown so Resend OTP becomes active
    for (let i = 0; i < 60; i += 1) {
      await act(async () => {
        vi.advanceTimersByTime(1000);
      });
    }

    const resendBtn = screen.getByRole("button", { name: "Resend OTP" });
    fireEvent.click(resendBtn);

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(mocks.apiPost).toHaveBeenLastCalledWith(
      "/auth/forgot-password",
      { email: "valid@example.com", portal: "candidate" },
      { suppressErrorToast: true },
    );
    expect(mocks.toastSuccess).toHaveBeenCalledWith("OTP resent");
  });

  it("formats Google Sign-In errors and supports OTP keyboard navigation", async () => {
    mocks.apiPost
      .mockRejectedValueOnce({
        status: 400,
        response: {
          data: {
            message: "Password reset is not available for Google accounts",
            code: "GOOGLE_AUTH_USER",
          },
        },
      })
      .mockResolvedValueOnce({ data: { message: "OTP sent" } });

    render(<ForgotPassword portal="candidate" onClose={vi.fn()} />);

    const emailInput = screen.getByLabelText(/registered email address/i);
    fireEvent.change(emailInput, { target: { value: "guser@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Send Otp" }));

    await waitFor(() =>
      expect(
        screen.getByText(
          "Password reset is not available for Google accounts. Please log in using Continue with Google.",
        ),
      ).toBeInTheDocument(),
    );

    fireEvent.change(emailInput, { target: { value: "normal@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: "Send Otp" }));

    await waitFor(() => expect(document.getElementById("otp-0")).toBeInTheDocument());

    const otp0 = document.getElementById("otp-0");
    const otp1 = document.getElementById("otp-1");
    fireEvent.change(otp0, { target: { value: "1" } });
    fireEvent.change(otp1, { target: { value: "2" } });
    fireEvent.keyDown(otp1, { key: "ArrowLeft" });
    fireEvent.keyDown(otp0, { key: "ArrowRight" });
    fireEvent.keyDown(otp1, { key: "Backspace" });
    fireEvent.keyDown(otp1, { key: "Backspace" });

    expect(otp0.value).toBe("");
    expect(otp1.value).toBe("");
  });
});

describe("Bug #2: Date of Birth calendar valid past dates", () => {
  afterEach(() => {
    cleanup();
  });

  it("allows selecting valid past dates before 1970 and handles year/month view", () => {
    const onChange = vi.fn();

    render(
      <BasicDetails
        formData={{
          firstName: "Asha",
          lastName: "Rao",
          email: "asha@example.com",
          gender: "Female",
          contactNumber: "9876543210",
          whatsappNumber: "9876543210",
          sameAsContact: false,
          dob: "1965-05-15",
        }}
        errors={{}}
        onChange={onChange}
        onSameAsContactChange={vi.fn()}
      />
    );

    const trigger = screen.getByRole("button", { name: /15 May 1965/i });
    fireEvent.click(trigger);

    // Switch to year/month selector, pick year 1960 & March
    fireEvent.click(screen.getByRole("button", { name: /May, 1965/i }));
    fireEvent.click(screen.getByRole("button", { name: "1960" }));
    fireEvent.click(screen.getByRole("button", { name: "Mar" }));

    const day15 = screen.getByRole("button", { name: "15" });
    expect(day15).not.toBeDisabled();
    fireEvent.click(day15);
    expect(onChange).toHaveBeenCalledWith({
      target: { name: "dob", value: "1960-03-15" },
    });
  });

  it("parses ISO timestamp bounds and prevents navigating into disabled months", () => {
    const onChange = vi.fn();

    render(
      <DobPicker
        name="dob"
        value="2005-06-10"
        onChange={onChange}
        min="1950-01-01T00:00:00.000Z"
        max="2005-06-20T12:30:00.000Z"
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /10 June 2005/i }));

    expect(screen.getByRole("button", { name: "10" })).not.toBeDisabled();
    expect(screen.getByRole("button", { name: "20" })).not.toBeDisabled();
    expect(screen.getByRole("button", { name: "21" })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Next month" }));
    expect(screen.getByText(/June, 2005/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Previous month" }));
    expect(screen.getByText(/May, 2005/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "25" })).not.toBeDisabled();

    // Close with Escape
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("button", { name: "25" })).not.toBeInTheDocument();
  });
});

describe("Bugs #3, #4, #5: Loading state instead of empty state while fetching", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it("shows loading indicator instead of empty state in OpportunityGrid and StudentOpportunityListPage", () => {
    const { rerender } = render(
      <MemoryRouter>
        <OpportunityGrid
          items={[]}
          type="internship"
          isLoading={true}
          emptyTitle="No internships found"
          loadingText="Loading internships..."
        />
      </MemoryRouter>
    );

    expect(
      document.querySelector('[aria-label="Loading opportunities"]')
    ).toBeInTheDocument();
    expect(screen.queryByText("No internships found")).not.toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <StudentOpportunityListPage
          seo={{ title: "Jobs" }}
          heroTitle="Jobs"
          heroSubtitle="Find jobs"
          type="job"
          items={[]}
          isLoading={true}
          emptyTitle="No jobs found"
          loadingText="Loading jobs..."
        />
      </MemoryRouter>
    );

    expect(
      document.querySelector('[aria-label="Loading opportunities"]')
    ).toBeInTheDocument();
    expect(screen.queryByText("No jobs found")).not.toBeInTheDocument();
  });

  it("shows loading state and filters loaded Premium Opportunities in ManagedHiringList and ManagedHiring", () => {
    mocks.useJobs.mockReturnValue({ allJobs: [], isLoading: true, error: null });
    mocks.useInternships.mockReturnValue({ allInternships: [], isLoading: true, error: null });

    const { rerender } = render(
      <MemoryRouter>
        <ManagedHiringList />
      </MemoryRouter>
    );

    expect(
      screen.getByText("Loading premium opportunities...")
    ).toBeInTheDocument();
    expect(
      screen.queryByText("No managed opportunities found")
    ).not.toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <ManagedHiring />
      </MemoryRouter>
    );

    expect(
      document.querySelector('[aria-label="Loading opportunities"]')
    ).toBeInTheDocument();
    expect(
      screen.queryByText("No managed opportunities found")
    ).not.toBeInTheDocument();

    // Loaded state with managed opportunities + tab filtering
    mocks.useJobs.mockReturnValue({
      allJobs: [
        {
          _id: "j-1",
          title: "Cloud Engineer",
          company: "Hireshala",
          location: "Pune",
          workMode: "Remote",
          isManaged: true,
        },
      ],
      isLoading: false,
      error: null,
    });
    mocks.useInternships.mockReturnValue({
      allInternships: [
        {
          _id: "i-1",
          title: "Frontend Intern",
          company: "Hireshala",
          location: "Indore",
          workMode: "Hybrid",
          isManaged: true,
        },
      ],
      isLoading: false,
      error: null,
    });

    rerender(
      <MemoryRouter>
        <ManagedHiringList />
      </MemoryRouter>
    );

    expect(screen.getAllByText("Cloud Engineer").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Frontend Intern").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: "Remote" }));
    expect(screen.getAllByText("Cloud Engineer").length).toBeGreaterThan(0);
    expect(screen.queryByText("Frontend Intern")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "All Internships" }));
    expect(screen.getAllByText("Frontend Intern").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: "All Jobs" }));
    expect(screen.getAllByText("Cloud Engineer").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: "Hybrid" }));
    expect(screen.getAllByText("Frontend Intern").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: "All" }));
    fireEvent.change(screen.getByPlaceholderText(/search/i), {
      target: { value: "Cloud" },
    });
    expect(screen.getAllByText("Cloud Engineer").length).toBeGreaterThan(0);
    expect(screen.queryByText("Frontend Intern")).not.toBeInTheDocument();
  });
});
