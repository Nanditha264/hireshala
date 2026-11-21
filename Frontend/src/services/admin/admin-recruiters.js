import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Fetch one page of recruiter accounts for the Admin "Recruiter Accounts" page.
 * Endpoint: GET /api/v1/admin/recruiters
 * Errors are surfaced by the calling page, so the global error toast is skipped.
 * @param {Object} params - { page, limit (max 100), search, status, dateRange }
 */
export async function getAdminRecruiters(params = {}) {
  try {
    const response = await PrivateApi.get("/admin/recruiters", { params, skipToast: true });
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    console.error("Failed to fetch admin recruiters:", error);
    return ApiResponseMessage.err(error);
  }
}

/**
 * Fetch full details of a single recruiter account.
 * Endpoint: GET /api/v1/admin/recruiter-management/:recruiterId
 * @param {string} recruiterId
 */
export async function getAdminRecruiterById(recruiterId) {
  try {
    const response = await PrivateApi.get(
      `/admin/recruiter-management/${recruiterId}`,
      { skipToast: true },
    );
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    console.error(`Failed to fetch recruiter ${recruiterId}:`, error);
    return ApiResponseMessage.err(error);
  }
}

/**
 * Update a recruiter's verification status (admin only).
 * Endpoint: PATCH /api/v1/admin/recruiter-management/:recruiterId/status
 * @param {string} recruiterId
 * @param {string} status - under_review | approved | rejected | on_hold
 */
export async function updateAdminRecruiterStatus(recruiterId, status) {
  try {
    const response = await PrivateApi.patch(
      `/admin/recruiter-management/${recruiterId}/status`,
      { status },
      { skipToast: true },
    );
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    console.error(`Failed to update recruiter ${recruiterId} status:`, error);
    return ApiResponseMessage.err(error);
  }
}
