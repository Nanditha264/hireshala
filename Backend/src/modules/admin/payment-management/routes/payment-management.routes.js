import express from "express";
import {
  getStats,
  getPaymentSummaryController,
  getPaymentTrendsController,
  getPaymentsController,
  getPaymentByIdController,
  exportPaymentsController,
  downloadReceiptController
} from "../controllers/payment-management.controller.js";
import { authMiddleware } from "../../../../middlewares/auth.middleware.js";
import { adminMiddleware } from "../../../../middlewares/admin.middleware.js";
import {
  validatePaymentsQuery,
  validatePaymentByIdParams
} from "../validations/payment-management.validation.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Admin - Payment Management
 *   description: Payment management endpoints for the Admin Dashboard
 */

/**
 * @swagger
 * /api/v1/admin/payments/stats:
 *   get:
 *     summary: Get payment statistics
 *     description: Returns revenue totals aggregated by today, this month, modules, and total counts.
 *     tags: [Admin - Payment Management]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Statistics fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden (Admin only)
 *       500:
 *         description: Internal Server Error
 */
router.get("/stats", authMiddleware, adminMiddleware, getStats);
router.get("/summary", authMiddleware, adminMiddleware, getPaymentSummaryController);
router.get("/trends", authMiddleware, adminMiddleware, getPaymentTrendsController);

/**
 * @swagger
 * /api/v1/admin/payments/export:
 *   get:
 *     summary: Export payments list as CSV
 *     description: Returns all matching payment records as a downloadable CSV.
 *     tags: [Admin - Payment Management]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: search
 *         in: query
 *         schema:
 *           type: string
 *         description: Search query (matches name, email, mobile, uniqueId, transactionId)
 *       - name: status
 *         in: query
 *         schema:
 *           type: string
 *           enum: [SUCCESS, FAILED, PENDING]
 *         description: Filter by status
 *       - name: moduleType
 *         in: query
 *         schema:
 *           type: string
 *           enum: [CareerGuidance, CorporateLaunchpad, InternshipProgram, RecruiterPosting]
 *         description: Filter by enrollment module type
 *     responses:
 *       200:
 *         description: CSV file generated successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden (Admin only)
 */
router.get("/export", authMiddleware, adminMiddleware, validatePaymentsQuery, exportPaymentsController);

/**
 * @swagger
 * /api/v1/admin/payments:
 *   get:
 *     summary: Get paginated list of payments
 *     description: Returns a list of transactions with search, filter, and pagination support.
 *     tags: [Admin - Payment Management]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: search
 *         in: query
 *         schema:
 *           type: string
 *         description: Search query (matches name, email, mobile, uniqueId, transactionId)
 *       - name: status
 *         in: query
 *         schema:
 *           type: string
 *           enum: [SUCCESS, FAILED, PENDING]
 *         description: Filter by status
 *       - name: moduleType
 *         in: query
 *         schema:
 *           type: string
 *           enum: [CareerGuidance, CorporateLaunchpad, InternshipProgram, RecruiterPosting]
 *         description: Filter by enrollment module type
 *       - name: page
 *         in: query
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - name: limit
 *         in: query
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Items per page
 *     responses:
 *       200:
 *         description: Payments fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden (Admin only)
 */
router.get("/", authMiddleware, adminMiddleware, validatePaymentsQuery, getPaymentsController);

/**
 * @swagger
 * /api/v1/admin/payments/{id}:
 *   get:
 *     summary: Get individual payment details
 *     description: Returns details of a specific payment by database ID.
 *     tags: [Admin - Payment Management]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: The payment database document ID
 *     responses:
 *       200:
 *         description: Payment details fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden (Admin only)
 *       404:
 *         description: Payment record not found
 */
router.get("/:id", authMiddleware, adminMiddleware, validatePaymentByIdParams, getPaymentByIdController);

/**
 * @swagger
 * /api/v1/admin/payments/{id}/download:
 *   get:
 *     summary: Download individual transaction receipt
 *     description: Returns a plain text format receipt as a file download.
 *     tags: [Admin - Payment Management]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: The payment database document ID
 *     responses:
 *       200:
 *         description: Receipt text file generated successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden (Admin only)
 *       404:
 *         description: Payment record not found
 */
router.get("/:id/download", authMiddleware, adminMiddleware, validatePaymentByIdParams, downloadReceiptController);

export default router;
