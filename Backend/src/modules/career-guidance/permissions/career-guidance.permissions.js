import { ROLES } from "../../../constants/roles.constant.js";
import ApiError from "../../../utils/apiError.util.js";

export const requireGuidanceCandidate = (req, _res, next) => {
  if (!req.user?.id) return next(new ApiError(401, "Authentication required."));
  if (req.user.role !== ROLES.CANDIDATE) {
    return next(new ApiError(403, "Only candidates can access their guidance bookings."));
  }
  next();
};
