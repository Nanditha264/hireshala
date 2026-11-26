import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Fetch Corporate Launchpad enrollments with pagination and filters for Admin.
 * Endpoint: GET /api/v1/admin/enrollment-management/corporate-launchpad
 *
 * @param {Object} params - { page, limit, search, status, sortBy, sortOrder }
 */
export async function getCorporateLaunchpadEnrollments(params = {}) {
  try {
    const response = await PrivateApi.get(
      "/admin/enrollment-management/corporate-launchpad",
      {
        params,
        skipToast: true,
      }
    );
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}

/**
 * Fetch Corporate Launchpad enrollment statistics for Admin.
 * Endpoint: GET /api/v1/admin/enrollment-management/corporate-launchpad/stats
 */
export async function getCorporateLaunchpadEnrollmentStats() {
  try {
    const response = await PrivateApi.get(
      "/admin/enrollment-management/corporate-launchpad/stats",
      {
        skipToast: true,
      }
    );
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}

/**
 * Review a Corporate Launchpad application (approve or reject).
 * Endpoint: PATCH /api/v1/admin/enrollment-management/applications/:applicationId/review
 *
 * @param {string} applicationId - MongoDB _id of the CorporateLaunchpadApplication
 * @param {"ACCEPTED"|"REJECTED"} reviewStatus
 */
export async function reviewLaunchpadApplication(applicationId, reviewStatus) {
  try {
    const response = await PrivateApi.patch(
      `/admin/enrollment-management/applications/${applicationId}/review`,
      { reviewStatus },
      { skipToast: true }
    );
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}
export async function getCorporateLaunchpadEnrollmentProfile(enrollmentId) {
  try {
    const response = await PrivateApi.get(
      `/admin/enrollment-management/corporate-launchpad/${enrollmentId}`,
      {
        skipToast: true,
      }
    );
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}
