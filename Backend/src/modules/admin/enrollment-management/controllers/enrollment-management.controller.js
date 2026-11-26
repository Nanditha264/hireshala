import asyncHandler from "../../../../utils/asyncHandler.util.js";
import ApiError from "../../../../utils/apiError.util.js";
import ApiResponse from "../../../../utils/apiResponse.util.js";
import {
  getEnrollmentStatsService,
  getEnrollmentsService,
  exportEnrollmentsCsvService,
  getRefundsService,
  getRefundStatsService,
  syncRefundRequests,
  updateRefundStatusService,
  getInternshipEnrollmentProfileService,
  createLaunchpadEnrollment as createLaunchpadEnrollmentService,
  updateLaunchpadApplicationReviewStatus as updateLaunchpadApplicationReviewStatusService,
  getLaunchpadEnrollmentStats as getLaunchpadEnrollmentStatsService,
  getLaunchpadEnrollments as getLaunchpadEnrollmentsService,
  getLaunchpadEnrollmentProfile as getLaunchpadEnrollmentProfileService,
} from "../services/enrollment-management.service.js";


const createLaunchpadEnrollment = asyncHandler(async (req, res) => {
  const { applicationId } = req.params;

  if (!applicationId) {
    throw new ApiError(400, "Application ID is required.");
  }

  const enrollment =
    await createLaunchpadEnrollmentService(applicationId);

  return res.status(201).json({
    success: true,
    message: "Launchpad enrollment created successfully.",
    data: enrollment,
  });
});

const updateLaunchpadApplicationReviewStatus = asyncHandler(
  async (req, res) => {
    const { applicationId } = req.params;
    const { reviewStatus } = req.body;

    if (!applicationId) {
      throw new ApiError(400, "Application ID is required.");
    }

    if (!reviewStatus) {
      throw new ApiError(400, "Review status is required.");
    }

    const updatedApplication =
      await updateLaunchpadApplicationReviewStatusService(
        applicationId,
        reviewStatus
      );

    return res.status(200).json({
      success: true,
      message: `Application ${reviewStatus.toLowerCase()} successfully.`,
      data: updatedApplication,
    });
  }
);

const getLaunchpadEnrollmentStats = asyncHandler(
  async (req, res) => {
    const stats =
      await getLaunchpadEnrollmentStatsService();

    return res.status(200).json({
      success: true,
      message:
        "Corporate Launchpad enrollment statistics fetched successfully.",
      data: stats,
    });
  }
);

const getLaunchpadEnrollments = asyncHandler(async (req, res) => {
  const {
    page,
    limit,
    search,
    status,
    companyId,
    sortBy,
    sortOrder,
  } = req.query;

  const result =
    await getLaunchpadEnrollmentsService({
      page,
      limit,
      search,
      status,
      companyId,
      sortBy,
      sortOrder,
    });

  return res.status(200).json({
    success: true,
    message: "Corporate Launchpad enrollments fetched successfully.",
    data: result.enrollments,
    pagination: result.pagination,
  });
});

const getLaunchpadEnrollmentProfile = asyncHandler(
  async (req, res) => {
    const { enrollmentId } = req.params;

    const profile =
      await getLaunchpadEnrollmentProfileService(
        enrollmentId
      );

    return res.status(200).json({
      success: true,
      message:
        "Corporate Launchpad enrollment profile fetched successfully.",
      data: profile,
    });
  }
);

// for intership program
export const getEnrollmentStatsController = asyncHandler(async (req, res) => {
  const stats = await getEnrollmentStatsService();

  return res.status(200).json(
    new ApiResponse(
      200,
      stats,
      "Enrollment statistics fetched successfully"
    )
  );
});

export const getEnrollmentsController = asyncHandler(async (req, res) => {
  const data = await getEnrollmentsService(req.validatedQuery);

  return res.status(200).json(
    new ApiResponse(
      200,
      data,
      "Enrolled students fetched successfully"
    )
  );
});

export const exportEnrollmentsController = asyncHandler(async (req, res) => {
  const csvData = await exportEnrollmentsCsvService(req.validatedQuery);

  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.attachment(`enrollments-export-${Date.now()}.csv`);

  return res.status(200).send(csvData);
});

export const getRefundsController = asyncHandler(async (req, res) => {
  const data = await getRefundsService(req.validatedQuery);

  return res.status(200).json(
    new ApiResponse(
      200,
      data,
      "Refund requests fetched successfully"
    )
  );
});

export const getRefundStatsController = asyncHandler(async (req, res) => {
  const stats = await getRefundStatsService();

  return res.status(200).json(
    new ApiResponse(
      200,
      stats,
      "Refund statistics fetched successfully"
    )
  );
});

export const syncRefundRequestsController = asyncHandler(async (req, res) => {
  await syncRefundRequests();
  return res.status(200).json(
    new ApiResponse(200, null, "Refund requests synchronized successfully.")
  );
});

export const updateRefundStatusController = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!id) {
    throw new ApiError(400, "Refund request ID is required.");
  }

  const updatedRefund = await updateRefundStatusService(id, status);

  return res.status(200).json(
    new ApiResponse(
      200,
      updatedRefund,
      `Refund request status updated to ${status.toUpperCase()} successfully`
    )
  );
});

export const getInternshipEnrollmentProfileController = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id) {
    throw new ApiError(400, "Internship enrollment ID is required.");
  }

  const profile = await getInternshipEnrollmentProfileService(id);

  return res.status(200).json(
    new ApiResponse(
      200,
      profile,
      "Internship enrollment profile fetched successfully"
    )
  );
});

export default {
  createLaunchpadEnrollment,
  updateLaunchpadApplicationReviewStatus,
  getLaunchpadEnrollmentStats,
  getLaunchpadEnrollments,
  getLaunchpadEnrollmentProfile,
  getRefundsController,
  getRefundStatsController,
  syncRefundRequestsController,
  updateRefundStatusController,
  getInternshipEnrollmentProfileController,
};

