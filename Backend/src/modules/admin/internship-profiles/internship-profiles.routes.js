import express from "express";
import { authMiddleware } from "../../../middlewares/auth.middleware.js";
import { adminMiddleware } from "../../../middlewares/admin.middleware.js";
import {
  listController,
  createController,
  updateController,
  deleteController,
} from "./internship-profiles.controller.js";
import {
  validateCreateInternshipProfile,
  validateUpdateInternshipProfile,
  validateInternshipProfileParams,
  validateInternshipProfileQuery,
} from "./internship-profiles.validation.js";

const router = express.Router();

router.use(authMiddleware, adminMiddleware);

router.get("/", validateInternshipProfileQuery, listController);
router.post("/", validateCreateInternshipProfile, createController);
router.patch("/:profileId", validateInternshipProfileParams, validateUpdateInternshipProfile, updateController);
router.delete("/:profileId", validateInternshipProfileParams, deleteController);

export default router;
