import ApiError from "../utils/apiError.util.js";
import asyncHandler from "../utils/asyncHandler.util.js";
import { ROLES } from "../constants/roles.constant.js";
import { requireAccessPermission } from "./sub-admin-access.middleware.js";

const MODULE_ALIASES = {
  payments: "payment-management",
  recruiters: "recruiter-account-status",
  "recruiter-management": "recruiter-account-management",
  "content-management": "content-management",
  "career-guidance": "career-guidance",
  "internship-list": "internship-posted-list",
  "job-management": "job-posted-list",
  "premium-management": "premium-internship-program",
  "enrollment-management": "enroll-internship-program",
  "candidate-management": "student-account-status",
};

const actionForMethod = (method) => ({
  GET: "view",
  POST: "create",
  PUT: "edit",
  PATCH: "edit",
  DELETE: "delete",
}[method] || "view");

// Use this when a module is mounted directly from app.js and therefore does
// not already have adminMiddleware inside its router.
export const requireAdminModulePermission = (module) => asyncHandler(
  async (req, res, next) => {
    await requireAccessPermission(module, actionForMethod(req.method))(req, res, next);
  },
);

export const adminMiddleware = asyncHandler(
  async (req, res, next) => {
    if (!req.user) {
      throw new ApiError(
        401,
        "Authentication required"
      );
    }

    if (req.user.role === ROLES.SUB_ADMIN) {
      const segment = req.baseUrl.split("/").findLast(Boolean);
      const module = MODULE_ALIASES[segment];
      if (module) return requireAccessPermission(module, actionForMethod(req.method))(req, res, next);
    }

    if (req.user.role !== ROLES.ADMIN) {
      throw new ApiError(
        403,
        "Admin access required"
      );
    }

    next();
  }
);

// export const adminMiddleware = asyncHandler(
//   async (req, res, next) => {
//     console.log("🔥 ADMIN MIDDLEWARE HIT");
//     console.log("ROLE:", req.user?.role);

//     if (!req.user) {
//       throw new ApiError(
//         401,
//         "Authentication required"
//       );
//     }

//     // TEMPORARILY DISABLED ADMIN ROLE CHECK
//     next();
//   }
// );
