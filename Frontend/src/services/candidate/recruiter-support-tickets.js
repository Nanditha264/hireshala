import privateApi from "../../utils/privateApi";
import ApiResponseMessage from "../../utils/helper/apiResponseMessage";

// Create recruiter support ticket
async function createTicket(payload) {
  try {
    const response = await privateApi.post(
      "/recruiter/tickets",
      payload
    );

    return ApiResponseMessage.success(
      response.data
    );
  } catch (err) {
    console.error(
      "Create support ticket failed:",
      err
    );

    return ApiResponseMessage.err(err);
  }
}

// Get recruiter tickets
async function getTickets(page = 1, limit = 10) {
  try {
    const response = await privateApi.get(
      `/recruiter/tickets?page=${page}&limit=${limit}`
    );

    return ApiResponseMessage.success(
      response.data
    );
  } catch (err) {
    console.error(
      "Get support tickets failed:",
      err
    );

    return ApiResponseMessage.err(err);
  }
}

// Get recruiter ticket statistics
async function getTicketStats() {
  try {
    const response = await privateApi.get(
      "/recruiter/tickets/stats"
    );

    return ApiResponseMessage.success(
      response.data
    );
  } catch (err) {
    console.error(
      "Get support ticket stats failed:",
      err
    );

    return ApiResponseMessage.err(err);
  }
}

// Get recruiter ticket by ticket number
async function getTicketByNumber(ticketNumber) {
  try {
    const response = await privateApi.get(
      `/recruiter/tickets/${ticketNumber}`
    );

    return ApiResponseMessage.success(
      response.data
    );
  } catch (err) {
    console.error(
      "Get support ticket failed:",
      err
    );

    return ApiResponseMessage.err(err);
  }
}

export {
  createTicket,
  getTickets,
  getTicketStats,
  getTicketByNumber,
};