import express from "express";
import paymentController from "../controllers/payment.controller.js";
import { authMiddleware } from "../../../middlewares/auth.middleware.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Payments
 *   description: Centralized Payments APIs
 */

/**
 * @swagger
 * /api/v1/payments/dashboard/statistics:
 *   get:
 *     summary: Get dashboard statistics for payments
 *     tags: [Payments]
 *     responses:
 *       200:
 *         description: Payment statistics fetched successfully
 */
router.get("/dashboard/statistics", authMiddleware, paymentController.getDashboardStatistics);

export default router;
