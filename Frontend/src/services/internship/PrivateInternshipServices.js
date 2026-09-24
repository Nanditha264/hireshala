import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Get internships for authenticated candidate
 * @param {Object} params - { page, limit, search, department, category, workMode }
 */
export async function getPrivateInternships(params = {}) {
  try {
    const response = await PrivateApi.get("/internship", { params });
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}

/**
 * Get internship details by ID for authenticated candidate
 * @param {string} id
 */
export async function getPrivateInternshipById(id) {
  try {
    const response = await PrivateApi.get(`/internship/${id}`);
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}
