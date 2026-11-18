import API from "../../utils/api";
import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Fetch verified companies directory for Admin Dashboard
 * Endpoint: GET /api/v1/companies/directory (Public endpoint, uses API instance)
 * @param {Object} params - Query params (page, limit, search, companyType, industry)
 */
export async function getDirectoryCompanies(params = {}) {
  try {
    const response = await API.get("/companies/directory", { params });
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    console.error("Failed to fetch directory companies:", error);
    return ApiResponseMessage.err(error);
  }
}

/**
 * Fetch unlisted companies awaiting approval for Admin Dashboard
 * Endpoint: GET /api/v1/companies/not-listed
 * @param {Object} params - Query params (page, limit, search)
 */
export async function getNotListedCompanies(params = {}) {
  try {
    const response = await PrivateApi.get("/companies/not-listed", { params });
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    console.error("Failed to fetch not listed companies:", error);
    return ApiResponseMessage.err(error);
  }
}

/**
 * Promote / approve a pending company to verified directory
 * Endpoint: PATCH /api/v1/companies/:id/promote
 * @param {string} id - MongoDB ObjectId of the pending company
 * @param {Object} promotionData - Updated company details (organizationName, website, logo, companyType, etc.)
 */
export async function promoteCompany(id, promotionData = {}) {
  try {
    const response = await PrivateApi.patch(`/companies/${id}/promote`, promotionData);
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    console.error(`Failed to promote company ${id}:`, error);
    return ApiResponseMessage.err(error);
  }
}

/**
 * Delete a pending company record
 * Endpoint: DELETE /api/v1/companies/:id
 * @param {string} id - MongoDB ObjectId of the pending company
 */
export async function deleteCompany(id) {
  try {
    const response = await PrivateApi.delete(`/companies/${id}`);
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    console.error(`Failed to delete company ${id}:`, error);
    return ApiResponseMessage.err(error);
  }
}
