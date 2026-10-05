import { ROLES } from "../../../../constants/roles.constant.js";
import ApiError from "../../../../utils/apiError.util.js";
import { requireAccessPermission } from "../../../../middlewares/sub-admin-access.middleware.js";

export const allowAdmin = (req, res, next) => {
  if (req.user?.role === "subadmin") {
    return requireAccessPermission("career-guidance", req.method === "GET" ? "view" : "edit")(req, res, next);
  }
  if (req.user?.role !== ROLES.ADMIN) {
    throw new ApiError(
      403,
      "Forbidden: Only admins can access this resource."
    );
  }
  next();
};
