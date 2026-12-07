import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";

const mockChangePassword = vi.fn();

vi.mock("../../../services/candidate/candidate-auth/candidate-change", () => ({
  changePassword: (...args) => mockChangePassword(...args),
}));

vi.mock("../UpdatePassword/SettingForgotPassword", () => ({
  default: ({ portal, onClose }) => (
    <div data-testid="setting-forgot-password" data-portal={portal}>
      <button type="button" onClick={onClose}>
        Close
      </button>
    </div>
  ),
}));

import UpdatePassword from "../UpdatePassword/UpdatePassword";

describe("UpdatePassword", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it("blocks updating password when new password matches current password", () => {
    const onSubmit = vi.fn();
    render(
      <UpdatePassword
        isOpen={true}
        portal="candidate"
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText("********"), {
      target: { value: "SamePass@123" },
    });
    fireEvent.change(screen.getByPlaceholderText("Minimum 8 characters"), {
      target: { value: "SamePass@123" },
    });
    fireEvent.change(screen.getByPlaceholderText("Confirm password"), {
      target: { value: "SamePass@123" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Update Password" }));

    expect(
      screen.getByText("New password cannot be the same as the previous password"),
    ).toBeInTheDocument();
    expect(mockChangePassword).not.toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("displays backend error when changePassword rejects password reuse", async () => {
    const serverError =
      "New password cannot be the same as the previous password";
    mockChangePassword.mockResolvedValue({
      success: false,
      data: null,
      message: serverError,
    });

    const onClose = vi.fn();
    render(
      <UpdatePassword
        isOpen={true}
        portal="candidate"
        onClose={onClose}
        onSubmit={vi.fn()}
      />,
    );

    fireEvent.change(screen.getByPlaceholderText("********"), {
      target: { value: "OldPass@123" },
    });
    fireEvent.change(screen.getByPlaceholderText("Minimum 8 characters"), {
      target: { value: "NewPass@456" },
    });
    fireEvent.change(screen.getByPlaceholderText("Confirm password"), {
      target: { value: "NewPass@456" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Update Password" }));

    await waitFor(() => {
      expect(screen.getByText(serverError)).toBeInTheDocument();
    });
    expect(onClose).not.toHaveBeenCalled();
  });

  it("forwards portal prop to SettingForgotPassword when Forgot Password is clicked", () => {
    render(
      <UpdatePassword
        isOpen={true}
        portal="candidate"
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: "Forgot Password?" }));

    expect(screen.getByTestId("setting-forgot-password")).toHaveAttribute(
      "data-portal",
      "candidate",
    );
  });
});
