import { describe, it, expect, vi, beforeEach } from "vitest";
import PrivateApi from "../../../utils/privateApi";
import { getPremiumOpportunities } from "../premium-opportunities";

vi.mock("../../../utils/privateApi", () => ({
  default: {
    get: vi.fn(),
  },
}));

describe("premium-opportunities service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("requests live premium opportunities with filters", async () => {
    PrivateApi.get.mockResolvedValue({
      data: {
        data: {
          opportunities: [{ id: "job-1", type: "Job" }],
          stats: { totalOpportunities: 1 },
          pagination: { total: 1, totalPages: 1 },
        },
      },
    });

    const result = await getPremiumOpportunities({
      page: 1,
      limit: 10,
      type: "Job",
      status: "Active",
    });

    expect(PrivateApi.get).toHaveBeenCalledWith("/admin/premium-opportunities", {
      params: { page: 1, limit: 10, type: "Job", status: "Active" },
      skipToast: true,
    });
    expect(result.success).toBe(true);
  });

  it("returns a backend error response", async () => {
    PrivateApi.get.mockRejectedValue({
      response: { data: { message: "Forbidden" } },
    });

    const result = await getPremiumOpportunities();

    expect(result.success).toBe(false);
    expect(result.message).toBe("Forbidden");
  });
});
