import "@testing-library/jest-dom/vitest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";

import UpdateEmail from "../pages/auth/UpdateEmail/UpdateEmail";

const createProps = (overrides = {}) => ({
  isOpen: true,
  onClose: vi.fn(),
  currentUserEmail: "current@example.com",
  onSendOtp: vi.fn().mockResolvedValue(undefined),
  onVerifyOtp: vi.fn().mockResolvedValue(true),
  onSendNewOtp: vi.fn().mockResolvedValue(undefined),
  onVerifyNewOtp: vi.fn().mockResolvedValue(true),
  onSubmit: vi.fn().mockResolvedValue(undefined),
  ...overrides,
});

const renderModal = (props) => render(<UpdateEmail {...props} />);

const getCurrentEmailSection = () =>
  screen.getByLabelText("CURRENT E-MAIL ID").closest("div");

const getNewEmailSection = () =>
  screen.getByLabelText("NEW E-MAIL ID").closest("div");

const sendOtp = async () => {
  await act(async () => {
    fireEvent.click(
      within(getCurrentEmailSection()).getByRole("button", { name: "Send OTP" })
    );
    await Promise.resolve();
  });
};

const verifyCurrentEmail = async () => {
  await sendOtp();

  for (let digit = 1; digit <= 6; digit += 1) {
    fireEvent.change(screen.getByLabelText(`OTP digit ${digit}`), {
      target: { value: String(digit) },
    });
  }

  await act(async () => {
    fireEvent.click(screen.getByRole("button", { name: "Verify E-mail Id" }));
    await Promise.resolve();
  });
};

const verifyNewEmail = async () => {
  fireEvent.click(
    within(getNewEmailSection()).getByRole("button", { name: "Send OTP" })
  );

  await screen.findByLabelText("OTP digit 1");
  for (let digit = 1; digit <= 6; digit += 1) {
    fireEvent.change(screen.getByLabelText(`OTP digit ${digit}`), {
      target: { value: String(digit) },
    });
  }

  fireEvent.click(screen.getByRole("button", { name: "Verify OTP" }));
  await waitFor(() => {
    expect(screen.getByRole("button", { name: "UPDATE E-MAIL ID" })).toBeEnabled();
  });
};

const submitForm = async () => {
  fireEvent.submit(
    screen.getByRole("button", { name: "UPDATE E-MAIL ID" }).closest("form")
  );
};

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.clearAllMocks();
  vi.restoreAllMocks();
});

describe("UpdateEmail", () => {
  it("enables sending on open and starts cooldown only after a successful send", async () => {
    vi.useFakeTimers();
    renderModal(createProps());

    expect(
      within(getCurrentEmailSection()).getByRole("button", { name: "Send OTP" })
    ).toBeEnabled();
    expect(screen.getByLabelText("OTP digit 1")).toBeDisabled();

    await sendOtp();

    const cooldownButton = screen.getByRole("button", {
      name: "Resend OTP in 01:00",
    });
    expect(cooldownButton).toBeDisabled();
    expect(screen.getByLabelText("OTP digit 1")).toBeEnabled();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(60_000);
    });

    expect(screen.getByRole("button", { name: "Resend OTP" })).toBeEnabled();
  });

  it("does not start cooldown when sending fails", async () => {
    const onSendOtp = vi.fn().mockRejectedValue(new Error("Network error"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    renderModal(createProps({ onSendOtp }));

    await sendOtp();

    await waitFor(() => {
      expect(
        within(getCurrentEmailSection()).getByRole("button", { name: "Send OTP" })
      ).toBeEnabled();
    });
    expect(screen.getByLabelText("OTP digit 1")).toBeDisabled();
  });

  it("resets the OTP flow when the modal closes", async () => {
    vi.useFakeTimers();
    const props = createProps();
    const { rerender } = renderModal(props);
    await verifyCurrentEmail();
    fireEvent.change(screen.getByLabelText("NEW E-MAIL ID"), {
      target: { value: "new@example.com" },
    });
    await act(async () => {
      fireEvent.click(
        within(getNewEmailSection()).getByRole("button", { name: "Send OTP" })
      );
      await Promise.resolve();
    });
    expect(
      screen.getByRole("button", { name: "Resend OTP in 01:00" })
    ).toBeDisabled();

    rerender(<UpdateEmail {...props} isOpen={false} />);
    rerender(<UpdateEmail {...props} isOpen />);

    expect(
      within(getCurrentEmailSection()).getByRole("button", { name: "Send OTP" })
    ).toBeEnabled();
    expect(
      within(getNewEmailSection()).getByRole("button", { name: "Send OTP" })
    ).toBeDisabled();
    expect(screen.queryByText(/Resend OTP in/)).not.toBeInTheDocument();
    expect(screen.getByLabelText("OTP digit 1")).toBeDisabled();
    expect(screen.getByLabelText("OTP digit 1")).toHaveValue("");
    expect(screen.getByLabelText("NEW E-MAIL ID")).toBeDisabled();
    expect(screen.getByLabelText("NEW E-MAIL ID")).toHaveValue("");
    expect(screen.getByRole("button", { name: "UPDATE E-MAIL ID" })).toBeDisabled();
  });

  it("blocks submit until OTP verification and a valid new email", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    renderModal(createProps({ onSubmit }));

    await submitForm();
    expect(
      screen.getByText("Please verify your current e-mail id first.")
    ).toBeInTheDocument();

    await verifyCurrentEmail();
    fireEvent.change(screen.getByLabelText("NEW E-MAIL ID"), {
      target: { value: "invalid-email" },
    });
    expect(screen.getByRole("button", { name: "UPDATE E-MAIL ID" })).toBeDisabled();
    await submitForm();

    expect(screen.getByText("Please enter a valid e-mail id.")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("verifies the new email in the modal before saving", async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    const onSendNewOtp = vi.fn().mockResolvedValue(undefined);
    const onVerifyNewOtp = vi.fn().mockResolvedValue(true);
    renderModal(createProps({ onSubmit, onSendNewOtp, onVerifyNewOtp }));
    await verifyCurrentEmail();
    fireEvent.change(screen.getByLabelText("NEW E-MAIL ID"), {
      target: { value: "new@example.com" },
    });
    await verifyNewEmail();

    fireEvent.click(screen.getByRole("button", { name: "UPDATE E-MAIL ID" }));

    expect(onSendNewOtp).toHaveBeenCalledWith("new@example.com");
    expect(onVerifyNewOtp).toHaveBeenCalledWith({
      email: "new@example.com",
      otp: "123456",
    });
    expect(onSubmit).toHaveBeenCalledWith({
      currentEmail: "current@example.com",
      newEmail: "new@example.com",
    });
  });

  it("shows the error when submit fails", async () => {
    const onSubmit = vi
      .fn()
      .mockRejectedValue(new Error("Email update failed"));
    renderModal(createProps({ onSubmit }));
    await verifyCurrentEmail();
    fireEvent.change(screen.getByLabelText("NEW E-MAIL ID"), {
      target: { value: "new@example.com" },
    });
    await verifyNewEmail();

    await submitForm();

    expect(await screen.findByText("Email update failed")).toBeInTheDocument();
  });
});
