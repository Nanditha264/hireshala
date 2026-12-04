import asyncHandler from "../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../utils/apiResponse.util.js";
import { getSelectedStudentsService } from "./selected-students.service.js";

export const getSelectedStudentsController = asyncHandler(async (req, res) => {
  const result = await getSelectedStudentsService(req.query);
  return res
    .status(200)
    .json(new ApiResponse(200, result, "Selected students fetched successfully."));
});
