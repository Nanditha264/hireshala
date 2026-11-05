import API from "../../utils/api";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Fetch candidate account stats for user management
 */
export async function getCandidateAccountStats(params = {}) {
  try {
    const response = await API.get("/admin/candidate-management/account-status/stats", {
      params,
    });
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Failed to fetch candidate account stats:", err);
    return ApiResponseMessage.err(err);
  }
}

/**
 * Fetch paginated list of students with filters
 */
export async function getCandidatesList(params = {}) {
  try {
    const response = await API.get("/admin/candidate-management/students", {
      params,
    });
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Failed to fetch candidates list:", err);
    return ApiResponseMessage.err(err);
  }
}

/**
 * Export student data
 */
export async function exportCandidatesData(params = {}) {
  try {
    const response = await API.get("/admin/candidate-management/students/export", {
      params,
    });
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Failed to export candidates data:", err);
    return ApiResponseMessage.err(err);
  }
}

export default {
  getCandidateAccountStats,
  getCandidatesList,
  exportCandidatesData,
};
