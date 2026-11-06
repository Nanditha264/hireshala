import ApiError from "../../../utils/apiError.util.js";
import Recruiter from "../../recruiter/models/recruiter.model.js";
import { INTERNSHIP_ERROR_CODES as CODES, logUnexpected } from "../utils/internship.utils.js";
import { findPublishedInternship } from "../repositories/internship-discovery.repository.js";
import { findInternshipById } from "../repositories/internship.repository.js";
import {
  saveForUser,
  unsaveForUser,
  getSavedForUser,
  countSavedForUser,
  getSavedIds,
  findUserApplication,
  getAppliedInternshipIds,
  createReport,
  createEvent,
  getCandidatePreferences,
  getInternshipAnalytics,
  defaultAnalyticsRange,
  getRecommendationCandidates,
} from "../repositories/internship-engagement.repository.js";

const run = async (label, fn) => {
  try {
    return await fn();
  } catch (error) {
    logUnexpected(label, error);
    throw error;
  }
};

const notFound = () => new ApiError(404, "Internship not found.", CODES.NOT_FOUND);

const requirePublished = async (internshipId) => {
  const internship = await findPublishedInternship(internshipId);
  if (!internship) throw notFound();
  return internship;
};

/* ------------------------------- Saved ----------------------------------- */

export const saveInternshipService = (userId, internshipId) =>
  run("Failed to save internship", async () => {
    await requirePublished(internshipId);
    const created = await saveForUser(userId, internshipId);

    return { saved: true, alreadySaved: !created };
  });

export const unsaveInternshipService = (userId, internshipId) =>
  run("Failed to unsave internship", async () => {
    await unsaveForUser(userId, internshipId);

    return { saved: false };
  });

export const getSavedInternshipsService = (userId, { page, limit }) =>
  run("Failed to fetch saved internships", async () => {
    const [rows, total] = await Promise.all([
      getSavedForUser(userId, { page, limit }),
      countSavedForUser(userId),
    ]);

    const now = Date.now();

    // An internship may have been deleted or closed after it was saved.
    const internships = rows
      .filter((row) => row.internshipId)
      .map((row) => ({
        ...row.internshipId,
        savedAt: row.createdAt,
        isAvailable:
          row.internshipId.status === "PUBLISHED" &&
          new Date(row.internshipId.applicationDeadline).getTime() >= now,
      }));

    return {
      internships,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  });

/* --------------------------- Application status -------------------------- */

export const getApplicationStatusService = (userId, internshipId) =>
  run("Failed to fetch application status", async () => {
    const internship = await findInternshipById(internshipId);
    if (!internship) throw notFound();

    const [application, savedIds] = await Promise.all([
      findUserApplication(userId, internshipId),
      getSavedIds(userId),
    ]);

    return {
      applied: Boolean(application),
      status: application?.status || null,
      appliedAt: application?.appliedAt || null,
      saved: savedIds.some((id) => String(id) === String(internshipId)),
    };
  });

/* -------------------------------- Report --------------------------------- */

export const reportInternshipService = (userId, internshipId, { reason, note }) =>
  run("Failed to report internship", async () => {
    await requirePublished(internshipId);

    const created = await createReport({ internshipId, userId, reason, note });

    if (!created) {
      throw new ApiError(
        409,
        "You have already reported this internship.",
        CODES.ALREADY_REPORTED,
      );
    }

    return { reported: true };
  });

/* -------------------------------- Events --------------------------------- */

export const recordEventService = (internshipId, type, { user, visitorKey }) =>
  run("Failed to record internship event", async () => {
    await requirePublished(internshipId);
    await createEvent({
      internshipId,
      type,
      user: user?.id || null,
      visitorKey: user?.id ? String(user.id) : visitorKey,
    });

    return { recorded: true };
  });

/* ----------------------------- Recommendations --------------------------- */

const norm = (value) => String(value || "").trim().toLowerCase();

/**
 * Score = 3 per matching skill (max 5 counted), +4 role/title match,
 * +3 preferred location, +2 preferred domain/department, +1 matching work mode.
 */
export const scoreInternship = (internship, prefs) => {
  const skills = new Set((prefs.skills || []).map(norm));
  const roles = (prefs.preferredRoles || []).map(norm).filter(Boolean);
  const locations = new Set((prefs.preferredLocations || []).map(norm));
  const domains = new Set((prefs.preferredDomains || []).map(norm));

  let score = 0;
  const matchedSkills = (internship.skills || []).filter((s) => skills.has(norm(s)));
  score += Math.min(matchedSkills.length, 5) * 3;

  const title = norm(internship.title);
  if (roles.some((role) => title.includes(role))) score += 4;
  if (locations.has(norm(internship.location))) score += 3;
  if (domains.has(norm(internship.department)) || domains.has(norm(internship.category))) score += 2;
  if (prefs.workMode && norm(prefs.workMode) === norm(internship.workMode)) score += 1;

  return score;
};

export const getRecommendedService = (userId, { limit }) =>
  run("Failed to fetch recommended internships", async () => {
    const [prefs, saved, applied] = await Promise.all([
      getCandidatePreferences(userId),
      getSavedIds(userId),
      getAppliedInternshipIds(userId),
    ]);

    const candidates = await getRecommendationCandidates([...saved, ...applied]);

    if (!prefs) {
      return { personalized: false, internships: candidates.slice(0, limit) };
    }

    const ranked = candidates
      .map((internship) => ({ internship, score: scoreInternship(internship, prefs) }))
      .sort((a, b) => b.score - a.score);

    const matched = ranked.filter((row) => row.score > 0);
    const list = (matched.length ? matched : ranked).slice(0, limit);

    return {
      personalized: matched.length > 0,
      internships: list.map((row) => ({ ...row.internship, matchScore: row.score })),
    };
  });

/* -------------------------------- Analytics ------------------------------ */

export const getInternshipAnalyticsService = (user, internshipId, query) =>
  run("Failed to fetch internship analytics", async () => {
    const internship = await findInternshipById(internshipId);
    if (!internship) throw notFound();

    if (user.role !== "admin") {
      const recruiter = await Recruiter.findOne({ userId: user.id }).select("_id");

      if (!recruiter) {
        throw new ApiError(404, "Recruiter profile not found.", CODES.RECRUITER_NOT_FOUND);
      }

      if (String(internship.recruiterId) !== String(recruiter._id)) {
        throw new ApiError(
          403,
          "You can only view analytics of your own internships.",
          CODES.NOT_OWNER,
        );
      }
    }

    const range = defaultAnalyticsRange(query.from, query.to);
    const data = await getInternshipAnalytics(internshipId, range);

    const byType = Object.fromEntries(data.events.map((e) => [e._id, e]));
    const count = (type, key) => byType[type]?.[key] || 0;
    const applicationsByStatus = Object.fromEntries(
      data.applications.map((a) => [a._id, a.count]),
    );
    const totalApplications = data.applications.reduce((sum, a) => sum + a.count, 0);
    const impressions = count("impression", "total");
    const clicks = count("click", "total");

    const timeline = {};
    for (const row of data.daily) {
      timeline[row._id.day] ||= { date: row._id.day, impression: 0, click: 0, apply_started: 0 };
      timeline[row._id.day][row._id.type] = row.count;
    }

    return {
      internshipId,
      range: { from: range.from, to: range.to },
      impressions,
      uniqueVisitors: count("impression", "unique"),
      clicks,
      applyStarts: count("apply_started", "total"),
      applications: totalApplications,
      applicationsByStatus,
      saves: data.saves,
      views: internship.views ?? 0,
      clickThroughRate: impressions ? Number((clicks / impressions).toFixed(4)) : 0,
      timeline: Object.values(timeline),
    };
  });
