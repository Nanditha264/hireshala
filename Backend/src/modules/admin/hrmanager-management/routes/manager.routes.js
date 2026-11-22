import express from "express";

import {
  validateCreateManager,
  validateUpdateManager,
  validateAssignHr,
  validateUnassignHr,
} from "../validations/manager.validation.js";

import {
  createManager,
  getAllManagers,
  getManagerStats,
  getManagerById,
  updateManager,
  toggleManagerStatus,
  deleteManager,
  assignHr,
  unassignHr,
} from "../controllers/manager.controller.js";

const router = express.Router();

// KPI Stats
router.get("/stats", getManagerStats);

// Assignment management
router.put("/assign-hr", validateAssignHr, assignHr);
router.post("/assign-hr", validateAssignHr, assignHr);
router.put("/unassign-hr", validateUnassignHr, unassignHr);
router.post("/unassign-hr", validateUnassignHr, unassignHr);

// Manager CRUD
router.get("/", getAllManagers);
router.post("/", validateCreateManager, createManager);
router.get("/:id", getManagerById);
router.put("/:id", validateUpdateManager, updateManager);
router.patch("/:id/status", toggleManagerStatus);
router.delete("/:id", deleteManager);

export default router;
