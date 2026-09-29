// ============================================================
// Recruiter My Postings - Sample Data
// ============================================================
// This file contains the temporary/static data used by the
// My Postings page.
//
// Keeping the data separately from the UI components makes it
// easier to replace this sample data with API data later
// without changing the component structure.
// ============================================================


// ============================================================
// Statistics Cards Data
// ============================================================
// Used by the StatCards component to display:
// 1. Total Listings
// 2. Active Jobs
// 3. Under Review
// 4. Jobs Closed
//
// The "icon" value is used by StatCards.jsx to determine which
// icon should be displayed.
// ============================================================

export const statsData = [
  {
    id: 1,
    label: "Total Listings",
    value: "04",
    icon: "briefcase",

    // Light blue background for the Total Listings icon.
    iconBackground: "bg-blue-50",

    // Blue color for the briefcase icon.
    iconColor: "text-blue-600",
  },

  {
    id: 2,
    label: "Active Jobs",
    value: "02",
    icon: "check",

    // Light green background for the Active Jobs icon.
    iconBackground: "bg-emerald-50",

    // Green color for the check icon.
    iconColor: "text-emerald-500",
  },

  {
    id: 3,
    label: "Under Review",
    value: "03",
    icon: "clock",

    // Light yellow background for the Under Review icon.
    iconBackground: "bg-amber-50",

    // Orange/yellow color for the clock icon.
    iconColor: "text-amber-500",
  },

  {
    id: 4,
    label: "Jobs Expired",
    value: "366",
    icon: "close",

    // Light red background for the Jobs Expired icon.
    iconBackground: "bg-red-50",

    // Red color for the close icon.
    iconColor: "text-red-500",
  },
];


// ============================================================
// My Listings Table Data
// ============================================================
// Used by the ListingsTable component.
//
// Each object represents one job posting shown in the
// recruiter's My Listings table.
//
// This is currently sample data and can later be replaced
// with data received from the backend/API.
// ============================================================

export const listingsData = [
  {
    id: 1,
    jobTitle: "Front-end Development",
    status: "Under Review",
    views: 100,
    datePosted: "2025-07-11",
  },

  {
    id: 2,
    jobTitle: "Senior Product Designer",
    status: "Onhold",
    views: 198,
    datePosted: "2026-05-04",
  },

  {
    id: 3,
    jobTitle: "Backend Developer (Node.js)",
    status: "Accepted",
    views: 274,
    datePosted: "2026-05-06",
  },

  {
    id: 4,
    jobTitle: "Senior Product Designer",
    status: "Onhold",
    views: 312,
    datePosted: "2026-05-02",
  },

  {
    id: 5,
    jobTitle: "Frontend Engineer (React)",
    status: "Rejected",
    views: 198,
    datePosted: "2026-05-04",
  },

  {
    id: 6,
    jobTitle: "Backend Developer (Node.js)",
    status: "Accepted",
    views: 274,
    datePosted: "2026-05-06",
  },

  {
    id: 7,
    jobTitle: "Senior Product Designer",
    status: "Under Review",
    views: 250,
    datePosted: "2026-05-02",
  },

  {
    id: 8,
    jobTitle: "Frontend Engineer (React)",
    status: "Under Review",
    views: 300,
    datePosted: "2026-05-03",
  },

  {
    id: 9,
    jobTitle: "Backend Developer (Node.js)",
    status: "Rejected",
    views: 274,
    datePosted: "2026-05-06",
  },

  {
    id: 10,
    jobTitle: "Senior Product Designer",
    status: "Accepted",
    views: 312,
    datePosted: "2026-05-02",
  },
];