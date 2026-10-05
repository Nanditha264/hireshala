import ApiError from "../../../utils/apiError.util.js";

const getUserId = (user) => user?._id || user?.id;

export const canAccessNotifications = (req, res, next) => {
  if (!getUserId(req.user)) {
    throw new ApiError(401, "Unauthorized access.");
  }

  next();
};
