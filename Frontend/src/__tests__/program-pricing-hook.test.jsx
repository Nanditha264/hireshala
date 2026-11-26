import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../services/programPricing.service", () => ({
  getPublicProgramPricing: vi.fn(),
}));

import useProgramPricing from "../hooks/useProgramPricing";
import { getPublicProgramPricing } from "../services/programPricing.service";

describe("useProgramPricing", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("loads keyed pricing records and refreshes without losing cached data on failure", async () => {
    getPublicProgramPricing.mockResolvedValueOnce([
      { key: "CAREER_GUIDANCE", plans: { monthly: { price: 349 } } },
      { name: "Ignored record" },
    ]);

    const { result } = renderHook(() => useProgramPricing());
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.careerSupport.plans.monthly.price).toBe(349);
    expect(result.current.internshipProgram).toBeNull();

    getPublicProgramPricing.mockRejectedValueOnce(new Error("offline"));
    let refreshed;
    await act(async () => {
      refreshed = await result.current.refresh();
    });
    expect(refreshed.CAREER_GUIDANCE.plans.monthly.price).toBe(349);
    expect(console.error).toHaveBeenCalledWith(
      "Failed to load program pricing:",
      expect.any(Error),
    );
  });
});
