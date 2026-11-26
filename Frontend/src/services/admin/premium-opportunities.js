import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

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
