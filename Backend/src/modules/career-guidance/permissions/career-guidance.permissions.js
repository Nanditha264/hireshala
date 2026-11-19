import { ROLES } from "../../../constants/roles.constant.js";
import ApiError from "../../../utils/apiError.util.js";

export const requireGuidanceCandidate = (req, _res, next) => {
  if (!req.user?.id) return next(new ApiError(401, "Authentication required.", "UNAUTHORIZED"));
  const role = String(req.user.role || "").toLowerCase();
  if (
    role !== ROLES.CANDIDATE &&
    role !== ROLES.STUDENT &&
    role !== ROLES.ADMIN &&
    role !== ROLES.SUB_ADMIN &&
    role !== "superadmin"
  ) {
    return next(new ApiError(403, "Only candidates can access their guidance bookings.", "FORBIDDEN"));
  }
  next();
};
