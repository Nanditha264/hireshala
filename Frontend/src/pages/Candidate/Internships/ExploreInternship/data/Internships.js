export const INTERNSHIPS = [];

export const FILTERS = [
  { key: "all", label: "All Internships" },
  { key: "REMOTE", label: "Remote" },
  { key: "HYBRID", label: "Hybrid" },
  { key: "ONSITE", label: "Onsite" },
];

// Normalize a workMode string to one of the filter buckets above
export function workModeBucket(workMode) {
  const w = (workMode || "").toUpperCase();
  if (w.includes("HYBRID")) return "HYBRID";
  if (w.includes("HOME") || w.includes("REMOTE")) return "REMOTE";
  return "ONSITE";
}