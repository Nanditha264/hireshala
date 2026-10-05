import Offer, { OFFER_STATUSES, OFFER_TYPES } from "../models/offer.model.js";

const TYPE_FILTERS = Object.freeze({
  JOB: OFFER_TYPES.JOB,
  JOBS: OFFER_TYPES.JOB,
  INTERNSHIP: OFFER_TYPES.INTERNSHIP,
  INTERNSHIPS: OFFER_TYPES.INTERNSHIP,
});

const STATUS_FILTERS = Object.freeze({
  UNDER_REVIEW: OFFER_STATUSES.UNDER_REVIEW,
  REVIEW: OFFER_STATUSES.UNDER_REVIEW,
  ACCEPTED: OFFER_STATUSES.ACCEPTED,
  REJECTED: OFFER_STATUSES.REJECTED,
  ON_HOLD: OFFER_STATUSES.ON_HOLD,
  ONHOLD: OFFER_STATUSES.ON_HOLD,
});

const escapeRegExp = (value) =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);

const normalizeFilter = (value) => {
  if (!value) return undefined;
  return String(value).trim().replace(/[\s-]+/g, "_").toUpperCase();
};

export const buildOfferQuery = ({
  recruiterId, search, status,
  offerType, filter,
} = {}) => {
  const query = {};

  if (recruiterId) {
    query.recruiterId = recruiterId;
  }

  const normalizedStatus = normalizeFilter(status);
  const normalizedOfferType = normalizeFilter(offerType);
  const normalizedFilter = normalizeFilter(filter);

  if (STATUS_FILTERS[normalizedStatus]) {
    query.status = STATUS_FILTERS[normalizedStatus];
  }

  if (TYPE_FILTERS[normalizedOfferType]) {
    query.offerType = TYPE_FILTERS[normalizedOfferType];
  }

  if (STATUS_FILTERS[normalizedFilter]) {
    query.status = STATUS_FILTERS[normalizedFilter];
  }

  if (TYPE_FILTERS[normalizedFilter]) {
    query.offerType = TYPE_FILTERS[normalizedFilter];
  }

  if (search) {
    const pattern = new RegExp(escapeRegExp(String(search).trim()), "i");
    query.$or = [
      { candidateName: pattern },
      { candidateEmail: pattern },
      { role: pattern },
      { department: pattern },
    ];
  }

  return query;
};

export const findOffers = async ({
  page = 1, limit = 10,
  sortBy = "createdAt", sortOrder = "desc",
  ...filters
} = {}) => {
  const query = buildOfferQuery(filters);
  const sortDirection = sortOrder === "asc" ? 1 : -1;

  return await Offer.find(query)
    // Exclude heavy email/metadata fields from offer list queries.
    .select("-emailHtml -emailText -metadata")
    .sort({ [sortBy]: sortDirection })
    .skip((page - 1) * limit)
    .limit(limit)
    .lean();
};

export const countOffers = async (filters = {}) => {
  return await Offer.countDocuments(buildOfferQuery(filters));
};

export const findOfferById = async (offerId, recruiterId) => {
  return await Offer.findOne({ _id: offerId, recruiterId }).lean();
};

export const findOfferByCandidateAndPosting = async ({
  candidateId, jobId, internshipId,
  recruiterId,
}) => 
  {
  const query = { candidateId, recruiterId };

  if (jobId) query.jobId = jobId;
  if (internshipId) query.internshipId = internshipId;

  return await Offer.findOne(query).lean();
};

export const createOffer = async (data) => {
  return await Offer.create(data);
};

export const updateOfferById = async (offerId, recruiterId, updateData) => {
  return await Offer.findOneAndUpdate(
    { _id: offerId, recruiterId },
    { $set: updateData },
    { new: true, runValidators: true }
  ).lean();
};

export const getOfferStats = async (recruiterId) => {
  const [summary] = await Offer.aggregate([
    { $match: { recruiterId } },
    {
      $group: {
        _id: null,
        totalOffers: { $sum: 1 },
        offerSent: {
          $sum: {
            $cond: [{ $ne: ["$emailSentAt", null] }, 1, 0],
          },
        },
        pending: {
          $sum: {
            $cond: [{ $eq: ["$status", OFFER_STATUSES.UNDER_REVIEW] }, 1, 0],
          },
        },
        accepted: {
          $sum: {
            $cond: [{ $eq: ["$status", OFFER_STATUSES.ACCEPTED] }, 1, 0],
          },
        },
        rejected: {
          $sum: {
            $cond: [{ $eq: ["$status", OFFER_STATUSES.REJECTED] }, 1, 0],
          },
        },
        onHold: {
          $sum: {
            $cond: [{ $eq: ["$status", OFFER_STATUSES.ON_HOLD] }, 1, 0],
          },
        },
      },
    },
  ]);

  return summary || {
    totalOffers: 0, offerSent: 0,
    pending: 0,
    accepted: 0, rejected: 0, onHold: 0,
  };
};
