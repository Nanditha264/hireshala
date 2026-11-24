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

/**
 * Toggle student account block / unblock status
 * @param {string} id - Candidate MongoDB _id
 * @param {{ isBlocked: boolean, reason?: string }} payload
 */
export async function toggleStudentStatus(id, payload = {}) {
  try {
    const response = await API.patch(
      `/admin/candidate-management/students/${id}/status`,
      payload
    );
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Failed to toggle student status:", err);
    return ApiResponseMessage.err(err);
  }
}

/**
 * Soft-delete a student account
 * @param {string} id - Candidate MongoDB _id
 */
export async function deleteStudent(id) {
  try {
    const response = await API.delete(
      `/admin/candidate-management/students/${id}`
    );
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Failed to delete student:", err);
    return ApiResponseMessage.err(err);
  }
}

/**
 * Fetch a single student's full profile dossier
 * @param {string} id - Candidate MongoDB _id
 */
export async function getStudentById(id) {
  try {
    const response = await API.get(
      `/admin/candidate-management/students/${id}`
    );
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Failed to fetch student profile:", err);
    return ApiResponseMessage.err(err);
  }
}

/**
 * Manually create a new student / candidate account from the admin portal
 * @param {object} data - Candidate form data
 */
export async function createStudent(data) {
  try {
    const response = await API.post(
      `/admin/candidate-management/students`,
      data
    );
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Failed to create student:", err);
    return ApiResponseMessage.err(err);
  }
}

/**
 * Fetch candidate analytics distribution (monthly trend, degrees, states, completion)
 */
export async function getStudentAnalytics(params = {}) {
  try {
    const response = await API.get("/admin/candidate-management/analytics", {
      params,
    });
    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Failed to fetch student analytics:", err);
    return ApiResponseMessage.err(err);
  }
}

export default {
  getCandidateAccountStats,
  getCandidatesList,
  exportCandidatesData,
  toggleStudentStatus,
  deleteStudent,
  getStudentById,
  createStudent,
  getStudentAnalytics,
};
