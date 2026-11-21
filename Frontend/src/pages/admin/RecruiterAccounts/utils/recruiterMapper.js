import { lookup, pad, toDateOnly } from "../../../../utils/helper/adminMapperUtils";

/**
 * Backend accountStatus -> label used by the Recruiter Accounts UI.
 * "on_hold" is shown under "Pending Verification" because the page has no
 * dedicated on-hold tab; the raw value is kept in `accountStatus`.
 */
const BACKEND_TO_UI_STATUS = {
  under_review: "Pending Verification",
  on_hold: "Pending Verification",
  approved: "Verified",
  rejected: "Rejected",
};

/**
 * Status label chosen in the UI -> accountStatus accepted by
 * PATCH /admin/recruiter-management/:recruiterId/status.
 * Labels with no backend equivalent ("Blacklist", "Incomplete profiles")
 * are not listed and resolve to null.
 */
const UI_TO_BACKEND_STATUS = {
  verified: "approved",
  approved: "approved",
  rejected: "rejected",
  "pending verification": "under_review",
};

const toDateTime = (value) => {
  const date = toDateOnly(value);
  if (!date) return "Never";
  const d = new Date(value);
  return `${date} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

const getInitials = (text) =>
  String(text || "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

export const toBackendRecruiterStatus = (uiStatus) =>
  lookup(UI_TO_BACKEND_STATUS, String(uiStatus || "").trim().toLowerCase());

export const toUiRecruiterStatus = (backendStatus) =>
  lookup(BACKEND_TO_UI_STATUS, backendStatus) || BACKEND_TO_UI_STATUS.under_review;

/**
 * Convert one row of GET /admin/recruiters into the shape the Recruiter
 * Accounts table and detail views already read.
 */
export const mapBackendRecruiter = (item) => {
  const id = String(item.id || item._id);
  const company = item.companyName || "";
  const email = item.companyEmail || item.personalEmail || "";

  return {
    id,
    uniqueId: `HSR-${id.slice(-6).toUpperCase()}`,
    name: item.recruiterName || "",
    company,
    companyInitials: getInitials(company),
    organizationName: company,
    email,
    personalEmail: item.personalEmail || "",
    officialCompanyEmail: item.companyEmail || "",
    mobile: item.contactNumber || "",
    contactNo: item.contactNumber || "",
    accountCreationDate: toDateOnly(item.joiningDate),
    lastLogin: toDateTime(item.lastLogin),
    status: toUiRecruiterStatus(item.accountStatus),
    accountStatus: item.accountStatus || "under_review",
    designation: "",
    location: "",
    companySize: "",
    website: "",
    industry: "",
    accessStatus: "Not blocked",
    accessBlocked: false,
  };
};

export const mapBackendRecruiters = (items) =>
  (Array.isArray(items) ? items : []).map(mapBackendRecruiter);

/**
 * Merge the extra fields returned by GET /admin/recruiter-management/:id
 * (location, industry, website, company size ...) into a list row.
 */
export const mergeRecruiterDetails = (recruiter, details) => {
  if (!details) return recruiter;
  const location = details.location;
  const locationText =
    location && typeof location === "object"
      ? [location.city, location.state].filter(Boolean).join(", ")
      : location || "";

  return {
    ...recruiter,
    industry: details.industry || recruiter.industry || "",
    companySize: details.companySize || recruiter.companySize || "",
    website: details.website || recruiter.website || "",
    websiteUrl: details.website || recruiter.websiteUrl || "",
    location: locationText || recruiter.location || "",
    workLocation: locationText || recruiter.workLocation || "",
  };
};
