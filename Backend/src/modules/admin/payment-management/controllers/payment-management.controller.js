import mongoose from "mongoose";
import asyncHandler from "../../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../../utils/apiResponse.util.js";
import ApiError from "../../../../utils/apiError.util.js";
import {
  getStatsService,
  getPaymentsService,
  getPaymentByIdService,
  exportPaymentsCsvService,
  downloadReceiptService
} from "../services/payment-management.service.js";

/**
 * GET /api/v1/admin/payments/stats
 * Fetch aggregate statistics for payment metrics
 */
export const getStats = asyncHandler(async (req, res) => {
  const stats = await getStatsService();
  return res.status(200).json(
    new ApiResponse(200, stats, "Payment dashboard stats fetched successfully.")
  );
});

/**
 * GET /api/v1/admin/payments
 * Query paginated list of transactions
 */
export const getPaymentsController = asyncHandler(async (req, res) => {
  let { search, status, moduleType, page = 1, limit = 10 } = req.query;

  page = Number(page);
  limit = Number(limit);

  if (!Number.isInteger(page) || page < 1) {
    throw new ApiError(400, "Page must be a positive integer.");
  }

  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    throw new ApiError(400, "Limit must be a positive integer between 1 and 100.");
  }

  const allowedStatuses = ["SUCCESS", "FAILED", "PENDING"];
  if (status) {
    const upperStatus = status.toUpperCase();
    if (!allowedStatuses.includes(upperStatus)) {
      throw new ApiError(400, "Invalid payment status filter. Must be SUCCESS, FAILED, or PENDING.");
    }
  }

  const data = await getPaymentsService({
    search: search?.trim(),
    status: status?.trim(),
    moduleType: moduleType?.trim(),
    page,
    limit
  });

  return res.status(200).json(
    new ApiResponse(200, data, "Payments list fetched successfully.")
  );
});

/**
 * GET /api/v1/admin/payments/:id
 * Fetch individual transaction details
 */
export const getPaymentByIdController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  
  if (!id) {
    throw new ApiError(400, "Payment ID is required.");
  }

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid payment ID format.");
  }

  const payment = await getPaymentByIdService(id);
  return res.status(200).json(
    new ApiResponse(200, payment, "Payment details fetched successfully.")
  );
});

/**
 * GET /api/v1/admin/payments/export
 * Export filtered transactions as CSV attachment
 */
export const exportPaymentsController = asyncHandler(async (req, res) => {
  const { search, status, moduleType } = req.query;

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=payments_export_${Date.now()}.csv`
  );

  await exportPaymentsCsvService({
    search: search?.trim(),
    status: status?.trim(),
    moduleType: moduleType?.trim(),
    writable: res
  });

  return res.end();
});

/**
 * GET /api/v1/admin/payments/:id/download
 * Generate transaction receipt as a text file download
 */
export const downloadReceiptController = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(400, "Payment ID is required.");
  }

  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid payment ID format.");
  }

  const receiptContent = await downloadReceiptService(id);

  res.setHeader("Content-Type", "text/plain");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=receipt_${id}.txt`
  );

  return res.status(200).send(receiptContent);
});
