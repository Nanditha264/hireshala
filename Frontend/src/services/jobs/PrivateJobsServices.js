import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Get jobs for authenticated candidate
 * @param {Object} params - { page, limit, search, department, category, workMode }
 */
export async function getPrivateJobs(params = {}) {
    try {
        const response = await PrivateApi.get("/jobs", { params });
        return ApiResponseMessage.success(response.data);
    } catch (error) {
        return ApiResponseMessage.err(error);
    }
}

/**
 * Get job details by ID for authenticated candidate
 * @param {string} id
 */
export async function getPrivateJobById(id) {
    try {
        const response = await PrivateApi.get(`/jobs/${id}`);
        return ApiResponseMessage.success(response.data);
    } catch (error) {
        return ApiResponseMessage.err(error);
    }
}
