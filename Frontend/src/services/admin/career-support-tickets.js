import PrivateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

/**
 * Every career support ticket raised by students with a paid plan, newest first, with each
 * student's profile details and the totals shown at the top of the admin screen.
 * Endpoint: GET /api/v1/admin/career-guidance/tickets
 *
 * The screen shows its own message when this fails, so no error pop-up is raised here.
 */
export async function getCareerSupportTickets() {
  try {
    const response = await PrivateApi.get("/admin/career-guidance/tickets", { skipToast: true });
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}

/**
 * Closes a career support ticket, or puts it back to pending.
 * Endpoint: PATCH /api/v1/admin/career-guidance/tickets/:ticketId/status
 *
 * @param {string} ticketId the ticket's id
 * @param {"Pending"|"Closed"} status
 */
export async function updateCareerSupportTicketStatus(ticketId, status) {
  try {
    const response = await PrivateApi.patch(
      `/admin/career-guidance/tickets/${encodeURIComponent(ticketId)}/status`,
      { status },
      { skipToast: true }
    );
    return ApiResponseMessage.success(response.data);
  } catch (error) {
    return ApiResponseMessage.err(error);
  }
}
