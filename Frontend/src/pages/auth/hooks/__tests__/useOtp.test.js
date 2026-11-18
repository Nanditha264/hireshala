import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { useOtp } from "../useOtp";

describe("useOtp", () => {
  it("starts the resend countdown at the configured value", () => {
    const { result } = renderHook(() =>
      useOtp({ initialExpiry: 300, initialResend: 60 })
    );

    expect(result.current.resendCountdown).toBe(60);
  });

  it("exposes formatted remaining time", () => {
    const { result } = renderHook(() => useOtp());
    expect(result.current.formatTime(75)).toBe("01:15");
  });
});
