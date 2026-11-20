import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("../utils/api", () => ({
  default: {
    get: vi.fn(),
    patch: vi.fn(),
  },
}));

import API from "../utils/api";
import {
  getAllManagedHiringEnquiries,
  getManagedHiringEnquiryById,
  updateManagedHiringEnquiryStatus,
} from "../services/admin/managed-hiring";

describe("managed-hiring service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("fetches every page and preserves server-side filters", async () => {
    API.get
      .mockResolvedValueOnce({
        data: {
          success: true,
          data: {
            enquiries: [{ _id: "1" }],
            pagination: { totalPages: 2, totalRecords: 2 },
          },
        },
      })
      .mockResolvedValueOnce({
        data: {
          success: true,
          data: {
            enquiries: [{ _id: "2" }],
            pagination: { totalPages: 2, totalRecords: 2 },
          },
        },
      });

    const result = await getAllManagedHiringEnquiries({
      page: 9,
      limit: 500,
      search: "acme",
      status: "Pending",
    });

    expect(result.success).toBe(true);
    expect(result.data.enquiries).toEqual([{ _id: "1" }, { _id: "2" }]);
    expect(result.data.pagination.totalRecords).toBe(2);
    expect(API.get).toHaveBeenCalledTimes(2);
    expect(API.get).toHaveBeenNthCalledWith(1, "/managed-hiring", {
      params: { limit: 100, search: "acme", status: "Pending", page: 1 },
    });
    expect(API.get).toHaveBeenNthCalledWith(2, "/managed-hiring", {
      params: { limit: 100, search: "acme", status: "Pending", page: 2 },
    });
  });

  it("stops paginating when a page returns no records", async () => {
    API.get.mockResolvedValueOnce({
      data: {
        success: true,
        data: {
          enquiries: [],
          pagination: { totalPages: 5, totalRecords: 0 },
        },
      },
    });

    const result = await getAllManagedHiringEnquiries();

    expect(result.success).toBe(true);
    expect(result.data.enquiries).toEqual([]);
    expect(API.get).toHaveBeenCalledTimes(1);
  });

  it("returns the error and stops when a page request fails", async () => {
    API.get
      .mockResolvedValueOnce({
        data: {
          success: true,
          data: {
            enquiries: [{ _id: "1" }],
            pagination: { totalPages: 3, totalRecords: 3 },
          },
        },
      })
      .mockRejectedValueOnce(new Error("Network fail"));

    const result = await getAllManagedHiringEnquiries();

    expect(result.success).toBe(false);
    expect(API.get).toHaveBeenCalledTimes(2);
  });

  it("calls the detail and status endpoints", async () => {
    API.get.mockResolvedValueOnce({ data: { success: true, data: { _id: "1" } } });
    API.patch.mockResolvedValueOnce({
      data: { success: true, data: { _id: "1", status: "Contacted" } },
    });

    const detail = await getManagedHiringEnquiryById("1");
    const updated = await updateManagedHiringEnquiryStatus("1", "Contacted");

    expect(detail.success).toBe(true);
    expect(API.get).toHaveBeenCalledWith("/managed-hiring/1");
    expect(updated.success).toBe(true);
    expect(API.patch).toHaveBeenCalledWith("/managed-hiring/1/status", {
      status: "Contacted",
    });
  });
});
