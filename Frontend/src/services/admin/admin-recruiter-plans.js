import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Fetch paginated recruiter plans and KPI summary counts for Admin Recruiter Plan Management.
 * Endpoint: GET /api/v1/admin/recruiter-management/plans
 * @param {Object} params - { search, filter, page, limit }
 */
export async function getAdminRecruiterPlans(params = {}) {
  try {
    const response = await PrivateApi.get("/admin/recruiter-management/plans", {
      params,
      skipToast: true,
    });
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    console.error("Failed to fetch recruiter plans:", error);
    return ApiResponseMessage.err(error);
  }
}

/**
 * Fetch full details and current plan config for a single recruiter.
 * Endpoint: GET /api/v1/admin/recruiter-management/plans/:recruiterId
 * @param {string} recruiterId
 */
export async function getAdminRecruiterPlanById(recruiterId) {
  try {
    const response = await PrivateApi.get(
      `/admin/recruiter-management/plans/${recruiterId}`,
      { skipToast: true }
    );
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    console.error(`Failed to fetch recruiter plan ${recruiterId}:`, error);
    return ApiResponseMessage.err(error);
  }
}

/**
 * Update a recruiter's plan configuration (Default, Disabled, or Custom).
 * Endpoint: PATCH /api/v1/admin/recruiter-management/plans/:recruiterId
 * @param {string} recruiterId
 * @param {Object} payload
 */
export async function updateAdminRecruiterPlan(recruiterId, payload) {
  try {
    const response = await PrivateApi.patch(
      `/admin/recruiter-management/plans/${recruiterId}`,
      payload,
      { skipToast: true }
    );
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    console.error(`Failed to update recruiter plan ${recruiterId}:`, error);
    return ApiResponseMessage.err(error);
  }
}
