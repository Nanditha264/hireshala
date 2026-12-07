import { describe, it, expect, vi, beforeEach } from "vitest";
import API from "../../../utils/api";
import {
  ForotPasswordHandler,
  VerifyPasswordHandler,
  resetPasswordHandler,
} from "../constantServices";

vi.mock("../../../utils/api", () => ({
  default: { post: vi.fn(), patch: vi.fn() },
}));

describe("constantServices password reset handlers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("includes portal in forgot-password, verify-reset-otp, and reset-password payloads when provided", async () => {
    API.post.mockResolvedValue({ data: { success: true, message: "OK" } });

    await ForotPasswordHandler("user@example.com", "candidate");
    expect(API.post).toHaveBeenNthCalledWith(
      1,
      "/auth/forgot-password",
      { email: "user@example.com", portal: "candidate" },
      { suppressErrorToast: true },
    );

    await VerifyPasswordHandler("user@example.com", "123456", "candidate");
    expect(API.post).toHaveBeenNthCalledWith(
      2,
      "/auth/verify-reset-otp",
      { email: "user@example.com", otp: "123456", portal: "candidate" },
      { suppressErrorToast: true },
    );

    await resetPasswordHandler(
      "user@example.com",
      "NewPass@123",
      "NewPass@123",
      "candidate",
    );
    expect(API.post).toHaveBeenNthCalledWith(
      3,
      "/auth/reset-password",
      {
        email: "user@example.com",
        newPassword: "NewPass@123",
        confirmPassword: "NewPass@123",
        portal: "candidate",
      },
      { suppressErrorToast: true },
    );
  });

  it("omits portal when not passed and preserves backend error message on failure", async () => {
    API.post.mockRejectedValue({
      status: 400,
      response: {
        data: {
          message: "New password cannot be the same as the previous password",
          code: "SAME_AS_PREVIOUS_PASSWORD",
        },
      },
    });

    const result = await resetPasswordHandler(
      "user@example.com",
      "OldPass@123",
      "OldPass@123",
    );

    expect(API.post).toHaveBeenCalledWith(
      "/auth/reset-password",
      {
        email: "user@example.com",
        newPassword: "OldPass@123",
        confirmPassword: "OldPass@123",
      },
      { suppressErrorToast: true },
    );
    expect(result.success).toBe(false);
    expect(result.message).toBe(
      "New password cannot be the same as the previous password",
    );
  });
});
