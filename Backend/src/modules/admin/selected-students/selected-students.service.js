import Application from "../../application/models/application.model.js";
import Candidate from "../../candidate/models/candidate.model.js";
import { SELECTION_STATUSES } from "./selected-students.constants.js";
import {
  buildFilterOptions,
  countUniqueStudents,
  computeStats,
  mapSelection,
  matchesSelectionFilters,
  toIsoDate,
} from "./selected-students.utils.js";

const ALL_FILTER_PREFIX = "All";

const normalizeFilter = (value) => {
  const text = String(value || "").trim();
  return text.toLowerCase().startsWith(ALL_FILTER_PREFIX.toLowerCase()) ? "" : text;
};

/**
 * Admin selection tracker.
 *
 * Selections come from applications in a selection state (SELECTED, ACCEPTED,
 * JOINING_PENDING, OFFER_ACCEPTED, JOINED). Candidate, opportunity, employer
 * and recruiter details are joined from the existing collections so the page
 * no longer needs any hard-coded rows.
 */
export const getSelectedStudentsService = async (query = {}) => {
  const {
    type = "all",
    search,
    company,
    location,
    workMode,
    joiningStatus,
    recruiter,
    dateFrom,
    dateTo,
  } = query;

  const applications = await Application.find({
    status: { $in: SELECTION_STATUSES },
    $or: [
      { jobId: { $ne: null } },
      { internshipId: { $ne: null } },
    ],
  })
    .populate({ path: "candidateId", select: "email studentId" })
    .populate({
      path: "jobId",
      select:
        "title department location workMode package isManaged postedByType postingPlan plan companyId recruiterId",
      populate: [
        { path: "companyId", select: "organizationName" },
        { path: "recruiterId", select: "firstName lastName companyName" },
      ],
    })
    .populate({
      path: "internshipId",
      select:
        "title department location workMode stipend isManaged postedByType postingPlan plan companyId recruiterId",
      populate: [
        { path: "companyId", select: "organizationName" },
        { path: "recruiterId", select: "firstName lastName companyName" },
      ],
    })
    .sort({ createdAt: -1 })
    .lean();

  const candidateIds = applications
    .map((application) => application.candidateId?._id || application.candidateId)
    .filter(Boolean);

  const candidateProfiles = candidateIds.length
    ? await Candidate.find({ userId: { $in: candidateIds } })
        .select("userId firstName lastName personal")
        .lean()
    : [];

  const candidateMap = candidateProfiles.reduce((map, profile) => {
    if (profile.userId) map[String(profile.userId)] = profile;
    return map;
  }, {});

  const rows = applications
    .map((application) => mapSelection(application, candidateMap))
    .filter((row) => row.selectionDate);

  const scopedRows = String(type) === "all" ? rows : rows.filter((row) => row.selectionType === type);
  const filters = {
    search: normalizeFilter(search),
    company: normalizeFilter(company),
    location: normalizeFilter(location),
    workMode: normalizeFilter(workMode),
    joiningStatus: normalizeFilter(joiningStatus),
    recruiter: normalizeFilter(recruiter),
    dateFrom: toIsoDate(dateFrom),
    dateTo: toIsoDate(dateTo),
  };

  const filteredRows = scopedRows
    .filter((row) => matchesSelectionFilters(row, filters))
    .sort((a, b) => b.selectionDate.localeCompare(a.selectionDate));

  const total = filteredRows.length;
  const exportAll = String(query.all) === "true";
  const page = Math.max(Number(query.page) || 1, 1);
  const limit = exportAll
    ? total
    : Math.min(Math.max(Number(query.limit) || 10, 1), 1000);
  const start = (page - 1) * limit;

  return {
    selections: exportAll ? filteredRows : filteredRows.slice(start, start + limit),
    stats: computeStats(scopedRows, String(type)),
    filters: buildFilterOptions(scopedRows),
    pagination: {
      page,
      limit,
      total,
      totalPages: exportAll ? 1 : Math.ceil(total / limit),
      uniqueStudents: countUniqueStudents(filteredRows),
    },
  };
};
