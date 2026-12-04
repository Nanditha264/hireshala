const DATE_FORMAT_OPTIONS = {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
};

/**
 * Formats an enquiry's submission timestamp, falling back to submittedDate or "—".
 */
export function formatSubmittedDate(enquiry) {
  if (!enquiry) return "—";
  if (enquiry.createdAt) {
    const parsed = new Date(enquiry.createdAt);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toLocaleString("en-IN", DATE_FORMAT_OPTIONS);
    }
  }
  return enquiry.submittedDate || "—";
}

