import express from "express";
import {
  getTicketsController,
  getTicketByIdController,
  replyToTicketController,
  updateTicketStatusController,
  getSupportStatsController,
} from "../controllers/support-management.controller.js";
import { authMiddleware } from "../../../../middlewares/auth.middleware.js";
import { adminMiddleware } from "../../../../middlewares/admin.middleware.js";

const router = express.Router();

router.use(authMiddleware, adminMiddleware);

router.get("/stats", getSupportStatsController);

router.get("/tickets", getTicketsController);
router.get("/tickets/:id", getTicketByIdController);
router.post("/tickets/:id/reply", replyToTicketController);
router.patch("/tickets/:id/status", updateTicketStatusController);
router.put("/tickets/:id/status", updateTicketStatusController);

router.get("/", getTicketsController);
router.get("/:id", getTicketByIdController);
router.post("/:id/reply", replyToTicketController);
router.patch("/:id/status", updateTicketStatusController);
router.put("/:id/status", updateTicketStatusController);

export default router;
