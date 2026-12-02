import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Fetch summary totals for the Admin "Total Vacancies" page.
 * Endpoint: GET /api/v1/admin/vacancies/summary
 */
export async function getAdminVacanciesSummary() {
  try {
    const response = await PrivateApi.get("/admin/vacancies/summary", {
      skipToast: true,
    });
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    console.error("Failed to fetch admin vacancies summary:", error);
    return ApiResponseMessage.err(error);
  }
}
