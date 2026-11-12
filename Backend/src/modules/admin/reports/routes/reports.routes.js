import express from "express";
import {
  getUsersReportController,
  getPaymentsReportController,
  getJobsReportController,
} from "../controllers/reports.controller.js";
import { authMiddleware } from "../../../../middlewares/auth.middleware.js";
import { adminMiddleware } from "../../../../middlewares/admin.middleware.js";

const router = express.Router();

router.use(authMiddleware, adminMiddleware);

router.get("/users", getUsersReportController);
router.get("/payments", getPaymentsReportController);
router.get("/jobs", getJobsReportController);

export default router;
