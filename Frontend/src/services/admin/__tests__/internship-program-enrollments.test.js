import { describe, it, expect, vi, beforeEach } from "vitest";
import PrivateApi from "../../../utils/privateApi";
import {
  getInternshipEnrollments,
  getInternshipEnrollmentStats,
  getInternshipEnrollmentProfile,
  updateInternshipEnrollmentStatus,
} from "../internship-program-enrollments";

vi.mock("../../../utils/privateApi", () => ({
  default: {
    get: vi.fn(),
    patch: vi.fn(),
  },
}));

describe("internship-program-enrollments service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  describe("getInternshipEnrollments", () => {
    it("fetches paginated enrollments with query params and skipToast", async () => {
      PrivateApi.get.mockResolvedValue({
        data: { data: { students: [{ id: "e1" }], pagination: { totalRecords: 1 } } },
      });

      const res = await getInternshipEnrollments({
        page: 2,
        limit: 10,
        status: "ONGOING",
        startDate: "2026-11-01",
        endDate: "2026-11-30",
      });

      expect(PrivateApi.get).toHaveBeenCalledWith("/admin/enrollment-management", {
        params: {
          page: 2,
          limit: 10,
          status: "ONGOING",
          startDate: "2026-11-01",
          endDate: "2026-11-30",
        },
        skipToast: true,
      });
      expect(res.success).toBe(true);
      expect(res.data.data.students).toHaveLength(1);
    });

    it("returns structured error when fetching enrollments fails", async () => {
      PrivateApi.get.mockRejectedValue({
        response: { data: { message: "Unauthorized" } },
      });

      const res = await getInternshipEnrollments();

      expect(res.success).toBe(false);
      expect(res.message).toBe("Unauthorized");
    });
  });

  describe("getInternshipEnrollmentStats", () => {
    it("fetches enrollment statistics with skipToast", async () => {
      PrivateApi.get.mockResolvedValue({
        data: { data: { totalCandidates: 12 } },
      });

      const res = await getInternshipEnrollmentStats();

      expect(PrivateApi.get).toHaveBeenCalledWith(
        "/admin/enrollment-management/stats",
        { skipToast: true }
      );
      expect(res.success).toBe(true);
      expect(res.data.data.totalCandidates).toBe(12);
    });

    it("returns structured error when stats request fails", async () => {
      PrivateApi.get.mockRejectedValue({
        response: { data: { message: "Stats unavailable" } },
      });

      const res = await getInternshipEnrollmentStats();

      expect(res.success).toBe(false);
      expect(res.message).toBe("Stats unavailable");
    });
  });

  describe("getInternshipEnrollmentProfile", () => {
    it("fetches enrollment profile by id", async () => {
      PrivateApi.get.mockResolvedValue({
        data: { data: { _id: "enr-1", status: "PENDING" } },
      });

      const res = await getInternshipEnrollmentProfile("enr-1");

      expect(PrivateApi.get).toHaveBeenCalledWith(
        "/admin/enrollment-management/internships/enr-1",
        { skipToast: true }
      );
      expect(res.success).toBe(true);
      expect(res.data.data._id).toBe("enr-1");
    });

    it("returns structured error when profile lookup fails", async () => {
      PrivateApi.get.mockRejectedValue({
        response: { data: { message: "Not found" } },
      });

      const res = await getInternshipEnrollmentProfile("missing-id");

      expect(res.success).toBe(false);
      expect(res.message).toBe("Not found");
    });
  });

  describe("updateInternshipEnrollmentStatus", () => {
    it("uppercases status and patches the enrollment status endpoint", async () => {
      PrivateApi.patch.mockResolvedValue({
        data: { data: { _id: "enr-1", status: "COMPLETED" } },
      });

      const res = await updateInternshipEnrollmentStatus("enr-1", "Completed");

      expect(PrivateApi.patch).toHaveBeenCalledWith(
        "/admin/enrollment-management/internships/enr-1/status",
        { status: "COMPLETED" },
        { skipToast: true }
      );
      expect(res.success).toBe(true);
    });

    it("returns structured error when status update fails", async () => {
      PrivateApi.patch.mockRejectedValue({
        response: { data: { message: "Invalid status transition" } },
      });

      const res = await updateInternshipEnrollmentStatus("enr-1", "Invalid");

      expect(res.success).toBe(false);
      expect(res.message).toBe("Invalid status transition");
    });
  });
});
