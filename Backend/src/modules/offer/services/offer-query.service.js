import mongoose from "mongoose";

import ApiError from "../../../utils/apiError.util.js";
import {
  findOfferById,
  findOffers,
  getOfferStats,
} from "../repositories/offer.repository.js";
import { findShortlistedOfferCandidates } from "../repositories/offer-candidate-queue.repository.js";

import { ensureRecruiter, normalizeOffer } from "./offer.helpers.js";

const filterQueueRows = (rows, filters) => rows.filter((row) => {
  if (filters.status && filters.status !== row.status) return false;
  if (filters.offerType && filters.offerType !== row.offerType) return false;
  if (filters.filter && filters.filter !== row.status && filters.filter !== row.offerType) return false;

  if (filters.search) {
    const haystack = [row.candidateName, row.candidateEmail, row.role, row.department]
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(filters.search.toLowerCase())) return false;
  }

  return true;
});

const sortRows = (rows, sortBy, sortOrder) => {
  const direction = sortOrder === "asc" ? 1 : -1;
  return rows.sort((left, right) => {
    const leftValue = left[sortBy] ?? "";
    const rightValue = right[sortBy] ?? "";
    return String(leftValue).localeCompare(String(rightValue), undefined, { numeric: true }) * direction;
  });
};

export const listRecruiterOffersService = async (user, filters = {}) => {
  const recruiterId = ensureRecruiter(user);
  const page = filters.page || 1;
  const limit = filters.limit || 10;

  const [offers, queueRows] = await Promise.all([
    // Pagination is applied after merging real offers with shortlisted candidates.
    findOffers({ ...filters, recruiterId, page: 1, limit: 10000 }),
    findShortlistedOfferCandidates(recruiterId),
  ]);

  const offeredPostings = new Set(
    offers.map((offer) => `${offer.candidateId}:${offer.jobId || offer.internshipId}`)
  );
  const unofferedQueueRows = filterQueueRows(queueRows, filters).filter(
    (row) => !offeredPostings.has(`${row.candidateId}:${row.jobId || row.internshipId}`)
  );
  const mergedRows = sortRows([...offers, ...unofferedQueueRows], filters.sortBy, filters.sortOrder);
  const total = mergedRows.length;
  const pagedRows = mergedRows.slice((page - 1) * limit, page * limit);

  return {
    offers: pagedRows.map(normalizeOffer),
    pagination: {
      page, limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getRecruiterOfferStatsService = async (user) => 
{
  const recruiterId = ensureRecruiter(user);
  const [stats, offers, queueRows] = await Promise.all([
    getOfferStats(new mongoose.Types.ObjectId(recruiterId)),
    findOffers({ recruiterId, page: 1, limit: 10000 }),
    findShortlistedOfferCandidates(recruiterId),
  ]);
  const offeredPostings = new Set(
    offers.map((offer) => `${offer.candidateId}:${offer.jobId || offer.internshipId}`)
  );
  const draftCount = queueRows.filter(
    (row) => !offeredPostings.has(`${row.candidateId}:${row.jobId || row.internshipId}`)
  ).length;

  return {
    ...stats,
    totalOffers: stats.totalOffers + draftCount,
    pending: stats.pending + draftCount,
  };
};

export const getRecruiterOfferByIdService = async (user, offerId) => 
{
  const recruiterId = ensureRecruiter(user);
  const offer = await findOfferById(offerId, recruiterId);

  if (!offer) 
  {
    throw new ApiError(404, "Offer not found.");
  }

  return normalizeOffer(offer);
};
