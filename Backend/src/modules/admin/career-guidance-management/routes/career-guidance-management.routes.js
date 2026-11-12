import express from "express";
import {
  getAdminStatsController,
  getAllGuidanceRequestsController,
  getGuidanceRequestByIdController,
  createGuidanceRequestController,
  updateGuidanceStatusController,
  exportGuidanceRequestsController,
} from "../controllers/career-guidance-management.controller.js";
import {
  validateGuidanceQuery,
  validateGuidanceParams,
  validateGuidanceBody,
} from "../validations/career-guidance-management.validation.js";
import { authMiddleware } from "../../../../middlewares/auth.middleware.js";
import { allowAdmin } from "../middleware/career-guidance-management.middleware.js";

const router = express.Router();

// Apply authentication and authorization to all admin career-guidance endpoints
router.use(authMiddleware, allowAdmin);

/**
 * @swagger
 * tags:
 *   name: Admin Career Guidance Management
 *   description: Admin career guidance management APIs
 */

/**
 * @swagger
 * /api/v1/admin/career-guidance/stats:
 *   get:
 *     summary: Get admin dashboard statistics for career guidance
 *     tags: [Admin Career Guidance Management]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Statistics retrieved successfully
 *       500:
 *         description: Internal server error
 */
router.get(
  "/stats",
  getAdminStatsController
);

/**
 * @swagger
 * /api/v1/admin/career-guidance:
 *   get:
 *     summary: Get paginated list of career guidance requests
 *     tags: [Admin Career Guidance Management]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Number of records per page
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [PENDING, COMPLETED, ON_HOLD]
 *         description: Filter requests by booking status
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by name, email, or mobile number
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *         description: Start date for date range filter (YYYY-MM-DD)
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *         description: End date for date range filter (YYYY-MM-DD)
 *     responses:
 *       200:
 *         description: Requests retrieved successfully
 *       400:
 *         description: Validation failed
 *       500:
 *         description: Internal server error
 */
router.get(
  "/",
  validateGuidanceQuery,
  getAllGuidanceRequestsController
);

router.get(
  "/enrollments",
  validateGuidanceQuery,
  getAllGuidanceRequestsController
);

router.post(
  "/",
  createGuidanceRequestController
);

router.post(
  "/enrollments",
  createGuidanceRequestController
);

/**
 * @swagger
 * /api/v1/admin/career-guidance/export:
 *   get:
 *     summary: Export career guidance requests as CSV
 *     tags: [Admin Career Guidance Management]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [PENDING, COMPLETED, ON_HOLD]
 *         description: Filter requests by booking status
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by name, email, or mobile number
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *         description: Start date for date range filter (YYYY-MM-DD)
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *         description: End date for date range filter (YYYY-MM-DD)
 *     responses:
 *       200:
 *         description: CSV exported successfully
 *         content:
 *           text/csv:
 *             schema:
 *               type: string
 *       500:
 *         description: Internal server error
 */
router.get(
  "/export",
  exportGuidanceRequestsController
);

/**
 * @swagger
 * /api/v1/admin/career-guidance/{id}:
 *   get:
 *     summary: Get details of a specific career guidance request
 *     tags: [Admin Career Guidance Management]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the guidance request
 *     responses:
 *       200:
 *         description: Request details retrieved successfully
 *       400:
 *         description: Invalid parameters
 *       404:
 *         description: Request not found
 *       500:
 *         description: Internal server error
 */
router.get(
  "/:id",
  validateGuidanceParams,
  getGuidanceRequestByIdController
);

/**
 * @swagger
 * /api/v1/admin/career-guidance/{id}/status:
 *   patch:
 *     summary: Update the status of a guidance request
 *     tags: [Admin Career Guidance Management]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the guidance request to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - bookingStatus
 *             properties:
 *               bookingStatus:
 *                 type: string
 *                 enum: [PENDING, COMPLETED, ON_HOLD]
 *                 description: The new booking status
 *     responses:
 *       200:
 *         description: Status updated successfully
 *       400:
 *         description: Validation failed
 *       404:
 *         description: Request not found
 *       500:
 *         description: Internal server error
 */
router.patch(
  "/:id/status",
  validateGuidanceParams,
  validateGuidanceBody,
  updateGuidanceStatusController
);

export default router;
