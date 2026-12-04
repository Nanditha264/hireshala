/** Static UI configuration only. All rows and filter values come from the API. */
export const SELECTION_TABS = [
  { id: "all", label: "All Selections" },
  { id: "Internship", label: "Internships (Companies)" },
  { id: "Company Job Posting", label: "Jobs (Companies)" },
  { id: "Premium Opportunities", label: "Premium Opportunities" },
];

export const ALL_FILTERS = Object.freeze({
  company: "All companies",
  location: "All locations",
  workMode: "All work modes",
  joiningStatus: "All statuses",
  recruiter: "All recruiters",
});

export const EMPTY_FILTER_OPTIONS = Object.freeze({
  companies: [ALL_FILTERS.company],
  locations: [ALL_FILTERS.location],
  workModes: [ALL_FILTERS.workMode],
  joiningStatuses: [ALL_FILTERS.joiningStatus],
  recruiters: [ALL_FILTERS.recruiter],
});

/** Strip the client-side "All ..." sentinel before sending filters to the API. */
export const toApiFilterValue = (value, sentinel) => {
  const text = String(value || "").trim();
  return text === sentinel ? "" : text;
};
