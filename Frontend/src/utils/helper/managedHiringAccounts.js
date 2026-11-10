export const MANAGED_HIRING_ACCOUNTS_KEY = "managed_hiring_hr_accounts";

export const DEFAULT_MANAGED_HR_ACCOUNTS = [
  {
    id: "hr_default_recruiter",
    hrId: "HSMR-100",
    name: "Managed Hiring Recruiter",
    email: "recruiter@hireshala.com",
    password: "Hireshala@2024",
    mobile: "98765 43200",
    initials: "MH",
    role: "Talent Acquisition HR",
    portalExpiry: "2027-12-31",
    jobPostingLimit: 50,
    today: 0,
    thisMonth: 0,
    thisYear: 0,
    allTime: 0,
    paymentCollectedThisMonth: "0",
    status: "Active",
    paidApplicationsThisMonth: 0,
    amountThisMonth: 0,
    categories: ["Internships", "Fresher jobs"],
    isManagedHiring: true,
    postedJobs: [],
  },
];

const encodeBase64Url = (obj) => {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
};

/**
 * Retrieve persisted Managed Hiring HR accounts from localStorage.
 * Seeds storage with fallbackList if nothing is persisted yet.
 */
export function getStoredHrAccounts(fallbackList = []) {
  try {
    const raw = localStorage.getItem(MANAGED_HIRING_ACCOUNTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
    if (Array.isArray(fallbackList) && fallbackList.length > 0) {
      localStorage.setItem(
        MANAGED_HIRING_ACCOUNTS_KEY,
        JSON.stringify(fallbackList)
      );
    }
  } catch (err) {
    console.warn("Failed to read stored HR accounts:", err);
  }
  return Array.isArray(fallbackList) ? fallbackList : [];
}

/**
 * Persist Managed Hiring HR accounts to localStorage.
 */
export function saveStoredHrAccounts(accounts) {
  try {
    if (Array.isArray(accounts)) {
      localStorage.setItem(
        MANAGED_HIRING_ACCOUNTS_KEY,
        JSON.stringify(accounts)
      );
    }
  } catch (err) {
    console.warn("Failed to save HR accounts:", err);
  }
}

/**
 * Find an HR account by email (case-insensitive).
 */
export function findManagedHiringHrByEmail(email) {
  const normalized = String(email || "").trim().toLowerCase();
  if (!normalized) return null;

  const accounts = getStoredHrAccounts([]);
  const storedMatch = accounts.find(
    (acc) => String(acc?.email || "").trim().toLowerCase() === normalized
  );
  if (storedMatch) return storedMatch;

  return (
    DEFAULT_MANAGED_HR_ACCOUNTS.find(
      (acc) => String(acc?.email || "").trim().toLowerCase() === normalized
    ) || null
  );
}

/**
 * Verify login credentials for an Admin-created Managed Hiring HR account.
 */
export function verifyManagedHiringHrLogin(email, password) {
  const hr = findManagedHiringHrByEmail(email);
  if (!hr) {
    return { matched: false, success: false };
  }

  // Only treat accounts that have a locally set password as local Managed Hiring HR accounts,
  // unless they were explicitly created with credentials.
  if (!hr.password) {
    return { matched: false, success: false, hr };
  }

  if (String(hr.status || "").toLowerCase() === "inactive") {
    return {
      matched: true,
      success: false,
      message:
        "Your Managed Hiring HR account is inactive. Please contact Admin.",
    };
  }

  if (hr.portalExpiry) {
    const expiryDate = new Date(hr.portalExpiry);
    expiryDate.setHours(23, 59, 59, 999);
    if (!Number.isNaN(expiryDate.getTime()) && expiryDate < new Date()) {
      return {
        matched: true,
        success: false,
        message:
          "Your Managed Hiring portal validity has expired. Please contact Admin.",
      };
    }
  }

  if (hr.password !== password) {
    return {
      matched: true,
      success: false,
      message: "Invalid email or password.",
    };
  }

  return {
    matched: true,
    success: true,
    hr,
  };
}

/**
 * Build a structurally valid local JWT for frontend-created Managed Hiring HR accounts.
 */
export function createLocalManagedHiringJwt(hr) {
  const nowSec = Math.floor(Date.now() / 1000);
  const header = encodeBase64Url({ alg: "HS256", typ: "JWT" });
  const payload = encodeBase64Url({
    id: hr.id,
    hrId: hr.hrId,
    email: hr.email,
    name: hr.name,
    role: "recruiter",
    portalMode: "managed_hiring",
    isLocalManagedHiring: true,
    iat: nowSec,
    exp: nowSec + 60 * 60 * 24 * 7,
  });
  return `${header}.${payload}.managed-hiring-local`;
}

/**
 * Returns true when current session is an Admin-created local Managed Hiring HR session.
 */
export function isLocalManagedHiringSession() {
  try {
    return localStorage.getItem("managedHiringLocalSession") === "true";
  } catch {
    return false;
  }
}

