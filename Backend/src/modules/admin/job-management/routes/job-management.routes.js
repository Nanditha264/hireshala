import express from "express";
import {
  getAllJobsController,
  getJobByIdController,
  getAdminStatsController,
  updateJobStatusController,
  publishJobController,
  exportJobDataController,
} from "../controllers/job-management.controller.js";

import { getJobApplicantsController } from "../controllers/job-applicants.controller.js";

import { authMiddleware } from "../../../../middlewares/auth.middleware.js";
import { adminMiddleware } from "../../../../middlewares/admin.middleware.js";
import {
  validateJobQuery,
  validateJobParams,
  validateJobBody,
} from "../validations/job-management.validation.js";

const router = express.Router();

router.use(authMiddleware, adminMiddleware);

/**
 * @swagger
 * tags:
 *   name: Admin Job Management
 *   description: Admin job management APIs
 */

/**
 * @swagger
 * /api/v1/admin/jobs:
 *   get:
 *     summary: Get all jobs for admin
 *     tags: [Admin Job Management]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/",
  validateJobQuery,
  getAllJobsController
);

/**
 * @swagger
 * /api/v1/admin/jobs/adminStats:
 *   get:
 *     summary: Get admin dashboard stats
 *     tags: [Admin Job Management]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/adminStats",
  getAdminStatsController
);

/**
 * @swagger
 * /api/v1/admin/jobs/stats:
 *   get:
 *     summary: Get admin dashboard stats (alias)
 *     tags: [Admin Job Management]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/stats",
  getAdminStatsController
);

/**
 * @swagger
 * /api/v1/admin/jobs/export:
 *   get:
 *     summary: Export job data as CSV
 *     tags: [Admin Job Management]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/export",
  exportJobDataController
);

/**
 * @swagger
 * /api/v1/admin/jobs/{jobId}:
 *   get:
 *     summary: Get job by ID
 *     tags: [Admin Job Management]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/:jobId",
  validateJobParams,
  getJobByIdController
);

/**
 * @swagger
 * /api/v1/admin/jobs/{jobId}/applications:
 *   get:
 *     summary: Get the real applicants of a job
 *     tags: [Admin Job Management]
 *     security:
 *       - bearerAuth: []
 */
router.get(
  "/:jobId/applications",
  validateJobParams,
  getJobApplicantsController
);

/**
 * @swagger
 * /api/v1/admin/jobs/{jobId}/publish:
 *   post:
 *     summary: Publish a job
 *     tags: [Admin Job Management]
 *     security:
 *       - bearerAuth: []
 */
router.post(
  "/:jobId/publish",
  validateJobParams,
  publishJobController
);

/**
 * @swagger
 * /api/v1/admin/jobs/{jobId}:
 *   patch:
 *     summary: Update job status by admin
 *     tags: [Admin Job Management]
 *     security:
 *       - bearerAuth: []
 */
router.patch(
  "/:jobId",
  validateJobParams,
  validateJobBody,
  updateJobStatusController
);

router.put(
  "/:jobId",
  validateJobParams,
  validateJobBody,
  updateJobStatusController
);

export default router;
