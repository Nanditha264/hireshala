/**
 * Small helpers shared by the admin pages that map backend records to what the UI reads
 * (Posted Jobs, Posted Internships and Recruiter Accounts).
 */

export const pad = (n) => String(n).padStart(2, "0");

/**
 * Format a date-like value as YYYY-MM-DD in local time.
 * Returns an empty string for a missing or invalid value.
 */
export const toDateOnly = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

/**
 * Own-property lookup, so inherited keys such as "constructor" or "__proto__"
 * never match. Returns null when the key is not present.
 */
export const lookup = (map, key) => (Object.hasOwn(map, key) ? map[key] : null);
