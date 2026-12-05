/**
 * Format ISO YYYY-MM-DD or existing string into "12 Oct 2025"
 */
export const formatDateDisplay = (isoStr) => {
  if (!isoStr) return "";
  const parts = String(isoStr).split("-");
  if (parts.length === 3) {
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    const day = Number.parseInt(parts[2], 10);
    const month = months[Number.parseInt(parts[1], 10) - 1] || parts[1];
    const year = parts[0];
    return `${day} ${month} ${year}`;
  }
  return isoStr;
};

/**
 * Converts Date object or (year, monthIndex, day) to "YYYY-MM-DD"
 */
export const toIsoDateString = (yearOrDate, monthIndex, day) => {
  if (yearOrDate instanceof Date) {
    const d = yearOrDate;
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const dayNum = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${dayNum}`;
  }
  const m = String(Number(monthIndex) + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${yearOrDate}-${m}-${d}`;
};

/**
 * User-facing summary label for date range trigger button
 */
export const formatDateRangeLabel = (start, end) => {
  if (start && end) {
    if (start === end) return formatDateDisplay(start);
    return `${formatDateDisplay(start)} - ${formatDateDisplay(end)}`;
  }
  if (start) {
    return `From ${formatDateDisplay(start)}`;
  }
  if (end) {
    return `Until ${formatDateDisplay(end)}`;
  }
  return "Select Date Range";
};

/**
 * Dynamic Presets anchored to current real-time year & date (or optional referenceDate)
 */
export const getDynamicPresets = (referenceDate = null) => {
  const now = referenceDate ? new Date(referenceDate) : new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const todayStr = toIsoDateString(now);

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = toIsoDateString(yesterday);

  const d7 = new Date(now);
  d7.setDate(d7.getDate() - 6);
  const d7Str = toIsoDateString(d7);

  const d30 = new Date(now);
  d30.setDate(d30.getDate() - 29);
  const d30Str = toIsoDateString(d30);

  const thisMonthStart = toIsoDateString(new Date(currentYear, currentMonth, 1));
  const thisMonthEnd = toIsoDateString(new Date(currentYear, currentMonth + 1, 0));

  const lastMonthStart = toIsoDateString(new Date(currentYear, currentMonth - 1, 1));
  const lastMonthEnd = toIsoDateString(new Date(currentYear, currentMonth, 0));

  const thisYearStart = toIsoDateString(new Date(currentYear, 0, 1));
  const thisYearEnd = toIsoDateString(new Date(currentYear, 11, 31));

  return [
    { id: "today", label: "Today", start: todayStr, end: todayStr },
    { id: "yesterday", label: "Yesterday", start: yesterdayStr, end: yesterdayStr },
    { id: "last7", label: "Last 7 Days", start: d7Str, end: todayStr },
    { id: "last30", label: "Last 30 Days", start: d30Str, end: todayStr },
    { id: "thisMonth", label: "This Month", start: thisMonthStart, end: thisMonthEnd },
    { id: "lastMonth", label: "Last Month", start: lastMonthStart, end: lastMonthEnd },
    { id: "thisYear", label: "This Year", start: thisYearStart, end: thisYearEnd },
    { id: "all", label: "All Time", start: "", end: "" },
  ];
};

