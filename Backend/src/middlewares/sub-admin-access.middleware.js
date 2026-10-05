import { ROLES } from "../constants/roles.constant.js";
import ApiError from "../utils/apiError.util.js";
import asyncHandler from "../utils/asyncHandler.util.js";
import {
  assertSubAdminPermission,
  getSubAdminAuthState,
} from "../modules/admin/access-management/services/access-management.service.js";


export const subAdminAccountMiddleware = asyncHandler(async (req, _res, next) => {
  if (!req.user) throw new ApiError(401, "Authentication required");

  if (req.user.role === ROLES.SUB_ADMIN) {
    req.subAdminProfile = await getSubAdminAuthState(req.user.id);
  }

  next();
});

export const requireAccessPermission = (module, action) => asyncHandler(async (req, _res, next) => {
  if (!req.user) throw new ApiError(401, "Authentication required");
  if (req.user.role === ROLES.ADMIN) return next();
  if (req.user.role !== ROLES.SUB_ADMIN) throw new ApiError(403, "Sub-admin access required");

  if (!req.subAdminProfile) {
    req.subAdminProfile = await getSubAdminAuthState(req.user.id);
  }
  assertSubAdminPermission(req.subAdminProfile, module, action);
  next();
});
