import { describe, it, expect, vi, beforeEach } from "vitest";
import PrivateApi from "../../../utils/privateApi";
import {
  getCorporateLaunchpadEnrollments,
  getCorporateLaunchpadEnrollmentStats,
  getCorporateLaunchpadEnrollmentProfile,
} from "../corporate-launchpad-enrollments";

vi.mock("../../../utils/privateApi", () => ({
  default: {
    get: vi.fn(),
  },
}));

describe("corporate-launchpad-enrollments service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("getCorporateLaunchpadEnrollments", () => {
    it("fetches enrollments successfully", async () => {
      PrivateApi.get.mockResolvedValueOnce({
        data: {
          success: true,
          data: [{ enrollmentId: "HLCP001" }],
          pagination: { total: 1, totalPages: 1 },
        },
      });

      const res = await getCorporateLaunchpadEnrollments({ page: 1, limit: 10 });
      expect(PrivateApi.get).toHaveBeenCalledWith(
        "/admin/enrollment-management/corporate-launchpad",
        { params: { page: 1, limit: 10 }, skipToast: true }
      );
      expect(res.success).toBe(true);
      expect(res.data.data).toHaveLength(1);
    });

    it("handles error response gracefully", async () => {
      PrivateApi.get.mockRejectedValueOnce(new Error("Network error"));
      const res = await getCorporateLaunchpadEnrollments();
      expect(res.success).toBe(false);
      expect(res.message).toBe("Network error");
    });
  });

  describe("getCorporateLaunchpadEnrollmentStats", () => {
    it("fetches stats successfully", async () => {
      PrivateApi.get.mockResolvedValueOnce({
        data: {
          success: true,
          data: {
            totalCandidates: 10,
            pendingLaunchpad: 2,
            ongoingLaunchpad: 5,
            completedLaunchpad: 3,
          },
        },
      });

      const res = await getCorporateLaunchpadEnrollmentStats();
      expect(PrivateApi.get).toHaveBeenCalledWith(
        "/admin/enrollment-management/corporate-launchpad/stats",
        { skipToast: true }
      );
      expect(res.success).toBe(true);
    });

    it("handles error response gracefully", async () => {
      PrivateApi.get.mockRejectedValueOnce(new Error("Stats fetch failed"));
      const res = await getCorporateLaunchpadEnrollmentStats();
      expect(res.success).toBe(false);
    });
  });

  describe("getCorporateLaunchpadEnrollmentProfile", () => {
    it("fetches enrollment profile successfully", async () => {
      PrivateApi.get.mockResolvedValueOnce({
        data: {
          success: true,
          data: { enrollmentId: "HLCP001", status: "PENDING" },
        },
      });

      const res = await getCorporateLaunchpadEnrollmentProfile("HLCP001");
      expect(PrivateApi.get).toHaveBeenCalledWith(
        "/admin/enrollment-management/corporate-launchpad/HLCP001",
        { skipToast: true }
      );
      expect(res.success).toBe(true);
    });

    it("handles error response gracefully", async () => {
      PrivateApi.get.mockRejectedValueOnce(new Error("Profile not found"));
      const res = await getCorporateLaunchpadEnrollmentProfile("HLCP001");
      expect(res.success).toBe(false);
    });
  });
});
