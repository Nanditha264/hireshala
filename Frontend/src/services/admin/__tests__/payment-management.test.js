import { describe, it, expect, vi, beforeEach } from "vitest";
import PrivateApi from "../../../utils/privateApi";
import {
  getPaymentStats,
  getPaymentAnalytics,
  getPayments,
  getPaymentById,
  exportPaymentsCsv,
  downloadPaymentReceipt,
} from "../payment-management";

vi.mock("../../../utils/privateApi", () => ({
  default: {
    get: vi.fn(),
  },
}));

describe("payment-management admin service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    Object.assign(URL, {
      createObjectURL: vi.fn(() => "blob:mock-url"),
      revokeObjectURL: vi.fn(),
    });
  });

  it("getPaymentStats fetches KPI stats with optional service filter", async () => {
    PrivateApi.get.mockResolvedValueOnce({
      data: { success: true, data: { totalCollected: "₹5,000", successfulPayments: "2" } },
    });

    const res = await getPaymentStats({ service: "Corporate Launchpad" });
    expect(PrivateApi.get).toHaveBeenCalledWith("/admin/payments/stats", {
      params: { service: "Corporate Launchpad" },
      skipToast: true,
    });
    expect(res.success).toBe(true);
    expect(res.data.data.totalCollected).toBe("₹5,000");
  });

  it("getPaymentAnalytics fetches trends and revenue breakdown", async () => {
    PrivateApi.get.mockResolvedValueOnce({
      data: { success: true, data: { trends: [], revenueByService: [] } },
    });

    const res = await getPaymentAnalytics({ trendPeriod: "Week", revenuePeriod: "Yearly", service: "All" });
    expect(PrivateApi.get).toHaveBeenCalledWith("/admin/payments/analytics", {
      params: { trendPeriod: "Week", revenuePeriod: "Yearly", service: "All" },
      skipToast: true,
    });
    expect(res.success).toBe(true);
  });

  it("getPayments returns paginated records and handles network failures", async () => {
    PrivateApi.get.mockResolvedValueOnce({
      data: { success: true, data: { payments: [{ id: "1" }], pagination: { totalRecords: 1 } } },
    });

    const ok = await getPayments({ page: 1, limit: 10 });
    expect(PrivateApi.get).toHaveBeenCalledWith("/admin/payments", {
      params: { page: 1, limit: 10 },
      skipToast: true,
    });
    expect(ok.success).toBe(true);
    expect(ok.data.data.payments).toHaveLength(1);

    PrivateApi.get.mockRejectedValueOnce(new Error("Server unavailable"));
    const fail = await getPayments();
    expect(fail.success).toBe(false);
    expect(fail.message).toBe("Server unavailable");
  });

  it("getPaymentById fetches single transaction details", async () => {
    PrivateApi.get.mockResolvedValueOnce({
      data: { success: true, data: { id: "pay123", amount: 199 } },
    });

    const res = await getPaymentById("pay123");
    expect(PrivateApi.get).toHaveBeenCalledWith("/admin/payments/pay123", { skipToast: true });
    expect(res.success).toBe(true);
    expect(res.data.data.amount).toBe(199);
  });

  it("exportPaymentsCsv and downloadPaymentReceipt trigger blob downloads and handle errors", async () => {
    PrivateApi.get.mockResolvedValueOnce({ data: new Blob(["col1\nval1"]) });
    const csvRes = await exportPaymentsCsv({ service: "All" }, "test.csv");
    expect(PrivateApi.get).toHaveBeenCalledWith("/admin/payments/export", {
      params: { service: "All" },
      responseType: "blob",
      skipToast: true,
    });
    expect(csvRes.success).toBe(true);
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);

    PrivateApi.get.mockResolvedValueOnce({ data: new Blob(["HIRESHALA RECEIPT"]) });
    const dlRes = await downloadPaymentReceipt("pay123", "Receipt_pay123.txt");
    expect(PrivateApi.get).toHaveBeenCalledWith("/admin/payments/pay123/download", {
      responseType: "blob",
      skipToast: true,
    });
    expect(dlRes.success).toBe(true);
    expect(URL.createObjectURL).toHaveBeenCalledTimes(2);

    PrivateApi.get.mockRejectedValueOnce(new Error("Download failed"));
    const dlErr = await downloadPaymentReceipt("pay123");
    expect(dlErr.success).toBe(false);
  });
});
