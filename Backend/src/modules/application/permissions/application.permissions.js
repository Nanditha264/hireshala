import { ROLES } from "../../../constants/roles.constant.js";
import ApiError from "../../../utils/apiError.util.js";

const requireRole = (roles, message) => (req, _res, next) => {
  if (!roles.includes(String(req.user?.role || "").toLowerCase())) {
    return next(new ApiError(403, message));
  }
  next();
};

export const requireCandidate = requireRole(
  [ROLES.CANDIDATE, ROLES.STUDENT],
  "Only candidates or students can access this resource.",
);

export const requireRecruiter = requireRole(
  [ROLES.RECRUITER],
  "Only recruiters can access this resource.",
);
