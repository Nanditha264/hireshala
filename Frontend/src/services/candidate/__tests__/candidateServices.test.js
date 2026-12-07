import { beforeEach, describe, expect, it, vi } from "vitest";
import PrivateApi from "../../../utils/privateApi";
import { getCandidateProfile } from "../candidateServices";

vi.mock("../../../utils/privateApi", () => ({
  default: { get: vi.fn() },
}));

describe("getCandidateProfile", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("reads the profile endpoint without writing candidate identity to localStorage", async () => {
    localStorage.setItem("candidate-firstName", "Stale");
    localStorage.setItem("candidate-unique-id", "STALE-ID");
    PrivateApi.get.mockResolvedValue({
      data: {
        data: {
          firstName: "Fresh",
          studentId: "STUDENT-123",
        },
      },
    });

    const result = await getCandidateProfile();

    expect(PrivateApi.get).toHaveBeenCalledWith("/candidate/profile");
    expect(result.success).toBe(true);
    expect(localStorage.getItem("candidate-firstName")).toBe("Stale");
    expect(localStorage.getItem("candidate-unique-id")).toBe("STALE-ID");
  });
});
