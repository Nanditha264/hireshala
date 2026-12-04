import asyncHandler from "../../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../../utils/apiResponse.util.js";
import { getVacancySummaryService } from "../services/vacancies.service.js";

export const getVacancySummaryController = asyncHandler(async (req, res) => {
  const summary = await getVacancySummaryService();

  res.json(new ApiResponse(200, summary, "Vacancy summary fetched successfully"));
});
