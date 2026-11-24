import asyncHandler from "../../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../../utils/apiResponse.util.js";
import { getJobApplicantsService } from "../services/job-applicants.service.js";

export const getJobApplicantsController = asyncHandler(async (req, res) => {
  const data = await getJobApplicantsService(req.validatedParams.jobId);

  res.json(new ApiResponse(200, data, "Job applicants fetched successfully"));
});

export default { getJobApplicantsController };
