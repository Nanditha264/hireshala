import { describe, it, expect, vi, beforeEach } from "vitest";
import PrivateApi from "../../../utils/privateApi";
import {
  getAdminVacancies,
  getAdminVacanciesSummary,
} from "../admin-vacancies";

vi.mock("../../../utils/privateApi", () => ({
  default: { get: vi.fn() },
}));

describe("admin-vacancies service", () => {
  beforeEach(() => vi.clearAllMocks());

  it("fetches vacancy summary totals", async () => {
    const payload = {
      success: true,
      data: { totalOpenings: 12, totalVacancies: 4 },
    };
    PrivateApi.get.mockResolvedValue({ data: payload });

    const result = await getAdminVacanciesSummary();

    expect(PrivateApi.get).toHaveBeenCalledWith("/admin/vacancies/summary", {
      skipToast: true,
    });
    expect(result.success).toBe(true);
    expect(result.data.data).toEqual({ totalOpenings: 12, totalVacancies: 4 });
  });

  it("fetches active vacancies list and category stats", async () => {
    const payload = {
      success: true,
      data: {
        summary: { totalOpenings: 5, totalVacancies: 1 },
        stats: { jobOpenings: 5, activeJobs: 1 },
        vacancies: [{ id: "1", jobId: "JOB-1" }],
      },
    };
    PrivateApi.get.mockResolvedValue({ data: payload });

    const result = await getAdminVacancies();

    expect(PrivateApi.get).toHaveBeenCalledWith("/admin/vacancies", {
      skipToast: true,
    });
    expect(result.success).toBe(true);
    expect(result.data.data.vacancies).toHaveLength(1);
  });

  it("returns structured errors when requests fail", async () => {
    PrivateApi.get.mockRejectedValue(new Error("network down"));

    const summaryRes = await getAdminVacanciesSummary();
    const listRes = await getAdminVacancies();

    expect(summaryRes.success).toBe(false);
    expect(summaryRes.message).toBe("network down");
    expect(listRes.success).toBe(false);
    expect(listRes.message).toBe("network down");
  });
});
