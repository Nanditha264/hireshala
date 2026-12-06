import asyncHandler from "../../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../../utils/apiResponse.util.js";
import { getVacanciesListService, getVacancySummaryService } from "../services/vacancies.service.js";

export const getVacancySummaryController = asyncHandler(async (req, res) => {
  const summary = await getVacancySummaryService();

  res.json(new ApiResponse(200, summary, "Vacancy summary fetched successfully"));
});

export const getVacanciesListController = asyncHandler(async (req, res) => {
  const payload = await getVacanciesListService();

  res.json(new ApiResponse(200, payload, "Active vacancies fetched successfully"));
});
