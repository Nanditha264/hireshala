import mongoose from "mongoose";

import asyncHandler from "../../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../../utils/apiResponse.util.js";
import ApiError from "../../../../utils/apiError.util.js";
import { applyRecruiterAccessAction } from "../services/recruiter-access.service.js";

export const updateRecruiterAccessController = asyncHandler(async (req, res) => {
  const { recruiterId } = req.params;
  const { action, reason } = req.body || {};

  if (!mongoose.isValidObjectId(recruiterId)) {
    throw new ApiError(400, "A valid recruiter ID is required");
  }

  const result = await applyRecruiterAccessAction({
    recruiterId,
    action,
    reason,
    adminId: req.user?.id,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, result, "Recruiter access updated successfully"));
});
