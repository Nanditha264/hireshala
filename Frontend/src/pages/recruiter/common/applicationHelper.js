/**
 * Normalizes raw application status to standard display status
 */
export const normalizeStatus = (rawStatus) => {
  if (!rawStatus) return "New";
  const key = String(rawStatus).toLowerCase().replace(/[\s-]+/g, "_");
  const map = {
    new: "New",
    applied: "Applied",
    shortlisted: "Shortlisted",
    interview_scheduled: "Interview Scheduled",
    interview: "Interview Scheduled",
    under_review: "Under Review",
    rejected: "Rejected",
    accepted: "Selected",
    selected: "Selected",
    joining_pending: "Joining Pending",
    offer_accepted: "Offer Accepted",
    joined: "Joined",
    not_joined: "Not Joined",
    offer_declined: "Offer Declined",
  };
  return map[key] || rawStatus;
};

/**
 * Formats date into readable string (e.g., 04 Oct 2026)
 */
export const formatDisplayDate = (dateVal) => {
  if (!dateVal) return "";
  try {
    const d = new Date(dateVal);
    if (Number.isNaN(d.getTime())) return String(dateVal);
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return String(dateVal);
  }
};

/**
 * Formats date to YYYY-MM-DD
 */
export const formatDateISO = (dateStr) => {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return dateStr;
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  } catch {
    return dateStr;
  }
};

/**
 * Maps raw backend application item into standard candidate UI object
 */
export const mapRecruiterApplication = (item, idx = 0, defaultStatus = "New") => {
  if (!item) return null;

  const candidateInfo =
    item.candidate || item.candidateId || item.applicant || item.user || {};
  const jobInfo =
    item.job ||
    item.jobId ||
    item.internship ||
    item.internshipId ||
    item.opportunity ||
    item.opportunityId ||
    {};

  const isIntern =
    item.applicationType === "INTERNSHIP" ||
    Boolean(item.internship) ||
    Boolean(item.internshipId) ||
    (item.type || "").toLowerCase() === "internship";

  const rawStatus = item.status || defaultStatus;
  const normalizedStatus = normalizeStatus(rawStatus);

  const candidateName =
    candidateInfo.fullName ||
    candidateInfo.name ||
    (candidateInfo.firstName
      ? `${candidateInfo.firstName} ${candidateInfo.lastName || ""}`.trim()
      : "") ||
    candidateInfo.userId?.fullName ||
    candidateInfo.userId?.name ||
    item.candidateName ||
    item.applicantName ||
    item.name ||
    (candidateInfo.email ? candidateInfo.email.split("@")[0] : "") ||
    "Candidate";

  const roleName =
    jobInfo.title ||
    jobInfo.jobTitle ||
    jobInfo.name ||
    item.role ||
    "Software Developer";

  const displaySalary = jobInfo.package?.maxCTC
    ? `₹${jobInfo.package.minCTC || 4}–${jobInfo.package.maxCTC} LPA`
    : item.salary || (isIntern ? "₹15,000" : "₹5–7 LPA");

  return {
    id: item._id || item.id || `app-${idx}`,
    applicationId: item._id || item.id,
    candidateId: candidateInfo._id || candidateInfo.id || item.candidateId,
    name: candidateName,
    email: candidateInfo.email || item.email || "candidate@example.com",
    phone:
      candidateInfo.phone ||
      candidateInfo.mobile ||
      item.phone ||
      item.mobile ||
      "+91 98765 43210",
    mobile:
      candidateInfo.phone ||
      candidateInfo.mobile ||
      item.phone ||
      item.mobile ||
      "+91 98765 43210",
    location: candidateInfo.location || item.location || "Bangalore, India",
    role: roleName,
    department: jobInfo.department || item.department || "Engineering",
    type: isIntern ? "Internship" : "Full Time",
    experience: candidateInfo.experience || item.experience || "Fresher",
    skills: Array.isArray(candidateInfo.skills)
      ? candidateInfo.skills.join(", ")
      : item.skills || "React, Node.js, SQL",
    salary: displaySalary,
    salarySubtext: isIntern ? "Stipend / Month" : "Salary",
    status: normalizedStatus,
    action: normalizedStatus === "Shortlisted" ? "Schedule Interview" : "View Profile",
    resumeUrl: (() => {
      const raw =
        candidateInfo.resumeUrl ||
        item.resumeUrl ||
        (typeof candidateInfo.resume === "string" ? candidateInfo.resume : null) ||
        candidateInfo.resume?.url ||
        candidateInfo.resume?.secureUrl ||
        (typeof item.resume === "string" ? item.resume : null) ||
        item.resume?.url ||
        item.resume?.secureUrl ||
        (typeof item.resumeId === "string" ? item.resumeId : null) ||
        item.resumeId?.url ||
        item.resumeId?.secureUrl ||
        null;
      if (!raw || typeof raw !== "string" || !raw.trim()) return null;
      const trimmed = raw.trim();
      return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    })(),
    resume: (() => {
      const rawResume = candidateInfo.resume || item.resume || item.resumeId || null;
      const rawUrl =
        candidateInfo.resumeUrl ||
        item.resumeUrl ||
        (typeof candidateInfo.resume === "string" ? candidateInfo.resume : null) ||
        candidateInfo.resume?.url ||
        candidateInfo.resume?.secureUrl ||
        (typeof item.resume === "string" ? item.resume : null) ||
        item.resume?.url ||
        item.resume?.secureUrl ||
        (typeof item.resumeId === "string" ? item.resumeId : null) ||
        item.resumeId?.url ||
        item.resumeId?.secureUrl ||
        null;
      const formattedUrl = rawUrl && typeof rawUrl === "string" && rawUrl.trim()
        ? (/^https?:\/\//i.test(rawUrl.trim()) ? rawUrl.trim() : `https://${rawUrl.trim()}`)
        : "";

      return typeof rawResume === "object" && rawResume !== null
        ? {
            ...rawResume,
            url: formattedUrl || rawResume.url || rawResume.secureUrl || "",
            secureUrl: formattedUrl || rawResume.secureUrl || rawResume.url || "",
            email: candidateInfo.email || item.email || rawResume.email,
            phone: candidateInfo.phone || candidateInfo.mobile || item.phone || item.mobile || rawResume.phone,
            location: candidateInfo.location || item.location || rawResume.location,
          }
        : {
            url: formattedUrl,
            secureUrl: formattedUrl,
            email: candidateInfo.email || item.email,
            phone: candidateInfo.phone || candidateInfo.mobile || item.phone || item.mobile,
            location: candidateInfo.location || item.location,
          };
    })(),
    shortlistedOn: formatDisplayDate(item.updatedAt || item.createdAt),
    selectedOn: formatDisplayDate(item.updatedAt || item.createdAt),
    appliedDate: formatDateISO(item.createdAt || item.appliedDate),
    rawItem: item,
  };
};
