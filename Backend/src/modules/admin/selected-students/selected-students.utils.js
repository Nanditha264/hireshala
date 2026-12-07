import { buildStudentId as buildPersistedStudentId } from "../../auth/utils/student-id.util.js";
import {
  JOINING_STATUS,
  JOINING_STATUS_BY_APPLICATION_STATUS,
  PREMIUM_POSTED_BY_TYPES,
  SELECTION_STATUSES,
  SELECTION_TYPE,
  WORK_MODE_LABELS,
} from "./selected-students.constants.js";

const toIsoDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
};

const formatDateDisplay = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

/** The date the application first entered a selection state. */
const getSelectionDate = (application) => {
  const history = Array.isArray(application?.statusHistory) ? application.statusHistory : [];
  const selectionEvent = history.find((entry) => SELECTION_STATUSES.includes(entry?.status));
  return selectionEvent?.changedAt || application?.updatedAt || application?.createdAt || null;
};

const getWorkModeLabel = (workMode) => {
  if (!workMode) return "—";
  const key = String(workMode).toUpperCase();
  return WORK_MODE_LABELS[key] || String(workMode);
};

const getJoiningStatus = (status) =>
  JOINING_STATUS_BY_APPLICATION_STATUS[String(status).toUpperCase()] || JOINING_STATUS.SELECTED;

const isPremiumOpportunity = (record) =>
  record?.isManaged === true ||
  PREMIUM_POSTED_BY_TYPES.includes(record?.postedByType) ||
  ["PREMIUM"].includes(String(record?.postingPlan || "").toUpperCase()) ||
  ["PREMIUM"].includes(String(record?.plan || "").toUpperCase());

const getSelectionType = (application) => {
  if (application?.internshipId) {
    return isPremiumOpportunity(application.internshipId)
      ? SELECTION_TYPE.PREMIUM
      : SELECTION_TYPE.INTERNSHIP;
  }
  if (application?.jobId) {
    return isPremiumOpportunity(application.jobId)
      ? SELECTION_TYPE.PREMIUM
      : SELECTION_TYPE.JOB;
  }
  return SELECTION_TYPE.JOB;
};

const formatMoney = (amount) => `₹${Number(amount || 0).toLocaleString("en-IN")}`;

const getCompensation = (opportunity, applicationType) => {
  const isInternship = applicationType === "INTERNSHIP";
  const amount = isInternship
    ? Number(opportunity?.stipend?.max || opportunity?.stipend?.min || 0)
    : Number(opportunity?.package?.maxCTC || opportunity?.package?.minCTC || 0);

  if (!amount) {
    return {
      offeredCompensation: "Not disclosed",
      compensationType: "Not disclosed",
      compensationAmount: 0,
      annualCtc: 0,
    };
  }

  return isInternship
    ? {
        offeredCompensation: `${formatMoney(amount)} / month`,
        compensationType: "Monthly stipend",
        compensationAmount: amount,
        annualCtc: amount * 12,
      }
    : {
        offeredCompensation: `${formatMoney(amount)} / year`,
        compensationType: "Annual CTC",
        compensationAmount: amount,
        annualCtc: amount,
      };
};

const buildStudentId = buildPersistedStudentId;

const mapSelection = (application, candidateMap = {}) => {
  const candidate = application?.candidateId || {};
  const userId = candidate._id ? String(candidate._id) : String(candidate || "");
  const profile = candidateMap[userId] || {};
  const opportunity =
    application?.applicationType === "INTERNSHIP"
      ? application.internshipId
      : application.jobId;
  const opportunityData = opportunity && typeof opportunity === "object" ? opportunity : {};
  const recruiter = opportunityData.recruiterId || {};
  const company = opportunityData.companyId || {};
  const selectionDate = getSelectionDate(application);
  const compensation = getCompensation(opportunityData, application?.applicationType);
  const fullName = [profile.firstName, profile.lastName].filter(Boolean).join(" ").trim();

  return {
    id: String(application._id || ""),
    studentName: fullName || candidate.firstName || candidate.email || "Unknown student",
    studentId:
      candidate.studentId ||
      buildStudentId(application.candidateId?._id || application.candidateId),
    mobileNo:
      profile?.personal?.contactNumber ||
      profile?.personal?.whatsappNumber ||
      "—",
    email: candidate.email || "—",
    selectionType: getSelectionType(application),
    companyName:
      company.organizationName ||
      opportunityData.companyName ||
      recruiter.companyName ||
      "—",
    recruiterName:
      [recruiter.firstName, recruiter.lastName].filter(Boolean).join(" ").trim() || "—",
    role: opportunityData.title || "—",
    selectionDate: toIsoDate(selectionDate),
    selectionDateDisplay: formatDateDisplay(selectionDate),
    ...compensation,
    location:
      application?.applicationType === "INTERNSHIP"
        ? opportunityData.location || "—"
        : opportunityData.location?.city || "—",
    workMode: getWorkModeLabel(opportunityData.workMode),
    joiningStatus: getJoiningStatus(application?.status),
    department: opportunityData.department || "General",
    joiningDate: toIsoDate(application?.joiningDate),
  };
};

const UNIQUE_FILTER_FIELDS = {
  companies: "companyName",
  locations: "location",
  workModes: "workMode",
  joiningStatuses: "joiningStatus",
  recruiters: "recruiterName",
};

const buildFilterOptions = (rows = []) =>
  Object.entries(UNIQUE_FILTER_FIELDS).reduce((options, [key, field]) => {
    options[key] = Array.from(
      new Set(rows.map((row) => String(row[field] || "").trim()).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b));
    return options;
  }, {});

const computeStats = (rows = [], type = "all", now = new Date()) => {
  const scopedRows = type === "all" ? rows : rows.filter((row) => row.selectionType === type);
  const uniqueIds = countUniqueStudents;

  const today = toIsoDate(now);
  const currentMonth = today.slice(0, 7);
  const currentYear = today.slice(0, 4);

  const hasCompensation = scopedRows.filter((row) => row.compensationAmount > 0);
  const stipendRows = hasCompensation.filter((row) => row.compensationType === "Monthly stipend");
  const ctcRows = hasCompensation.filter((row) => row.compensationType === "Annual CTC");
  const useStipend = type === SELECTION_TYPE.INTERNSHIP;
  const averageRows = useStipend ? stipendRows : ctcRows;

  return {
    totalUnique: uniqueIds(scopedRows),
    todayUnique: uniqueIds(scopedRows.filter((row) => row.selectionDate === today)),
    monthUnique: uniqueIds(scopedRows.filter((row) => row.selectionDate.startsWith(currentMonth))),
    yearUnique: uniqueIds(scopedRows.filter((row) => row.selectionDate.startsWith(currentYear))),
    avgOfferedAmount: averageRows.length
      ? Math.round(
          averageRows.reduce((sum, row) => sum + row.compensationAmount, 0) / averageRows.length
        )
      : 0,
    avgOffersCount: averageRows.length,
    avgOfferedBasis: useStipend ? "stipend" : "ctc",
  };
};

const countUniqueStudents = (rows = []) =>
  new Set(
    rows
      .map((row) => row.studentId || row.candidateId || row.userId || row.id)
      .filter(Boolean)
      .map(String)
  ).size;

const matchesSelectionFilters = (row, filters = {}) => {
  const { search, company, location, workMode, joiningStatus, recruiter, dateFrom, dateTo } = filters;
  if (company && row.companyName !== company) return false;
  if (location && row.location !== location) return false;
  if (workMode && row.workMode !== workMode) return false;
  if (joiningStatus && row.joiningStatus !== joiningStatus) return false;
  if (recruiter && row.recruiterName !== recruiter) return false;
  if (dateFrom && row.selectionDate < dateFrom) return false;
  if (dateTo && row.selectionDate > dateTo) return false;

  if (search) {
    const query = String(search).toLowerCase().trim();
    if (query) {
      const searchable = [
        row.studentName,
        row.studentId,
        row.mobileNo,
        row.email,
        row.companyName,
        row.role,
        row.recruiterName,
      ]
        .join(" ")
        .toLowerCase();
      if (!searchable.includes(query)) return false;
    }
  }
  return true;
};

export {
  buildFilterOptions,
  buildStudentId,
  countUniqueStudents,
  computeStats,
  formatDateDisplay,
  getCompensation,
  getJoiningStatus,
  getSelectionDate,
  getSelectionType,
  getWorkModeLabel,
  isPremiumOpportunity,
  mapSelection,
  matchesSelectionFilters,
  toIsoDate,
};

