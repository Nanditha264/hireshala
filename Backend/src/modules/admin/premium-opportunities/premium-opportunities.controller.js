import asyncHandler from "../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../utils/apiResponse.util.js";
import { getPremiumOpportunitiesService } from "./premium-opportunities.service.js";

export const getPremiumOpportunitiesController = asyncHandler(async (req, res) => {
  const result = await getPremiumOpportunitiesService(req.query);
  return res
    .status(200)
    .json(new ApiResponse(200, result, "Premium opportunities fetched successfully."));
});
