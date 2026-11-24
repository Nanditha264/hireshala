import express from "express";

import {
  validateCreateManager,
  validateUpdateManager,
  validateAssignHr,
  validateUnassignHr,
  validateSetTarget,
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
  getManagerPortalDashboard,
  setHrTarget,
  getTargetHistory,
  getHrJobPosts,
} from "../controllers/manager.controller.js";

const router = express.Router();

// KPI Stats
router.get("/stats", getManagerStats);

// Assignment management
router.put("/assign-hr", validateAssignHr, assignHr);
router.post("/assign-hr", validateAssignHr, assignHr);
router.put("/unassign-hr", validateUnassignHr, unassignHr);
router.post("/unassign-hr", validateUnassignHr, unassignHr);

// HR Manager Portal Dashboard
router.get("/portal-dashboard", getManagerPortalDashboard);

// Target Setting & Audit History
router.post("/targets", validateSetTarget, setHrTarget);
router.get("/targets/history", getTargetHistory);

// HR Posted Opportunities
router.get("/hr-accounts/:hrId/jobs", getHrJobPosts);

// Manager CRUD
router.get("/", getAllManagers);
router.post("/", validateCreateManager, createManager);
router.get("/:id/portal-dashboard", getManagerPortalDashboard);
router.get("/:id", getManagerById);
router.put("/:id", validateUpdateManager, updateManager);
router.patch("/:id/status", toggleManagerStatus);
router.delete("/:id", deleteManager);

export default router;
