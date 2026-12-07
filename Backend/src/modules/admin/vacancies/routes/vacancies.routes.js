import express from "express";
import {
  getVacanciesListController,
  getVacancySummaryController,
} from "../controllers/vacancies.controller.js";

const router = express.Router();

/**
 * @swagger
 * /api/v1/admin/vacancies:
 *   get:
 *     summary: Get active job and internship vacancy listings and category totals
 *     tags: [Admin Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Active vacancies fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 */
router.get("/", getVacanciesListController);

/**
 * @swagger
 * /api/v1/admin/vacancies/summary:
 *   get:
 *     summary: Get the total active job and internship vacancy openings
 *     tags: [Admin Dashboard]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Vacancy summary fetched successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 */
router.get("/summary", getVacancySummaryController);

export default router;
