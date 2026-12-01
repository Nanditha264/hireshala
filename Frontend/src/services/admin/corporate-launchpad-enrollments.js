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
export async function reviewLaunchpadApplication(
  applicationId,
  reviewStatus,
  rejectionReason
) {
  try {
    const payload = rejectionReason
      ? { reviewStatus, rejectionReason }
      : { reviewStatus };
    const response = await PrivateApi.patch(
      `/admin/enrollment-management/applications/${applicationId}/review`,
      payload,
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

/**
 * Update Corporate Launchpad enrollment lifecycle status (approve, reject, onboard, etc.).
 * Endpoint: PATCH /api/v1/admin/enrollment-management/corporate-launchpad/:enrollmentId/status
 */
export async function updateLaunchpadEnrollmentStatus(enrollmentId, payload) {
  try {
    const response = await PrivateApi.patch(
      `/admin/enrollment-management/corporate-launchpad/${enrollmentId}/status`,
      payload,
      { skipToast: true }
    );
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}

/**
 * Record an offline installment payment for a Corporate Launchpad enrollment.
 * Endpoint: POST /api/v1/admin/enrollment-management/corporate-launchpad/:enrollmentId/payments
 */
export async function recordLaunchpadOfflinePayment(enrollmentId, payload) {
  try {
    const response = await PrivateApi.post(
      `/admin/enrollment-management/corporate-launchpad/${enrollmentId}/payments`,
      payload,
      { skipToast: true }
    );
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}

/**
 * Update an existing offline installment payment for a Corporate Launchpad enrollment.
 * Endpoint: PATCH /api/v1/admin/enrollment-management/corporate-launchpad/:enrollmentId/payments/:paymentId
 */
export async function updateLaunchpadOfflinePayment(
  enrollmentId,
  paymentId,
  payload
) {
  try {
    const response = await PrivateApi.patch(
      `/admin/enrollment-management/corporate-launchpad/${enrollmentId}/payments/${paymentId}`,
      payload,
      { skipToast: true }
    );
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}

/**
 * Delete an offline installment payment from a Corporate Launchpad enrollment.
 * Endpoint: DELETE /api/v1/admin/enrollment-management/corporate-launchpad/:enrollmentId/payments/:paymentId
 */
export async function deleteLaunchpadOfflinePayment(enrollmentId, paymentId) {
  try {
    const response = await PrivateApi.delete(
      `/admin/enrollment-management/corporate-launchpad/${enrollmentId}/payments/${paymentId}`,
      { skipToast: true }
    );
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}
