import ApiResponse from "../../../utils/apiResponse.util.js";
import asyncHandler from "../../../utils/asyncHandler.util.js";
import {
  getFiltersService,
  getSuggestionsService,
  getTrendingService,
  getClosingSoonService,
  getSimilarService,
  getCompanyInternshipsService,
} from "../services/internship-discovery.service.js";
import {
  saveInternshipService,
  unsaveInternshipService,
  getSavedInternshipsService,
  getApplicationStatusService,
  reportInternshipService,
  recordEventService,
  getRecommendedService,
  getInternshipAnalyticsService,
} from "../services/internship-engagement.service.js";

const ok = (res, data, message, status = 200) =>
  res.status(status).json(new ApiResponse(status, data, message));

export const getFiltersController = asyncHandler(async (req, res) =>
  ok(res, await getFiltersService(), "Filters fetched successfully."),
);

export const getSuggestionsController = asyncHandler(async (req, res) =>
  ok(res, await getSuggestionsService(req.validatedQuery.q), "Suggestions fetched successfully."),
);

export const getTrendingController = asyncHandler(async (req, res) =>
  ok(res, await getTrendingService(req.validatedQuery), "Trending internships fetched successfully."),
);

export const getClosingSoonController = asyncHandler(async (req, res) =>
  ok(res, await getClosingSoonService(req.validatedQuery), "Closing-soon internships fetched successfully."),
);

export const getSimilarController = asyncHandler(async (req, res) =>
  ok(
    res,
    await getSimilarService(req.validatedParams.id, req.validatedQuery),
    "Similar internships fetched successfully.",
  ),
);

export const getCompanyInternshipsController = asyncHandler(async (req, res) =>
  ok(
    res,
    await getCompanyInternshipsService(req.validatedParams.companyId, req.validatedQuery),
    "Company internships fetched successfully.",
  ),
);

export const saveInternshipController = asyncHandler(async (req, res) =>
  ok(res, await saveInternshipService(req.user.id, req.validatedParams.id), "Internship saved."),
);

export const unsaveInternshipController = asyncHandler(async (req, res) =>
  ok(res, await unsaveInternshipService(req.user.id, req.validatedParams.id), "Internship removed from saved."),
);

export const getSavedInternshipsController = asyncHandler(async (req, res) =>
  ok(res, await getSavedInternshipsService(req.user.id, req.validatedQuery), "Saved internships fetched successfully."),
);

export const getRecommendedController = asyncHandler(async (req, res) =>
  ok(res, await getRecommendedService(req.user.id, req.validatedQuery), "Recommended internships fetched successfully."),
);

export const getApplicationStatusController = asyncHandler(async (req, res) =>
  ok(
    res,
    await getApplicationStatusService(req.user.id, req.validatedParams.id),
    "Application status fetched successfully.",
  ),
);

export const reportInternshipController = asyncHandler(async (req, res) =>
  ok(
    res,
    await reportInternshipService(req.user.id, req.validatedParams.id, req.validatedBody),
    "Report submitted. Thank you.",
    201,
  ),
);

export const recordEventController = asyncHandler(async (req, res) =>
  ok(
    res,
    await recordEventService(req.validatedParams.id, req.validatedBody.type, {
      user: req.user,
      visitorKey: req.cookies?.vid || req.ip || "unknown",
    }),
    "Event recorded.",
    201,
  ),
);

export const getAnalyticsController = asyncHandler(async (req, res) =>
  ok(
    res,
    await getInternshipAnalyticsService(req.user, req.validatedParams.id, req.validatedQuery),
    "Analytics fetched successfully.",
  ),
);
