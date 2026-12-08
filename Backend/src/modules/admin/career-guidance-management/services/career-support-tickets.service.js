import CareerGuidance, { PAYMENT_STATUSES } from "../../../career-guidance/models/career-guidance.model.js";
import { ensureLegacyTicketsBackfilled } from "../../../career-guidance/career-support-ticket-id.util.js";
import { loadCandidatesById } from "./candidate-lookup.service.js";
import ApiError from "../../../../utils/apiError.util.js";
import {
  buildTicketRow,
  buildTicketStats,
  sortTicketRows,
  ticketStatusFromUi,
} from "../utils/career-support-tickets.utils.js";

// Only what the screen shows, so the student's whole profile is never loaded.
const CANDIDATE_FIELDS =
  "userId firstName lastName personal.contactNumber personal.currentAddress personal.permanentAddress academics.higherEducation preferences.preferredJobTypes preferences.preferredRoles";

/** Every ticket raised by a student with a paid plan, newest first, with the screen's numbers. */
export const getCareerSupportTicketsService = async () => {
  await ensureLegacyTicketsBackfilled();
  const bookings = await CareerGuidance.find({
    paymentStatus: PAYMENT_STATUSES.SUCCESS,
    "tickets.0": { $exists: true },
  }).lean();

  const candidates = await loadCandidatesById(bookings.map((booking) => booking.candidateId), CANDIDATE_FIELDS, {
    populateUserStudentId: true,
  });

  const rows = bookings.flatMap((booking) =>
    (booking.tickets || []).map((ticket) =>
      buildTicketRow({ booking, ticket, candidate: candidates.get(String(booking.candidateId)) })
    )
  );

  const tickets = sortTicketRows(rows);
  return { tickets, stats: buildTicketStats(tickets) };
};

/**
 * Closes a ticket (counts as a used session, the same as when the student completes it)
 * or puts it back to pending.
 */
export const updateCareerSupportTicketStatusService = async (ticketObjectId, uiStatus) => {
  const booking = await CareerGuidance.findOne({ "tickets._id": ticketObjectId });
  if (!booking) throw new ApiError(404, "Ticket not found.", "TICKET_NOT_FOUND");

  const ticket = booking.tickets.id(ticketObjectId);
  const nextStatus = ticketStatusFromUi(uiStatus);

  // A student can only have one open ticket at a time, so one can't be reopened next to another.
  if (nextStatus === "In Progress") {
    const anotherOpen = booking.tickets.some(
      (other) => String(other._id) !== String(ticket._id) && other.status === "In Progress"
    );
    if (anotherOpen) {
      throw new ApiError(
        409,
        "This student already has another open ticket. Close it first.",
        "TICKET_ALREADY_OPEN"
      );
    }
  }

  ticket.status = nextStatus;
  ticket.completedAt = nextStatus === "Completed" ? new Date() : null;
  await booking.save();

  const candidates = await loadCandidatesById([booking.candidateId], CANDIDATE_FIELDS, {
    populateUserStudentId: true,
  });
  return buildTicketRow({
    booking: booking.toObject(),
    ticket: ticket.toObject(),
    candidate: candidates.get(String(booking.candidateId)),
  });
};
