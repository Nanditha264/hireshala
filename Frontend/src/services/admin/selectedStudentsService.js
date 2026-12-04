import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Fetch live student selections for the admin selection tracker.
 * Endpoint: GET /api/v1/admin/selected-students
 * @param {Object} params - { type, search, company, location, workMode, joiningStatus, recruiter, dateFrom, dateTo, page, limit }
 */
export async function getSelectedStudents(params = {}) {
  try {
    const response = await PrivateApi.get("/admin/selected-students", {
      params,
      skipToast: true,
    });
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}
