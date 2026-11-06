import mongoose from "mongoose";
import SavedInternship from "../models/saved-internship.model.js";
import InternshipReport from "../models/internship-report.model.js";
import InternshipEvent from "../models/internship-event.model.js";
import Application from "../../application/models/application.model.js";
import Candidate from "../../candidate/models/candidate.model.js";
import Internship from "../models/internship.model.js";
import {
  buildPublicInternshipQuery,
  populateCompany,
  publicInternshipBaseSelect,
} from "./internship.repository.js";

const DAY_MS = 24 * 60 * 60 * 1000;

/* ------------------------------ Saved ------------------------------------ */

/** Idempotent: saving twice keeps one row. Returns true if it was new. */
export const saveForUser = async (userId, internshipId) => {
  const result = await SavedInternship.updateOne(
    { userId, internshipId },
    { $setOnInsert: { userId, internshipId } },
    { upsert: true },
  );

  return Boolean(result.upsertedCount);
};

export const unsaveForUser = async (userId, internshipId) => {
  const result = await SavedInternship.deleteOne({ userId, internshipId });

  return result.deletedCount > 0;
};

export const getSavedForUser = async (userId, { page = 1, limit = 10 } = {}) => {
  return await SavedInternship.find({ userId })
    .sort({ createdAt: -1, _id: -1 })
    .skip((page - 1) * limit)
    .limit(limit)
    .populate({
      path: "internshipId",
      select: `${publicInternshipBaseSelect} applicationDeadline`,
      populate: {
        path: "companyId",
        select: "organizationName logo location website",
      },
    })
    .lean();
};

export const countSavedForUser = async (userId) => {
  return await SavedInternship.countDocuments({ userId });
};

export const getSavedIds = async (userId) => {
  const rows = await SavedInternship.find({ userId }).select("internshipId").lean();

  return rows.map((row) => row.internshipId);
};

/* --------------------------- Application status -------------------------- */

export const findUserApplication = async (userId, internshipId) => {
  return await Application.findOne({
    candidateId: userId,
    applicationType: "INTERNSHIP",
    internshipId,
  })
    .select("status appliedAt statusHistory")
    .lean();
};

export const getAppliedInternshipIds = async (userId) => {
  const rows = await Application.find({
    candidateId: userId,
    applicationType: "INTERNSHIP",
  })
    .select("internshipId")
    .lean();

  return rows.map((row) => row.internshipId);
};

/* ------------------------------- Reports --------------------------------- */

/** Returns false if this user already reported this internship. */
export const createReport = async ({ internshipId, userId, reason, note }) => {
  try {
    await InternshipReport.create({ internshipId, userId, reason, note });

    return true;
  } catch (error) {
    if (error?.code === 11000) return false;

    throw error;
  }
};

/* ------------------------------- Events ---------------------------------- */

export const createEvent = async ({ internshipId, type, user, visitorKey }) => {
  await InternshipEvent.create({ internshipId, type, user, visitorKey });
};

/* ----------------------------- Recommendations --------------------------- */

export const getCandidatePreferences = async (userId) => {
  const candidate = await Candidate.findOne({ userId })
    .select("preferences")
    .lean();

  return candidate?.preferences || null;
};

/* ------------------------------ Analytics -------------------------------- */

export const getInternshipAnalytics = async (internshipId, { from, to }) => {
  const id = new mongoose.Types.ObjectId(String(internshipId));
  const range = {};
  if (from) range.$gte = from;
  if (to) range.$lte = to;
  const createdAt = Object.keys(range).length ? { createdAt: range } : {};

  const [events, daily, applications, saves] = await Promise.all([
    InternshipEvent.aggregate([
      { $match: { internshipId: id, ...createdAt } },
      {
        $group: {
          _id: "$type",
          total: { $sum: 1 },
          unique: { $addToSet: "$visitorKey" },
        },
      },
      { $project: { total: 1, unique: { $size: "$unique" } } },
    ]),
    InternshipEvent.aggregate([
      { $match: { internshipId: id, ...createdAt } },
      {
        $group: {
          _id: {
            day: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
            type: "$type",
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id.day": 1 } },
    ]),
    Application.aggregate([
      {
        $match: {
          applicationType: "INTERNSHIP",
          internshipId: id,
          ...(Object.keys(range).length ? { appliedAt: range } : {}),
        },
      },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
    SavedInternship.countDocuments({ internshipId: id, ...createdAt }),
  ]);

  return { events, daily, applications, saves };
};

export const defaultAnalyticsRange = (from, to) => {
  // "to=2026-11-05" means the whole of that day, so include it.
  const dateOnlyEnd =
    to && to.getTime() % DAY_MS === 0 ? new Date(to.getTime() + DAY_MS - 1) : to;
  const end = dateOnlyEnd || new Date();
  const start = from || new Date(end.getTime() - 30 * DAY_MS);

  return { from: start, to: end };
};

/* ------------------------- Recommendation candidates ---------------------- */

export const getRecommendationCandidates = async (excludeIds, limit = 200) => {
  const base = await buildPublicInternshipQuery({});

  return await populateCompany(
    Internship.find({ ...base, _id: { $nin: excludeIds } })
      .sort({ createdAt: -1, _id: -1 })
      .limit(limit)
      .select(publicInternshipBaseSelect),
  ).lean();
};
