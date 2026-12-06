import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Fetch unified real-time analytics across all 9 Admin Master Dashboard sections.
 * Supports optional Section 02 filters: { month, date }.
 */
export async function getMasterAdminDashboard(params = {}, config = {}) {
  try {
    const query = {};
    if (params.month) query.month = params.month;
    if (params.date) query.date = params.date;

    const res = await PrivateApi.get("/admin/dashboard/master", {
      params: query,
      skipToast: true,
      ...config,
    });
    const payload = res.data?.data ?? res.data ?? {};
    return ApiResponseMessage.success(payload);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}

export default {
  getMasterAdminDashboard,
};
