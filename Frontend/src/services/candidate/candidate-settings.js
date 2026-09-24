import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/* ================= EMAIL PREFERENCES ================= */

async function getEmailPreferences() {
  try {
    const response = await PrivateApi.get(
      "/email-preferences"
    );

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

async function updateEmailPreferences(data) {
  try {
    const response = await PrivateApi.patch(
      "/email-preferences",
      data
    );

    return ApiResponseMessage.success(response.data);
  } catch (err) {
    return ApiResponseMessage.err(err);
  }
}

export {
  getEmailPreferences,
  updateEmailPreferences,
};