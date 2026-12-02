// Small helpers used by both the Career Support Tickets and the Career Support Enrollments
// screens. Nothing here talks to the database.

export const DASH = "—";

/** The text, trimmed, or a dash when there is none. */
export const textOrDash = (value) => {
  const text = value === undefined || value === null ? "" : String(value).trim();
  return text || DASH;
};

/** "02 Dec 2026", or a dash when there is no date. */
export const formatDisplayDate = (date) =>
  date ? date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) : DASH;

const isSameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

/**
 * How many of the dates fall today, this month and this year. A row with no date counts
 * towards none of them.
 */
export const countByPeriod = (isoDates, now = new Date()) => {
  const counts = { today: 0, thisMonth: 0, thisYear: 0 };

  for (const iso of isoDates) {
    if (!iso) continue;
    const date = new Date(iso);
    if (date.getFullYear() !== now.getFullYear()) continue;

    counts.thisYear += 1;
    if (date.getMonth() !== now.getMonth()) continue;

    counts.thisMonth += 1;
    if (isSameDay(date, now)) counts.today += 1;
  }

  return counts;
};

/** Rows newest first by the given date field. Rows with no date go last. */
export const sortNewestFirst = (rows, field) =>
  [...rows].sort((a, b) => {
    const timeA = a[field] ? new Date(a[field]).getTime() : 0;
    const timeB = b[field] ? new Date(b[field]).getTime() : 0;
    return timeB - timeA;
  });
