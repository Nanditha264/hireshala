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


const getOrEnsureRecruiter = async (userId) => {
  let recruiter = await findRecruiterByUserId(userId);
  if (!recruiter) {
    try {
      const User = (await import("../../auth/models/user.model.js")).default;
      const Recruiter = (await import("../models/recruiter.model.js")).default;
      const user = await User.findById(userId);
      if (user) {
        recruiter = await Recruiter.create({
          userId: user._id,
          firstName: user.firstName || "Recruiter",
          lastName: user.lastName || "User",
          companyName: user.companyName || "Organization",
          companyEmail: user.email,
          contactNumber: user.phoneNumber || "0000000000",
          whatsappNumber: user.phoneNumber || "0000000000",
          profileCompleted: false,
        });
      }
    } catch {}
  }
  return recruiter;
};

/**
 * Create a new support ticket
 */
export const createRecruiterTicket = async (
  userId,
  ticketData
) => {
  const recruiter = await getOrEnsureRecruiter(userId);

  if (!recruiter) {
    throw new ApiError(
      404,
      "Recruiter profile not found"
    );
  }

  const finalDescription = ticketData.description || ticketData.message || "Support Request";

  // Create ticket
  const ticket = await createTicket({
    recruiterId: recruiter._id,
    ...ticketData,
    description: finalDescription,
    message: finalDescription,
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
  const recruiter = await getOrEnsureRecruiter(userId);

  if (!recruiter) {
    return { tickets: [], pagination: { total: 0, page: 1, limit: 10, totalPages: 0 } };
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
  const recruiter = await getOrEnsureRecruiter(userId);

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
  const recruiter = await getOrEnsureRecruiter(userId);

  if (!recruiter) {
    return { total: 0, open: 0, resolved: 0, pending: 0 };
  }

  return await getTicketStatsByRecruiterId(
    recruiter._id
  );
};