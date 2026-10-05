import express from "express";
// import { authMiddleware } from "../../../../middlewares/auth.middleware.js";
import { getAllJobsController , getJobByIdController , getAdminStatsController , updateJobStatusController , 
    exportJobDataController
} from "../controllers/job-management.controller.js";

import { authMiddleware } from "../../../../middlewares/auth.middleware.js";
import { adminMiddleware } from "../../../../middlewares/admin.middleware.js";

const router = express.Router();

import { validateJobQuery , validateJobParams , validateJobBody } from "../validations/job-management.validation.js";
import { mockMiddleware } from "../middleware/job-management.middleware.js";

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
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default : 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default : 10
 *         description: Number of jobs per page
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [UNDER_REVIEW, PUBLISHED, REJECTED, CLOSED, EXPIRED, ON_HOLD]
 *         description: Filter jobs by status
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           maxLength: 100
 *         description: Search job title, description, or company name
 *     responses:
 *       200:
 *         description: Jobs fetched successfully.
 *       400:
 *         description: Bad request.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       500:
 *         description: Internal server error.
 */

router.get("/",
    //get all jobs which are under_review and approved by admin
    // authMiddleware,
    mockMiddleware,
    validateJobQuery,
    getAllJobsController
)
/**
 * @swagger
 * /api/v1/admin/jobs/adminStats:
 *   get:
 *     summary: Get admin dashboard stats
 *     tags: [Admin Job Management]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Admin stats fetched successfully.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       500:
 *         description: Internal server error.
 */
router.get("/adminStats",
    // total job posted , approved , pending , rejected
    mockMiddleware,
    getAdminStatsController
)

/**
 * @swagger
 * /api/v1/admin/jobs/export:
 *   get:
 *     summary: Export job data as CSV
 *     tags: [Admin Job Management]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default : 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default : 10
 *         description: Number of jobs per page
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [UNDER_REVIEW, PUBLISHED, REJECTED, CLOSED, EXPIRED, ON_HOLD]
 *         description: Filter jobs by status
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *           maxLength: 100
 *         description: Search job title, description, or company name
 *     responses:
 *       200:
 *         description: Job data exported successfully.
 *         content:
 *           text/csv:
 *             schema:
 *               type: string
 *             description: CSV data
 *       400:
 *         description: Bad request.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       500:
 *         description: Internal server error.
 */
router.get('/export',

    mockMiddleware,
    // validateJobQuery,
    exportJobDataController
)

/**
 * @swagger
 * /api/v1/admin/jobs/{jobId}:
 *   get:
 *     summary: Get job by ID
 *     tags: [Admin Job Management]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: jobId
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the job to retrieve
 *     responses:
 *       200:
 *         description: Job retrieved successfully.
 *       400:
 *         description: Bad request.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       404:
 *         description: Job not found.
 *       500:
 *         description: Internal server error.
 */
router.get("/:jobId",
    //get job by id
    mockMiddleware,
    validateJobParams,
    getJobByIdController
)






/**
 * @swagger
 * /api/v1/admin/jobs/{jobId}:
 *   patch:
 *     summary: Update job status by admin
 *     tags: [Admin Job Management]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: jobId
 *         schema:
 *           type: string
 *         required: true
 *         description: The ID of the job to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [UNDER_REVIEW, APPROVED, REJECTED, CLOSED, EXPIRED, ON_HOLD]
 *                 description: The new status of the job
 *     responses:
 *       200:
 *         description: Job status updated successfully.
 *       400:
 *         description: Bad request.
 *       401:
 *         description: Unauthorized.
 *       403:
 *         description: Access denied.
 *       404:
 *         description: Job not found.
 *       500:
 *         description: Internal server error.
 */
router.patch("/:jobId",
    // approve or reject or delete job by admin
    mockMiddleware,
    validateJobParams,
    validateJobBody,
    updateJobStatusController
)


export default router;
