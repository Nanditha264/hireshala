import express from "express";
import { authMiddleware } from "../../../middlewares/auth.middleware.js";
import { adminMiddleware } from "../../../middlewares/admin.middleware.js";
import { getPremiumOpportunitiesController } from "./premium-opportunities.controller.js";

const router = express.Router();

router.use(authMiddleware, adminMiddleware);
router.get("/", getPremiumOpportunitiesController);

export default router;
