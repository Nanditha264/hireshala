import ROLES from "../../../constants/roles.constant.js";
import ApiError from "../../../utils/apiError.util.js";

const normalizeRole = (role) =>
   String(role || "").trim().toLowerCase();

// Allows only authenticated recruiters to access offer-related routes.
export const requireRecruiterOfferAccess = (req, res, next) =>
   {
  if (normalizeRole(req.user?.role) !== ROLES.RECRUITER)
  {
     return next(new ApiError(403, "Only recruiters can access offers."));
  }

  next();
};
