import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, cleanup } from "@testing-library/react";

const mockGetCurrentUser = vi.fn();

vi.mock("../../../../services/candidate/candidate-auth/candidate-change", () => ({
  getCurrentUser: () => mockGetCurrentUser(),
  sendEmailOtp: vi.fn(),
  verifyEmailOtp: vi.fn(),
  changeEmail: vi.fn(),
  changePassword: vi.fn(),
}));

import Settings from "../Settings";

describe("Candidate Settings for Google Sign-In accounts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it("disables password changes and explains why for Google-authenticated users", async () => {
    mockGetCurrentUser.mockResolvedValue({
      success: true,
      data: {
        name: "Google Student",
        email: "student@gmail.com",
        authProvider: "google",
        hasPassword: false,
      },
    });

    render(<Settings />);

    await waitFor(() => {
      expect(screen.getByText("Google Sign-In")).toBeInTheDocument();
    });

    expect(
      screen.getByText(
        /Password reset is unavailable because this account uses Google Sign-In/i,
      ),
    ).toBeInTheDocument();

    const btn = screen.getByRole("button", { name: "Managed by Google" });
    expect(btn).toBeDisabled();
  });

  it("allows password changes for local email/password users", async () => {
    mockGetCurrentUser.mockResolvedValue({
      success: true,
      data: {
        name: "Local Student",
        email: "student@example.com",
        authProvider: "local",
        hasPassword: true,
      },
    });

    render(<Settings />);

    await waitFor(() => {
      expect(screen.getByText("Protected")).toBeInTheDocument();
    });

    const btn = screen.getByRole("button", { name: "Change Password" });
    expect(btn).toBeEnabled();
  });
});
