import ApiResponse from "../../../../utils/apiResponse.util.js";
import asyncHandler from "../../../../utils/asyncHandler.util.js";
import { getInternshipApplicantsService } from "../services/internship-applicants.service.js";

export const getInternshipApplicantsController = asyncHandler(async (req, res) => {
  const data = await getInternshipApplicantsService(req.validatedParams.id);

  return res
    .status(200)
    .json(new ApiResponse(200, data, "Internship applicants fetched successfully."));
});

export default { getInternshipApplicantsController };
