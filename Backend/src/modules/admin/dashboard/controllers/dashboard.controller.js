import asyncHandler from "../../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../../utils/apiResponse.util.js";
import {
  getOverviewStatsService,
  getPendingVerificationsService,
  getRevenueDistributionService,
  getEnrollmentAnalyticsService,
  getSupportTicketsService,
  getNewUsersTodayService,
} from "../services/dashboard.service.js";

export const getOverviewStatsController = asyncHandler(async (req, res) => {
  const stats = await getOverviewStatsService();

  res.json(new ApiResponse(200, stats, "Overview statistics fetched successfully"));
});

export const getPendingVerificationsController = asyncHandler(async (req, res) => {
  const stats = await getPendingVerificationsService();

  res.json(new ApiResponse(200, stats, "Pending verification counts fetched successfully"));
});

export const getRevenueDistributionController = asyncHandler(async (req, res) => {
  const query = req.validatedQuery;

  const revenue = await getRevenueDistributionService(query);

  res.json(new ApiResponse(200, revenue, "Revenue distribution fetched successfully"));
});

export const getEnrollmentAnalyticsController = asyncHandler(async (req, res) => {
  const query = req.validatedQuery;

  const analytics = await getEnrollmentAnalyticsService(query);

  res.json(new ApiResponse(200, analytics, "Enrollment analytics fetched successfully"));
});

export const getSupportTicketsController = asyncHandler(async (req, res) => {
  const stats = await getSupportTicketsService();

  res.json(new ApiResponse(200, stats, "Support ticket stats fetched successfully"));
});

export const getNewUsersController = asyncHandler(async (req, res) => {
  const { date } = req.validatedQuery;

  const stats = await getNewUsersTodayService(date);

  res.json(new ApiResponse(200, stats, "New user registrations fetched successfully"));
});


export default {
  getOverviewStatsController,
  getPendingVerificationsController,
  getRevenueDistributionController,
  getEnrollmentAnalyticsController,
  getSupportTicketsController,
  getNewUsersController,
};
