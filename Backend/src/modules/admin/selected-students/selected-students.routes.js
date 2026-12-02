import express from "express";
import { authMiddleware } from "../../../middlewares/auth.middleware.js";
import { adminMiddleware } from "../../../middlewares/admin.middleware.js";
import { getSelectedStudentsController } from "./selected-students.controller.js";

const router = express.Router();

router.use(authMiddleware, adminMiddleware);
router.get("/", getSelectedStudentsController);

export default router;
