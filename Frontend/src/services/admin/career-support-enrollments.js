import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Every student who has paid for a Career Support plan, newest first, with the plan, the
 * enrollment and expiry dates, Active or Expired status, and the totals shown at the top
 * of the admin screen.
 * Endpoint: GET /api/v1/admin/career-guidance/enrollment-records
 *
 * The screen shows its own message when this fails, so no error pop-up is raised here.
 */
export async function getCareerSupportEnrollments() {
  try {
    const response = await PrivateApi.get("/admin/career-guidance/enrollment-records", {
      skipToast: true,
    });
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}
