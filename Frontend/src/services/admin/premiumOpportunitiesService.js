import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Fetch live premium opportunities for the admin listing.
 * Endpoint: GET /api/v1/admin/premium-opportunities
 * @param {Object} params - { search, type, status, page, limit }
 */
export async function getPremiumOpportunities(params = {}) {
  try {
    const response = await PrivateApi.get("/admin/premium-opportunities", {
      params,
      skipToast: true,
    });
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}
