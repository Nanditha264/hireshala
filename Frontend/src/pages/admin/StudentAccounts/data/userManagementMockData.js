// User Management Data Configuration & Filter Options

export const DEFAULT_USER_STATS = {
  totalAccountsCreated: "0",
  accountsCreatedToday: "0",
  accountsCreatedThisMonth: "0",
  accountsCreatedThisYear: "0",
  incompleteProfile: "0",
  completedProfile: "0",
};

export const GENDER_OPTIONS = ["All Genders", "Female", "Male", "Other"];

export const PASSING_YEAR_OPTIONS = [
  "All Years",
  "2026",
  "2025",
  "2024",
  "2023",
  "2022",
  "2021",
  "2020",
];

export const STATE_OPTIONS = [
  "All States",
  "Maharashtra",
  "Delhi",
  "Karnataka",
  "Uttar Pradesh",
  "Tamil Nadu",
  "Gujarat",
  "Rajasthan",
  "Madhya Pradesh",
  "West Bengal",
  "Bihar",
  "Punjab",
  "Haryana",
  "Kerala",
  "Telangana",
];

export const PERCENTAGE_RANGE_OPTIONS = [
  "Above 60%",
  "Below 60%",
];

export const DEGREE_OPTIONS = [
  "All Degrees",
  "B.Tech",
  "B.E.",
  "B.A.",
  "B.Com",
  "B.Sc.",
  "BBA",
  "BCA",
  "MCA",
  "M.Tech",
  "MBA",
];

export const EXPERIENCE_OPTIONS = ["All Options", "Yes", "No"];

export const TOTAL_EXPERIENCE_OPTIONS = [
  "All Ranges",
  "0-1 yrs",
  "1-2 yrs",
  "2-3 yrs",
  "3+ yrs",
];

// Empty list - all user data is now fetched live from the backend API
export const MOCK_USERS_DATA = [];
