import ApiError from "../../../utils/apiError.util.js";
import Job from "../../job/models/job.model.js";
import Internship from "../../internship/models/internship.model.js";

/**
 * Legacy emails kept only for backward-compatibility with existing DB records
 * that pre-date the isManagedHiringHr / isAdminManaged flag system.
 * Do NOT add new emails here — all new accounts are identified by DB flags.
 */
export const KNOWN_MANAGED_HIRING_EMAILS = [
  "recruiter@hireshala.com",
  "rishab@hireshala.com",
  "offers-demo-recruiter@hireshala.com",
];

/**
 * Check whether a recruiter record or email represents a Managed Hiring HR account.
 */
export const isManagedHiringRecruiter = (recruiter, email = "") => {
  if (!recruiter && !email) return false;

  // Primary DB-flag checks (all new accounts use these)
  if (recruiter?.isManagedHiringHr === true) {
    return true;
  }

  if (recruiter?.isAdminManaged === true) {
    return true;
  }

  if (typeof recruiter?.managedHiringHrId === "string" && recruiter.managedHiringHrId.trim().length > 0) {
    return true;
  }

  // Legacy email fallback (only for old pre-flag accounts)
  const normalizedEmail = (
    email ||
    recruiter?.personalEmail ||
    recruiter?.companyEmail ||
    ""
  ).toLowerCase().trim();

  if (normalizedEmail && KNOWN_MANAGED_HIRING_EMAILS.includes(normalizedEmail)) {
    return true;
  }

  return false;
};

/**
 * Enforces Managed Hiring HR limits, expiration, and account status before posting jobs/internships.
 */
export const enforceManagedHiringHrAccess = async (recruiter, email = "") => {
  if (!isManagedHiringRecruiter(recruiter, email)) {
    return;
  }

  // 1. Account status validation
  if (recruiter?.accountStatus === "rejected") {
    throw new ApiError(403, "Account is disabled. Please contact the administrator.");
  }

  // 2. Portal access expiry validation
  if (recruiter?.portalExpiry) {
    const expiryDate = new Date(recruiter.portalExpiry);
    if (!Number.isNaN(expiryDate.getTime()) && expiryDate <= new Date()) {
      throw new ApiError(
        403,
        "Managed Hiring portal access has expired. Please contact the administrator."
      );
    }
  }

  // 3. Job posting limit enforcement
  const limit = typeof recruiter?.jobPostingLimit === "number" && recruiter.jobPostingLimit > 0
    ? recruiter.jobPostingLimit
    : 25;

  if (recruiter?._id) {
    const [publishedJobsCount, publishedInternshipsCount] = await Promise.all([
      Job.countDocuments({
        recruiterId: recruiter._id,
        status: { $in: ["PUBLISHED", "Active", "ACTIVE"] },
      }),
      Internship.countDocuments({
        recruiterId: recruiter._id,
        status: { $in: ["PUBLISHED", "Active", "ACTIVE"] },
      }),
    ]);

    const totalActive = publishedJobsCount + publishedInternshipsCount;
    if (totalActive >= limit) {
      throw new ApiError(
        400,
        `Job posting limit of ${limit} reached for this account (Current active: ${totalActive}). Please contact the administrator to increase your limit.`
      );
    }
  }
};

export default {
  KNOWN_MANAGED_HIRING_EMAILS,
  isManagedHiringRecruiter,
  enforceManagedHiringHrAccess,
};
