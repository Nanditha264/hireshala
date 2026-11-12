import express from "express";
import recruiterRoutes from "./recruiter-acc-status/index.js";
import paymentManagementRoutes from "./payment-management/index.js";
import accessManagementRoutes from "./access-management/index.js";
import settingsRouter from "./settings/routes/settings.routes.js";
import profileRouter from "./settings/routes/profile.routes.js";
import recruiterManagementRoutes from "./recruiter-management/index.js";
import enrollmentManagementRoutes from "./enrollment-management/index.js";

import { signupAdminController } from "./controllers/signup.controller.js";
import { adminSignupSchema } from "./validations/signup.validation.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { requireAdminModulePermission } from "../../middlewares/admin.middleware.js";
import CareerGuidanceManagementRouter from "./career-guidance-management/routes/career-guidance-management.routes.js";
import JobManagementRouter from "./job-management/routes/job-management.routes.js";
import ContentManagementRouter from "./content-management/routes/content-management.routes.js";
import internshipListRoutes from "./internship-list/index.js";
import premiumManagementRoutes from "./premium-management/index.js";
import candidateManagementRoutes from "./candidate-management/index.js";
import { authMiddleware } from "../../middlewares/auth.middleware.js";
import dashboardRouter from "./dashboard/routes/dashboard.routes.js";

const router = express.Router();

router.use("/recruiters", recruiterRoutes);
router.use("/payments", paymentManagementRoutes);
router.use("/access-management", accessManagementRoutes);
router.post("/signup", 
  validate(adminSignupSchema), 
  signupAdminController);

router.use("/settings", 
  authMiddleware,
  requireAdminModulePermission("settings"), 
  settingsRouter);

router.use("/profile", authMiddleware, profileRouter);

router.use("/career-guidance",
  authMiddleware,
  requireAdminModulePermission("career-guidance"),
  CareerGuidanceManagementRouter);

router.use(
  "/jobs",
  authMiddleware,
  requireAdminModulePermission("job-posted-list"),
  JobManagementRouter,
);

router.use(
  "/recruiter-management",
  recruiterManagementRoutes
);

router.use(
  "/content-management",
  authMiddleware,
  requireAdminModulePermission("content-management"),
  ContentManagementRouter,
);

router.use(
  "/internship-list",
  authMiddleware,
  requireAdminModulePermission("internship-posted-list"),
  internshipListRoutes,
);

router.use(
  "/premium-management",
  authMiddleware,
  requireAdminModulePermission("premium-internship-program"),
  premiumManagementRoutes
);

router.use(
  "/enrollment-management",
  enrollmentManagementRoutes
);

router.use(
  "/candidate-management", authMiddleware, 
  requireAdminModulePermission("student-account-status"),
  candidateManagementRoutes);

router.use(
  "/user-management",
  authMiddleware,
  requireAdminModulePermission("student-account-status"),
  candidateManagementRoutes
);

router.use(
  "/student-accounts",
  authMiddleware,
  requireAdminModulePermission("student-account-status"),
  candidateManagementRoutes
);

router.use(
  "/student-management",
  authMiddleware,
  requireAdminModulePermission("student-account-status"),
  candidateManagementRoutes
);

router.use("/dashboard", 
  authMiddleware,
  requireAdminModulePermission("dashboard"), 
  dashboardRouter);
  
export default router;
