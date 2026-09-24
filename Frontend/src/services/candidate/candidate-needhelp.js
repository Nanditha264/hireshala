import privateApi from "../../utils/privateApi";
import API from "../../utils/api";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

async function submitNeedHelp(payload, isLoggedIn = false) {
  try {
    const apiClient = isLoggedIn ? privateApi : API;

    const response = await apiClient.post(
      "/premium/need-help",
      payload
    );

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    console.error("Need help submission failed:", err);

    return ApiResponseMessage.err(err);
  }
}

export { submitNeedHelp };
