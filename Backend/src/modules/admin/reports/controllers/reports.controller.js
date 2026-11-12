import asyncHandler from "../../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../../utils/apiResponse.util.js";
import {
  getUsersReportService,
  getPaymentsReportService,
  getJobsReportService,
} from "../services/reports.service.js";

export const getUsersReportController = asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;
  const report = await getUsersReportService({ startDate, endDate });
  return res.status(200).json(
    new ApiResponse(200, report, "Users report generated successfully.")
  );
});

export const getPaymentsReportController = asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;
  const report = await getPaymentsReportService({ startDate, endDate });
  return res.status(200).json(
    new ApiResponse(200, report, "Payments report generated successfully.")
  );
});

export const getJobsReportController = asyncHandler(async (req, res) => {
  const { startDate, endDate } = req.query;
  const report = await getJobsReportService({ startDate, endDate });
  return res.status(200).json(
    new ApiResponse(200, report, "Jobs report generated successfully.")
  );
});
