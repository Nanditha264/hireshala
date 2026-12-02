import CareerGuidance, { PAYMENT_STATUSES } from "../../../career-guidance/models/career-guidance.model.js";
import { loadCandidatesById } from "./candidate-lookup.service.js";
import {
  buildEnrollmentRow,
  buildEnrollmentStats,
  sortEnrollmentRows,
} from "../utils/career-support-enrollments.utils.js";

// Only what the screen shows, so the student's whole profile is never loaded.
const CANDIDATE_FIELDS =
  "userId firstName lastName personal.contactNumber academics.higherEducation.collegeName";

/** Every student who has paid for a Career Support plan, newest first, with the screen's totals. */
export const getCareerSupportEnrollmentsService = async () => {
  const bookings = await CareerGuidance.find({ paymentStatus: PAYMENT_STATUSES.SUCCESS }).lean();
  const candidates = await loadCandidatesById(bookings.map((booking) => booking.candidateId), CANDIDATE_FIELDS);
  const now = new Date();

  const rows = bookings.map((booking) =>
    buildEnrollmentRow({ booking, candidate: candidates.get(String(booking.candidateId)), now })
  );

  const enrollments = sortEnrollmentRows(rows);
  return { enrollments, stats: buildEnrollmentStats(enrollments, now) };
};
