import ApiError from "../../../utils/apiError.util.js";

export const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(
        new ApiError(
          401,
          "Authentication required.",
          "AUTH_REQUIRED"
        )
      );
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new ApiError(
          403,
          "You do not have permission to perform this action.",
          "FORBIDDEN"
        )
      );
    }

    next();
  };
};

export const recruiterOnly = allowRoles("recruiter");

export const candidateOnly = allowRoles("candidate", "student");

export const adminOnly = allowRoles("admin");

export const recruiterOrAdmin = allowRoles(
  "recruiter",
  "admin"
);