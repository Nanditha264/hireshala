import Internship from "../models/internship.model.js";
import InternshipEvent from "../models/internship-event.model.js";
import Company from "../../company/models/company.model.js";
import {
  buildPublicInternshipQuery,
  populateCompany,
  publicInternshipBaseSelect,
} from "./internship.repository.js";
import { escapeRegex } from "../utils/internship.utils.js";

const DAY_MS = 24 * 60 * 60 * 1000;

const toProjection = (select) =>
  Object.fromEntries(select.split(/\s+/).filter(Boolean).map((f) => [f, 1]));

const SUGGESTION_LIMIT = 5;

/* -------------------------------------------------------------------------- */
/*                           Filter options + counts                          */
/* -------------------------------------------------------------------------- */

const facet = (field) => [
  { $match: { [field]: { $nin: [null, ""] } } },
  { $group: { _id: `$${field}`, count: { $sum: 1 } } },
  { $sort: { count: -1, _id: 1 } },
  { $limit: 50 },
];

export const getFilterOptions = async () => {
  const match = await buildPublicInternshipQuery({});

  const [result] = await Internship.aggregate([
    { $match: match },
    {
      $facet: {
        departments: facet("department"),
        categories: facet("category"),
        locations: facet("location"),
        workModes: facet("workMode"),
        durations: facet("internshipDuration"),
        stipend: [
          {
            $group: {
              _id: null,
              min: { $min: "$stipend.min" },
              max: { $max: "$stipend.max" },
            },
          },
        ],
        total: [{ $count: "count" }],
      },
    },
  ]);

  return result || {};
};

/* -------------------------------------------------------------------------- */
/*                               Suggestions                                  */
/* -------------------------------------------------------------------------- */

export const getSuggestions = async (q) => {
  const base = await buildPublicInternshipQuery({});
  const pattern = new RegExp(escapeRegex(q), "i");

  const [roles, locations, companies] = await Promise.all([
    Internship.aggregate([
      { $match: { ...base, title: pattern } },
      { $group: { _id: "$title", count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: SUGGESTION_LIMIT },
    ]),
    Internship.aggregate([
      { $match: { ...base, location: pattern } },
      { $group: { _id: "$location", count: { $sum: 1 } } },
      { $sort: { count: -1, _id: 1 } },
      { $limit: SUGGESTION_LIMIT },
    ]),
    Company.find({ organizationName: pattern })
      .select("_id organizationName")
      .limit(20)
      .lean(),
  ]);

  // Only suggest companies that currently have an open internship
  let companyNames = [];
  if (companies.length) {
    const withInternships = await Internship.distinct("companyId", {
      ...base,
      companyId: { $in: companies.map((company) => company._id) },
    });
    const open = new Set(withInternships.map(String));

    companyNames = companies
      .filter((company) => open.has(String(company._id)))
      .map((company) => company.organizationName)
      .slice(0, SUGGESTION_LIMIT);
  }

  return {
    roles: roles.map((row) => row._id),
    companies: companyNames,
    locations: locations.map((row) => row._id),
  };
};

/* -------------------------------------------------------------------------- */
/*                                 Trending                                   */
/* -------------------------------------------------------------------------- */

export const getTrending = async ({ days = 7, limit = 10 } = {}) => {
  const base = await buildPublicInternshipQuery({});
  const since = new Date(Date.now() - days * DAY_MS);

  // Recent interest: a click counts 1, an apply-start counts 3
  // Each visitor counts once per internship and type, so one person (or bot)
  // refreshing a page cannot push a listing up the list.
  const scores = await InternshipEvent.aggregate([
    { $match: { createdAt: { $gte: since }, type: { $in: ["click", "apply_started"] } } },
    {
      $group: {
        _id: { internshipId: "$internshipId", type: "$type", visitor: "$visitorKey" },
      },
    },
    {
      $group: {
        _id: "$_id.internshipId",
        score: { $sum: { $cond: [{ $eq: ["$_id.type", "apply_started"] }, 3, 1] } },
      },
    },
    { $sort: { score: -1 } },
    { $limit: limit * 3 },
  ]);

  let ranked = [];

  if (scores.length) {
    const rows = await populateCompany(
      Internship.find({ ...base, _id: { $in: scores.map((s) => s._id) } }).select(
        publicInternshipBaseSelect,
      ),
    ).lean();

    const scoreOf = new Map(scores.map((s) => [String(s._id), s.score]));

    ranked = rows
      .sort((a, b) => scoreOf.get(String(b._id)) - scoreOf.get(String(a._id)))
      .slice(0, limit);
  }

  // Not enough recent activity yet: fill the rest with the most viewed
  if (ranked.length < limit) {
    const filler = await populateCompany(
      Internship.find({ ...base, _id: { $nin: ranked.map((row) => row._id) } })
        .sort({ views: -1, applicationCount: -1, createdAt: -1, _id: -1 })
        .limit(limit - ranked.length)
        .select(publicInternshipBaseSelect),
    ).lean();

    ranked = ranked.concat(filler);
  }

  return ranked;
};

/* -------------------------------------------------------------------------- */
/*                               Closing soon                                 */
/* -------------------------------------------------------------------------- */

const closingSoonQuery = async (days) => {
  const query = await buildPublicInternshipQuery({});
  const now = Date.now();

  query.applicationDeadline = {
    $gte: new Date(now),
    $lte: new Date(now + days * DAY_MS),
  };

  return query;
};

export const getClosingSoon = async ({ days = 3, page = 1, limit = 10 } = {}) => {
  const query = await closingSoonQuery(days);

  return await populateCompany(
    Internship.find(query)
      .sort({ applicationDeadline: 1, _id: 1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select(publicInternshipBaseSelect),
  ).lean();
};

export const countClosingSoon = async ({ days = 3 } = {}) => {
  return await Internship.countDocuments(await closingSoonQuery(days));
};

/* -------------------------------------------------------------------------- */
/*                                 Similar                                    */
/* -------------------------------------------------------------------------- */

export const findPublishedInternship = async (id) => {
  const base = await buildPublicInternshipQuery({});

  return await Internship.findOne({ ...base, _id: id })
    .select("_id department category location")
    .lean();
};

export const getSimilar = async (internship, limit = 6) => {
  const base = await buildPublicInternshipQuery({});

  const same = (field) => ({
    $cond: [{ $eq: [`$${field}`, internship[field]] }, 1, 0],
  });

  const rows = await Internship.aggregate([
    {
      $match: {
        ...base,
        _id: { $ne: internship._id },
        $or: [
          { department: internship.department },
          { category: internship.category },
          { location: internship.location },
        ],
      },
    },
    {
      $addFields: {
        similarity: {
          $add: [same("department"), same("category"), same("location")],
        },
      },
    },
    { $sort: { similarity: -1, createdAt: -1, _id: -1 } },
    { $limit: limit },
    { $project: { ...toProjection(publicInternshipBaseSelect), similarity: 1 } },
  ]);

  return await Internship.populate(rows, {
    path: "companyId",
    select: "organizationName logo location website",
  });
};

/* -------------------------------------------------------------------------- */
/*                          Internships of a company                          */
/* -------------------------------------------------------------------------- */

export const companyExists = async (companyId) => {
  return Boolean(await Company.exists({ _id: companyId }));
};

export const getCompanyInternships = async (companyId, { page = 1, limit = 10 } = {}) => {
  const query = { ...(await buildPublicInternshipQuery({})), companyId };

  return await populateCompany(
    Internship.find(query)
      .sort({ createdAt: -1, _id: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select(publicInternshipBaseSelect),
  ).lean();
};

export const countCompanyInternships = async (companyId) => {
  const query = { ...(await buildPublicInternshipQuery({})), companyId };

  return await Internship.countDocuments(query);
};
