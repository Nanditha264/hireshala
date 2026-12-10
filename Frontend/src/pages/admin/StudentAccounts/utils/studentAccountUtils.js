const DEGREE_SHORT_MAP = new Map([
  ["master of business administration (mba)", "MBA"],
  ["master of business administration", "MBA"],
  ["bachelor of technology", "B.Tech"],
  ["bachelor of technology (b.tech)", "B.Tech"],
  ["bachelor of engineering", "B.E."],
  ["bachelor of engineering (b.e.)", "B.E."],
  ["master of technology", "M.Tech"],
  ["master of technology (m.tech)", "M.Tech"],
  ["bachelor of computer applications", "BCA"],
  ["bachelor of computer applications (bca)", "BCA"],
  ["master of computer applications", "MCA"],
  ["master of computer applications (mca)", "MCA"],
  ["bachelor of science", "B.Sc."],
  ["bachelor of science (b.sc.)", "B.Sc."],
  ["master of science", "M.Sc."],
  ["master of science (m.sc.)", "M.Sc."],
  ["bachelor of business administration", "BBA"],
  ["bachelor of business administration (bba)", "BBA"],
  ["bachelor of commerce", "B.Com"],
  ["bachelor of commerce (b.com)", "B.Com"],
  ["master of commerce", "M.Com"],
  ["master of commerce (m.com)", "M.Com"],
  ["bachelor of arts", "B.A."],
  ["master of arts", "M.A."],
]);

/**
 * Formats verbose degree titles into concise labels for uniform table columns.
 */
export const formatDegreeDisplay = (degree) => {
  if (!degree || String(degree).trim() === "" || String(degree).trim() === "N/A") {
    return "N/A";
  }
  const trimmed = String(degree).trim();
  return DEGREE_SHORT_MAP.get(trimmed.toLowerCase()) || trimmed;
};

/**
 * Formats a user's lastLogin timestamp into a readable date, or "Never" if absent.
 */
export const formatLastLogin = (value) => {
  if (!value) return "Never";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return String(value);
  }
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

/**
 * Resolves profile completion percentage (20% per section across 5 profile pages = 100%).
 */
export const resolveProfilePercentage = (student = {}) => {
  const raw = student.profileCompletionPercentage ?? student.profilePercentage;
  if (raw !== undefined && raw !== null && raw !== "") {
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) {
      return Math.min(100, Math.max(0, Math.round(parsed)));
    }
  }

  if (student.profileCompleted === true) return 100;
  return 0;
};

export const normalizePercentage = (v) => {
  if (!v || v === "N/A") return "N/A";
  if (v === "Above 60%" || v === "Below 60%") return v;
  const n = Number.parseFloat(String(v).replace("%", ""));
  if (Number.isNaN(n)) return v;
  return n >= 60 ? "Above 60%" : "Below 60%";
};

export const resolveCandidateStatus = (s) => {
  if (s.status === "Blocked" || s.isBlocked) return "Blocked";
  if (s.status === "Complete Profile" || s.status === "Completed" || s.profileCompleted === true) {
    return "Complete Profile";
  }
  return "Incomplete Profile";
};

export const resolveRoleLookingFor = (s) => {
  const candidates = [
    s.preferredRoles,
    s.preferredDomains,
    s.whichRoleLookingFor,
    s.role,
    s.preferredProfile,
    s.lookingFor,
  ];
  for (const val of candidates) {
    if (Array.isArray(val) && val.length > 0) {
      return val.join(", ");
    }
    if (typeof val === "string" && val.trim() !== "" && val.trim() !== "N/A") {
      return val.trim();
    }
  }
  return "N/A";
};

export const resolveOpportunities = (s) => {
  const opp = s.opportunities || s.opportunity || s.preferences?.preferredJobTypes;
  if (Array.isArray(opp)) return opp.join(", ") || "N/A";
  return opp ? String(opp) : "N/A";
};

export const resolveWorkMode = (s) => {
  const mode = s.workMode || s.preferredWorkMode || s.preferences?.workMode;
  if (Array.isArray(mode)) return mode.join(", ") || "N/A";
  return mode ? String(mode) : "N/A";
};

export const resolveUniqueId = (s = {}) => {
  if (s.uniqueId && String(s.uniqueId).trim() !== "" && s.uniqueId !== "N/A") {
    return String(s.uniqueId).trim();
  }
  const rawUserId = s.userId && typeof s.userId === "object" ? s.userId._id : s.userId;
  const refId = rawUserId || s.candidateId || s._id || s.id;
  if (refId) {
    return `HS${String(refId).slice(-6).toUpperCase()}`;
  }
  return "N/A";
};

const resolveExperienceFlag = (nestedValue, flatValue) => {
  if (nestedValue === undefined || nestedValue === null) {
    return flatValue || "No";
  }

  if (typeof nestedValue === "string") {
    const normalized = nestedValue.trim().toLowerCase();
    if (normalized === "yes" || normalized === "true") return "Yes";
    if (normalized === "no" || normalized === "false") return "No";
  }

  return nestedValue ? "Yes" : "No";
};

export const normalizeCandidateRecord = (s, idx, currentPage = 1, pageSize = 10) => ({
  id: s._id || s.candidateId || idx + 1,
  _id: s._id || s.candidateId,
  candidateId: s.candidateId || s._id,
  userId: s.userId,
  sNo: (currentPage - 1) * pageSize + idx + 1,
  name: s.name || `${s.firstName || ""} ${s.lastName || ""}`.trim() || "Candidate",
  uniqueId: resolveUniqueId(s),
  email: s.email || "N/A",
  mobileNo: s.mobileNo || s.contactNumber || "N/A",
  gender: s.gender || "N/A",
  passingYear: s.passingYear || "N/A",
  currentState: s.currentState || s.state || "N/A",
  currentCity: s.currentCity || s.city || "N/A",
  birthplaceState: s.birthplaceState || s.birthplace || "N/A",
  collegeState: s.collegeState || s.collegeLocation || "N/A",
  tenthPercentage: normalizePercentage(s.tenthPercentage),
  twelfthPercentage: normalizePercentage(s.twelfthPercentage),
  collegeName: s.collegeName || s.college || "N/A",
  degree: s.degree || s.course || "N/A",
  branch: s.branch || "N/A",
  internshipExp: resolveExperienceFlag(
    s.experience?.hasInternshipExperience,
    s.internshipExp
  ),
  fullTimeExp: resolveExperienceFlag(
    s.experience?.hasFullTimeExperience,
    s.fullTimeExp
  ),
  totalExp:
    s.experience?.totalExperience ||
    s.experience?.workingExperience ||
    s.totalExp ||
    "0-1 yrs",
  preferredProfile: s.preferredProfile || s.lookingFor || "N/A",
  whichRoleLookingFor: resolveRoleLookingFor(s),
  opportunities: resolveOpportunities(s),
  workMode: resolveWorkMode(s),
  openToWork: s.openToWork !== undefined ? s.openToWork : true,
  isBlocked: Boolean(s.isBlocked || s.status === "Blocked"),
  status: resolveCandidateStatus(s),
  profileCompleted: Boolean(
    s.profileCompleted || s.status === "Complete Profile" || s.status === "Completed"
  ),
  profilePercentage: resolveProfilePercentage(s),
  lastLogin: formatLastLogin(s.lastLogin || s.lastActive),
  createdAt: s.createdAt ? String(s.createdAt).slice(0, 10) : "N/A",
});

/**
 * Generates and triggers a CSV download from headers and row arrays,
 * releasing the temporary Blob URL immediately after triggering download.
 */
export const downloadCsvFile = (headers, rows, filename) => {
  const escapeCell = (val) => `"${String(val ?? "").replaceAll('"', '""')}"`;
  const csvLines = [
    headers.join(","),
    ...rows.map((row) => row.map(escapeCell).join(",")),
  ];
  const csvBody = csvLines.join("\n");
  const blob = new Blob([csvBody], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const canUseObjectUrl = typeof URL?.createObjectURL === "function";
  const href = canUseObjectUrl
    ? URL.createObjectURL(blob)
    : `data:text/csv;charset=utf-8,${encodeURIComponent(csvBody)}`;

  try {
    link.setAttribute("href", href);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } finally {
    if (canUseObjectUrl && typeof URL?.revokeObjectURL === "function") {
      URL.revokeObjectURL(href);
    }
  }
};
