 import ApiError from "../../../utils/apiError.util.js";

import {
  findRecruiterByUserId,
} from "../repositories/recruiter.repository.js";

import {
  createTicket,
  findTicketsByRecruiterId,
  findTicketByNumber,
  getTicketStatsByRecruiterId,
} from "../repositories/ticket.repository.js";


/**
 * Create a new support ticket
 */
export const createRecruiterTicket = async (
  userId,
  ticketData
) => {

  // Find recruiter profile
  const recruiter =
    await findRecruiterByUserId(userId);

  if (!recruiter) {
    throw new ApiError(
      404,
      "Recruiter profile not found"
    );
  }


  // Create ticket
  const ticket = await createTicket({
    recruiterId: recruiter._id,
    ...ticketData,
  });

  return ticket;
};


/**
 * Get all tickets raised by recruiter
 * Supports:
 * - search
 * - status
 * - pagination
 */
export const getRecruiterTickets = async (
  userId,
  filters
) => {

  // Find recruiter profile
  const recruiter =
    await findRecruiterByUserId(userId);

  if (!recruiter) {
    throw new ApiError(
      404,
      "Recruiter profile not found"
    );
  }


  return await findTicketsByRecruiterId(
    recruiter._id,
    filters
  );
};


/**
 * Get single recruiter ticket by ticket number
 * Example:
 * TKT-657237-620
 */
export const getRecruiterTicket = async (
  userId,
  ticketNumber
) => {

  // Find recruiter profile
  const recruiter =
    await findRecruiterByUserId(userId);

  if (!recruiter) {
    throw new ApiError(
      404,
      "Recruiter profile not found"
    );
  }


  const ticket =
    await findTicketByNumber(
      ticketNumber,
      recruiter._id
    );


  if (!ticket) {
    throw new ApiError(
      404,
      "Ticket not found"
    );
  }


  return ticket;
};


/**
 * Get recruiter ticket statistics
 * Used for:
 * - Total Tickets
 * - Open
 * - Resolved
 * - Pending
 */
export const getRecruiterTicketStats = async (
  userId
) => {

  // Find recruiter profile
  const recruiter =
    await findRecruiterByUserId(userId);


  if (!recruiter) {
    throw new ApiError(
      404,
      "Recruiter profile not found"
    );
  }


  return await getTicketStatsByRecruiterId(
    recruiter._id
  );
};