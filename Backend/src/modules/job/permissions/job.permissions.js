import ApiError from "../../../utils/apiError.util.js";
import {ROLES} from "../../../constants/roles.constant.js";

export const allowPublicJobAccess = (req, res, next) => {
  next();
};


export const allowRecruiter = (req, res, next) => {
  if (req.user?.role !== ROLES.RECRUITER) {
    throw new ApiError(
      403,
      "Forbidden: Only recruiters can access this resource."
    );
  }
  next();
};

export const allowAdmin = (req, res, next) => {
  if (req.user?.role !== ROLES.ADMIN) {
    throw new ApiError(
      403,
      "Forbidden: Only admins can access this resource."
    );
  }
  next();
};

export const allowRecruiterOrAdmin = (req, res, next) => {
  if (
    req.user?.role !== ROLES.RECRUITER &&
    req.user?.role !== ROLES.ADMIN
  ) {
    throw new ApiError(
      403,
      "Forbidden: Only recruiters or admins can access this resource."
    );
  }
  next();
};