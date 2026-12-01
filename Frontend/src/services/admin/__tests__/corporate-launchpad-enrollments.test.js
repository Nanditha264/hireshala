import { describe, it, expect, vi, beforeEach } from "vitest";
import PrivateApi from "../../../utils/privateApi";
import {
  getCorporateLaunchpadEnrollments,
  getCorporateLaunchpadEnrollmentStats,
  getCorporateLaunchpadEnrollmentProfile,
  reviewLaunchpadApplication,
  updateLaunchpadEnrollmentStatus,
  recordLaunchpadOfflinePayment,
  updateLaunchpadOfflinePayment,
  deleteLaunchpadOfflinePayment,
} from "../corporate-launchpad-enrollments";

vi.mock("../../../utils/privateApi", () => ({
  default: {
    get: vi.fn(),
    patch: vi.fn(),
    post: vi.fn(),
    delete: vi.fn(),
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

  describe("updateLaunchpadEnrollmentStatus", () => {
    it("updates status successfully", async () => {
      PrivateApi.patch.mockResolvedValueOnce({
        data: { success: true, data: { enrollmentId: "LPE-2026-0001", status: "ONGOING" } },
      });

      const res = await updateLaunchpadEnrollmentStatus("LPE-2026-0001", { status: "ONGOING" });
      expect(PrivateApi.patch).toHaveBeenCalledWith(
        "/admin/enrollment-management/corporate-launchpad/LPE-2026-0001/status",
        { status: "ONGOING" },
        { skipToast: true }
      );
      expect(res.success).toBe(true);
    });

    it("handles status update error", async () => {
      PrivateApi.patch.mockRejectedValueOnce(new Error("Status update failed"));
      const res = await updateLaunchpadEnrollmentStatus("LPE-2026-0001", { status: "ONGOING" });
      expect(res.success).toBe(false);
    });
  });

  describe("recordLaunchpadOfflinePayment", () => {
    it("records offline payment successfully", async () => {
      PrivateApi.post.mockResolvedValueOnce({
        data: { success: true, data: { enrollmentId: "LPE-2026-0001", totalPaid: 41000 } },
      });

      const payload = {
        amount: 40000,
        date: "2026-11-30",
        mode: "UPI / QR",
        reference: "UPI-123",
      };
      const res = await recordLaunchpadOfflinePayment("LPE-2026-0001", payload);
      expect(PrivateApi.post).toHaveBeenCalledWith(
        "/admin/enrollment-management/corporate-launchpad/LPE-2026-0001/payments",
        payload,
        { skipToast: true }
      );
      expect(res.success).toBe(true);
    });

    it("handles offline payment error", async () => {
      PrivateApi.post.mockRejectedValueOnce(new Error("Payment failed"));
      const res = await recordLaunchpadOfflinePayment("LPE-2026-0001", { amount: 1000 });
      expect(res.success).toBe(false);
    });
  });

  describe("updateLaunchpadOfflinePayment & deleteLaunchpadOfflinePayment", () => {
    it("updates an offline payment successfully", async () => {
      PrivateApi.patch.mockResolvedValueOnce({
        data: { success: true, data: { enrollmentId: "LPE-2026-0001" } },
      });

      const payload = {
        amount: 45000,
        date: "2026-11-30",
        mode: "UPI / QR",
        account: "Company UPI",
        verification: "Verified — Receipt confirmed",
      };
      const res = await updateLaunchpadOfflinePayment("LPE-2026-0001", "pay-1", payload);
      expect(PrivateApi.patch).toHaveBeenCalledWith(
        "/admin/enrollment-management/corporate-launchpad/LPE-2026-0001/payments/pay-1",
        payload,
        { skipToast: true }
      );
      expect(res.success).toBe(true);
    });

    it("deletes an offline payment successfully and handles errors", async () => {
      PrivateApi.delete.mockResolvedValueOnce({
        data: { success: true, data: { enrollmentId: "LPE-2026-0001" } },
      });

      const res = await deleteLaunchpadOfflinePayment("LPE-2026-0001", "pay-1");
      expect(PrivateApi.delete).toHaveBeenCalledWith(
        "/admin/enrollment-management/corporate-launchpad/LPE-2026-0001/payments/pay-1",
        { skipToast: true }
      );
      expect(res.success).toBe(true);

      PrivateApi.delete.mockRejectedValueOnce(new Error("Delete failed"));
      const errRes = await deleteLaunchpadOfflinePayment("LPE-2026-0001", "pay-1");
      expect(errRes.success).toBe(false);
    });
  });

  describe("reviewLaunchpadApplication", () => {
    it("submits application review with optional rejection reason and handles errors", async () => {
      PrivateApi.patch.mockResolvedValueOnce({
        data: { success: true, data: { reviewStatus: "REJECTED" } },
      });

      const res = await reviewLaunchpadApplication("app-1", "REJECTED", "Deferred");
      expect(PrivateApi.patch).toHaveBeenCalledWith(
        "/admin/enrollment-management/applications/app-1/review",
        { reviewStatus: "REJECTED", rejectionReason: "Deferred" },
        { skipToast: true }
      );
      expect(res.success).toBe(true);

      PrivateApi.patch.mockResolvedValueOnce({
        data: { success: true, data: { reviewStatus: "ACCEPTED" } },
      });
      const accRes = await reviewLaunchpadApplication("app-2", "ACCEPTED");
      expect(PrivateApi.patch).toHaveBeenCalledWith(
        "/admin/enrollment-management/applications/app-2/review",
        { reviewStatus: "ACCEPTED" },
        { skipToast: true }
      );
      expect(accRes.success).toBe(true);

      PrivateApi.patch.mockRejectedValueOnce(new Error("Review failed"));
      const errRes = await reviewLaunchpadApplication("app-3", "ACCEPTED");
      expect(errRes.success).toBe(false);
    });
  });
});
