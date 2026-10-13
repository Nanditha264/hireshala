import API from "../../utils/api";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Submit Managed Hiring Request ("Talk to Hiring Team")
 * Public API for companies to submit hiring requirements to HireShala team.
 * Endpoint: POST /api/v1/managed/hiring
 * @param {Object} payload
 */
export async function submitManagedHiring(payload) {
  try {
    const response = await API.post("/managed/hiring", payload);
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    console.error("❌ [API Service] Error sending managed hiring request:", error);
    return ApiResponseMessage.err(error);
  }
}
