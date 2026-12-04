import { describe, it, expect, vi, beforeEach } from "vitest";
import PrivateApi from "../../../utils/privateApi";
import {
  getAdminRecruiterPlans,
  getAdminRecruiterPlanById,
  updateAdminRecruiterPlan,
} from "../admin-recruiter-plans";

vi.mock("../../../utils/privateApi", () => ({
  default: {
    get: vi.fn(),
    patch: vi.fn(),
  },
}));

describe("admin-recruiter-plans service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("fetches paginated recruiter plans with query params", async () => {
    PrivateApi.get.mockResolvedValue({ data: { data: { items: [] } } });

    const res = await getAdminRecruiterPlans({
      search: "neha",
      filter: "ActiveCustom",
      page: 2,
      limit: 10,
    });

    expect(PrivateApi.get).toHaveBeenCalledWith(
      "/admin/recruiter-management/plans",
      {
        params: { search: "neha", filter: "ActiveCustom", page: 2, limit: 10 },
        skipToast: true,
      }
    );
    expect(res.success).toBe(true);
  });

  it("returns error response when fetching recruiter plans fails", async () => {
    PrivateApi.get.mockRejectedValue(new Error("Network error"));

    const res = await getAdminRecruiterPlans();

    expect(res.success).toBe(false);
  });

  it("fetches single recruiter plan details by id", async () => {
    PrivateApi.get.mockResolvedValue({
      data: { data: { _id: "rec-1", planType: "Default" } },
    });

    const res = await getAdminRecruiterPlanById("rec-1");

    expect(PrivateApi.get).toHaveBeenCalledWith(
      "/admin/recruiter-management/plans/rec-1",
      { skipToast: true }
    );
    expect(res.success).toBe(true);
  });

  it("returns error response when fetching single recruiter plan fails", async () => {
    PrivateApi.get.mockRejectedValue(new Error("Not found"));

    const res = await getAdminRecruiterPlanById("rec-missing");

    expect(res.success).toBe(false);
  });

  it("updates recruiter plan configuration", async () => {
    PrivateApi.patch.mockResolvedValue({
      data: { data: { _id: "rec-1", planType: "Custom" } },
    });

    const payload = { planType: "Custom", customFreeLimit: 15 };
    const res = await updateAdminRecruiterPlan("rec-1", payload);

    expect(PrivateApi.patch).toHaveBeenCalledWith(
      "/admin/recruiter-management/plans/rec-1",
      payload,
      { skipToast: true }
    );
    expect(res.success).toBe(true);
  });

  it("returns error response when updating recruiter plan fails", async () => {
    PrivateApi.patch.mockRejectedValue(new Error("Validation failed"));

    const res = await updateAdminRecruiterPlan("rec-1", {
      planType: "Disabled",
    });

    expect(res.success).toBe(false);
  });
});
