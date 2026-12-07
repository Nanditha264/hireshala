import express from "express";
import { authMiddleware } from "../../../../middlewares/auth.middleware.js";
import {
  getOverviewStatsController,
  getPendingVerificationsController,
  getRevenueDistributionController,
  getEnrollmentAnalyticsController,
  getSupportTicketsController,
  getNewUsersController,
} from "../controllers/dashboard.controller.js";
import { allowAdminOrSubAdmin } from "../middleware/dashboard.middleware.js";
import { validatePeriodQuery, validateNewUsersQuery } from "../validations/dashboard.validation.js";
import { validateMasterDashboardQuery } from "../validations/master-dashboard.validation.js";
import { getMasterDashboardController } from "../controllers/master-dashboard.controller.js";
import employerRouter from "../../../Employer/routes/employer.routes.js";

const router = express.Router();

// Apply authentication and authorization to all admin dashboard endpoints
router.use(authMiddleware, allowAdminOrSubAdmin);

// Mount Employer module routes on Admin Dashboard
router.use("/employers", employerRouter);

/**
 * @swagger
 * tags:
 *   name: Admin Dashboard
 *   description: Admin dashboard analytics APIs
 */

/**
 * @swagger
 * /api/v1/admin/dashboard/overview:
 *   get:
 *     summary: Get overview statistics (total students, recruiters, companies, active internships/jobs/subadmins)
 *     tags: [Admin Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Overview statistics fetched successfully.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       500:
 *         description: Internal server error.
 */
router.get("/overview", getOverviewStatsController);
router.get("/stats", getOverviewStatsController);

/**
 * @swagger
 * /api/v1/admin/dashboard/pending-verifications:
 *   get:
 *     summary: Get counts of entities awaiting admin verification (jobs, internships, companies, recruiters)
 *     tags: [Admin Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Pending verification counts fetched successfully.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       500:
 *         description: Internal server error.
 */
router.get("/pending-verifications", getPendingVerificationsController);

/**
 * @swagger
 * /api/v1/admin/dashboard/revenue:
 *   get:
 *     summary: Get revenue distribution across Internship Programs, Corporate LaunchPad, Career Guidance and Recruiter Revenue
 *     tags: [Admin Dashboard]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *           enum: [THIS_MONTH, THIS_YEAR, CUSTOM]
 *           default: THIS_MONTH
 *         description: Reporting period
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Required when period=CUSTOM (YYYY-MM-DD)
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Required when period=CUSTOM (YYYY-MM-DD)
 *     responses:
 *       200:
 *         description: Revenue distribution fetched successfully.
 *       400:
 *         description: Bad request.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       500:
 *         description: Internal server error.
 */
router.get("/revenue", validatePeriodQuery, getRevenueDistributionController);

/**
 * @swagger
 * /api/v1/admin/dashboard/enrollment-analytics:
 *   get:
 *     summary: Get enrollment analytics for Internship Students, Launchpad Enrollments and Career Guidance
 *     tags: [Admin Dashboard]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *           enum: [THIS_MONTH, THIS_YEAR, CUSTOM]
 *           default: THIS_MONTH
 *         description: Reporting period
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Required when period=CUSTOM (YYYY-MM-DD)
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *           format: date
 *         description: Required when period=CUSTOM (YYYY-MM-DD)
 *     responses:
 *       200:
 *         description: Enrollment analytics fetched successfully.
 *       400:
 *         description: Bad request.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       500:
 *         description: Internal server error.
 */
router.get("/enrollment-analytics", validatePeriodQuery, getEnrollmentAnalyticsController);

/**
 * @swagger
 * /api/v1/admin/dashboard/support-tickets:
 *   get:
 *     summary: Get support ticket counts (total, resolved, pending, open, closed)
 *     tags: [Admin Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Support ticket stats fetched successfully.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       500:
 *         description: Internal server error.
 */
router.get("/support-tickets", getSupportTicketsController);

/**
 * @swagger
 * /api/v1/admin/dashboard/new-users:
 *   get:
 *     summary: Get new user registrations for a given day, grouped by students, companies and recruiters
 *     tags: [Admin Dashboard]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *         description: Optional date filter (YYYY-MM-DD). Defaults to today.
 *     responses:
 *       200:
 *         description: New user registrations fetched successfully.
 *       400:
 *         description: Bad request.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       500:
 *         description: Internal server error.
 */
router.get("/new-users", validateNewUsersQuery, getNewUsersController);

/**
 * @swagger
 * /api/v1/admin/dashboard/master:
 *   get:
 *     summary: Get unified live metrics across all 9 Admin Master Dashboard sections
 *     tags: [Admin Dashboard]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: month
 *         schema:
 *           type: string
 *         description: Filter Section 02 by ALL_MONTHS or YYYY-MM
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *         description: Optional exact IST date YYYY-MM-DD (overrides month for Section 02)
 *     responses:
 *       200:
 *         description: Master admin dashboard fetched successfully.
 *       400:
 *         description: Invalid query parameters.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 */
router.get("/master", validateMasterDashboardQuery, getMasterDashboardController);


export default router;
