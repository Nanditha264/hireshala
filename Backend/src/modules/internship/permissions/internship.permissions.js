import ApiError from "../../../utils/apiError.util.js";

export const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(
        new ApiError(
          401,
          "Authentication required."
        )
      );
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(
          403,
          "You do not have permission to perform this action."
        )
      );
    }

    next();
  };
};

export const recruiterOnly = allowRoles("recruiter");

export const adminOnly = allowRoles("admin");

export const recruiterOrAdmin = allowRoles(
  "recruiter",
  "admin"
);