import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

const triggerBlobDownload = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

const fetchPaymentEndpoint = async (url, config = {}) => {
  try {
    const response = await PrivateApi.get(url, {
      ...config,
      skipToast: true,
    });
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
};

const downloadPaymentBlob = async (url, config, resolvedName, mimeType) => {
  try {
    const response = await PrivateApi.get(url, {
      ...config,
      responseType: "blob",
      skipToast: true,
    });
    const blob =
      response.data instanceof Blob
        ? response.data
        : new Blob([response.data], { type: mimeType });
    triggerBlobDownload(blob, resolvedName);
    return { success: true };
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
};

/**
 * Fetch KPI summary metrics for Admin Payment Management.
 * Endpoint: GET /api/v1/admin/payments/stats
 */
export function getPaymentStats(params = {}) {
  return fetchPaymentEndpoint("/admin/payments/stats", { params });
}

/**
 * Fetch Collection Analytics (trend series + revenue breakdown by service).
 * Endpoint: GET /api/v1/admin/payments/analytics
 */
export function getPaymentAnalytics(params = {}) {
  return fetchPaymentEndpoint("/admin/payments/analytics", { params });
}

/**
 * Fetch paginated payment transactions with filters.
 * Endpoint: GET /api/v1/admin/payments
 */
export function getPayments(params = {}) {
  return fetchPaymentEndpoint("/admin/payments", { params });
}

/**
 * Fetch individual payment details.
 * Endpoint: GET /api/v1/admin/payments/:id
 */
export function getPaymentById(paymentId) {
  return fetchPaymentEndpoint(`/admin/payments/${paymentId}`);
}

/**
 * Export filtered payment transactions as CSV via backend stream.
 * Endpoint: GET /api/v1/admin/payments/export
 */
export function exportPaymentsCsv(params = {}, filename) {
  const resolvedName =
    filename || `payment_transactions_${new Date().toISOString().split("T")[0]}.csv`;
  return downloadPaymentBlob(
    "/admin/payments/export",
    { params },
    resolvedName,
    "text/csv;charset=utf-8;"
  );
}

/**
 * Download formatted plain text receipt for a payment record.
 * Endpoint: GET /api/v1/admin/payments/:id/download
 */
export function downloadPaymentReceipt(paymentId, filename) {
  const resolvedName = filename || `Receipt_${paymentId}.txt`;
  return downloadPaymentBlob(
    `/admin/payments/${paymentId}/download`,
    {},
    resolvedName,
    "text/plain;charset=utf-8;"
  );
}

export default {
  getPaymentStats,
  getPaymentAnalytics,
  getPayments,
  getPaymentById,
  exportPaymentsCsv,
  downloadPaymentReceipt,
};
