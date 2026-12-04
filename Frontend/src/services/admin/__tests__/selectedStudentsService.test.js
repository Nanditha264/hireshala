import { describe, it, expect, vi, beforeEach } from "vitest";
import PrivateApi from "../../../utils/privateApi";
import { getSelectedStudents } from "../selectedStudentsService";

vi.mock("../../../utils/privateApi", () => ({
  default: { get: vi.fn() },
}));

describe("selectedStudentsService", () => {
  beforeEach(() => vi.clearAllMocks());

  it("fetches selected students with all supported filters", async () => {
    const payload = {
      success: true,
      data: {
        selections: [{ id: "app-1", studentName: "Aarav Sharma" }],
        stats: { totalUnique: 1 },
        pagination: { page: 1, limit: 10, total: 1, totalPages: 1 },
      },
    };
    PrivateApi.get.mockResolvedValue({ data: payload });

    const params = {
      type: "Internship",
      search: "aarav",
      company: "Acme",
      location: "Bhopal",
      workMode: "Hybrid",
      joiningStatus: "Selected",
      recruiter: "Priya Mehta",
      dateFrom: "2026-10-01",
      dateTo: "2026-10-31",
      page: 2,
      limit: 25,
    };
    const result = await getSelectedStudents(params);

    expect(PrivateApi.get).toHaveBeenCalledWith("/admin/selected-students", {
      params,
      skipToast: true,
    });
    expect(result.success).toBe(true);
    expect(result.data.data.selections[0].studentName).toBe("Aarav Sharma");
  });

  it("supports the export-all flag", async () => {
    PrivateApi.get.mockResolvedValue({ data: { selections: [] } });
    await getSelectedStudents({ type: "all", all: true });
    expect(PrivateApi.get).toHaveBeenCalledWith("/admin/selected-students", {
      params: { type: "all", all: true },
      skipToast: true,
    });
  });

  it("returns a structured error when the request fails", async () => {
    PrivateApi.get.mockRejectedValue(new Error("offline"));
    const result = await getSelectedStudents();
    expect(result.success).toBe(false);
    expect(result.message).toBe("offline");
  });
});
