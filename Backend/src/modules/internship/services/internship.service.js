import ApiError from "../../../utils/apiError.util.js";
import {
  INTERNSHIP_STATUS,
  INTERNSHIP_POSTED_BY_TYPES,
} from "../models/internship.model.js";
import Recruiter from "../../recruiter/models/recruiter.model.js";
import {
  isManagedHiringRecruiter,
  enforceManagedHiringHrAccess,
} from "../../recruiter/services/managedHiringLimits.service.js";
import {
  INTERNSHIP_ERROR_CODES as CODES,
  logUnexpected,
  toClientError,
  encodeCursor,
} from "../utils/internship.utils.js";

import {
  getAllPublicInternships,
  getPublicInternshipsCount,
  getPublicInternshipById,
  incrementInternshipViews,
  createInternship,
  getRecruiterInternships,
  countRecruiterInternships,
  getRecruiterInternshipById,
  getInternshipStats,
  findInternshipById,
  saveInternship,
  deleteInternship,
  countInternshipApplications,
  closeExpiredInternships,
} from "../repositories/internship.repository.js";
import logger from "../../../config/logger.config.js";
import { cached, cacheKey, withLock } from "../utils/internship.cache.js";

// Statuses a recruiter may set. Everything else is an admin decision.
const RECRUITER_SETTABLE_STATUSES = [
  INTERNSHIP_STATUS.DRAFT,
  INTERNSHIP_STATUS.UNDER_REVIEW,
];

const RECRUITER_EDITABLE_STATUSES = [
  INTERNSHIP_STATUS.DRAFT,
  INTERNSHIP_STATUS.REJECTED,
];

const buildPagination = (page, limit, total) => ({
  page,
  limit,
  total,
  totalPages: Math.ceil(total / limit),
});

const findRecruiterByUserId = async (userId) => {
  const recruiter = await Recruiter.findOne({ userId }).select(
    "_id isAdminManaged isManagedHiringHr managedHiringHrId jobPostingLimit portalExpiry accountStatus personalEmail companyEmail"
  );

  if (!recruiter) {
    throw new ApiError(
      404,
      "Recruiter profile not found.",
      CODES.RECRUITER_NOT_FOUND,
    );
  }

  return recruiter;
};

/* -------------------------------------------------------------------------- */
/*                     Get All Public Internships                             */
/* -------------------------------------------------------------------------- */

export const getPublicInternships = async (filters = {}) => {
  const { page = 1, limit = 10 } = filters;

  try {
    // Same list for everyone, so it can be cached for a minute.
    return await cached(cacheKey("public-list", { ...filters, page, limit }), async () => {
      const [internships, total] = await Promise.all([
        getAllPublicInternships({ ...filters, page, limit }),
        getPublicInternshipsCount(filters),
      ]);

      const sortedNewest = !filters.sort || filters.sort === "newest";

      return {
        internships,
        pagination: {
          ...buildPagination(page, limit, total),
          // pass this as ?cursor= to get the next page without skipping rows
          nextCursor:
            sortedNewest && internships.length === limit
              ? encodeCursor(internships[internships.length - 1])
              : null,
        },
      };
    });
  } catch (error) {
    logUnexpected("Failed to fetch public internships", error);

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/*                    Get Public Internship By Id                             */
/* -------------------------------------------------------------------------- */

export const getPublicInternshipByIdService = async (internshipId) => {
  try {
    const internship = await getPublicInternshipById(internshipId);

    if (!internship) {
      throw new ApiError(404, "Internship not found.", CODES.NOT_FOUND);
    }

    incrementInternshipViews(internship._id);

    return internship;
  } catch (error) {
    logUnexpected("Failed to fetch internship details", error);

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/*                          Create Internship                                 */
/* -------------------------------------------------------------------------- */

export const createInternshipService = async (
  internshipData,
  user,
  company,
) => {
  try {
    if (user.role !== "recruiter") {
      throw new ApiError(
        403,
        "Only recruiters can create internships.",
        CODES.FORBIDDEN,
      );
    }

    if (!company) {
      throw new ApiError(
        400,
        "Please register your company first.",
        CODES.COMPANY_REQUIRED,
      );
    }

    const recruiter = await findRecruiterByUserId(user.id);

    // Enforce limits and expiry for managed hiring HR
    await enforceManagedHiringHrAccess(recruiter, user.email);

    // Admin-managed recruiters (HireShala-managed portal) bypass the review
    // queue — their internships go straight to PUBLISHED immediately.
    const isAdminManaged = isManagedHiringRecruiter(recruiter, user.email);

    const resolvedStatus =
      internshipData.status === INTERNSHIP_STATUS.DRAFT
        ? INTERNSHIP_STATUS.DRAFT
        : isAdminManaged
        ? INTERNSHIP_STATUS.PUBLISHED
        : INTERNSHIP_STATUS.UNDER_REVIEW;

    // Ownership, plan, counters and visibility are decided here, never by the
    // client. A recruiter's listing starts as DRAFT, or UNDER_REVIEW when posted.
    const payload = {
      ...internshipData,
      companyId: company._id,
      recruiterId: recruiter._id,
      status: resolvedStatus,
      postedByType: isAdminManaged
        ? INTERNSHIP_POSTED_BY_TYPES.MANAGED_BY_HIRESHALA
        : INTERNSHIP_POSTED_BY_TYPES.POSTED_DIRECTLY_BY_COMPANY,
      isManaged: isAdminManaged,
      badge: isAdminManaged ? "Managed by Hireshala" : "Posted Directly by Company",
      plan: "FREE",
      postingPlan: "FREE",
      views: 0,
      applicationCount: 0,
      isActive: resolvedStatus === INTERNSHIP_STATUS.PUBLISHED,
      publishedAt: isAdminManaged && resolvedStatus === INTERNSHIP_STATUS.PUBLISHED ? new Date() : null,
    };

    return await createInternship(payload);
  } catch (error) {
    logUnexpected("Failed to create internship", error);

    throw toClientError(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                     Get Recruiter Internships                              */
/* -------------------------------------------------------------------------- */

export const getRecruiterInternshipsService = async (userId, filters = {}) => {
  const { page = 1, limit = 10 } = filters;

  try {
    const recruiter = await findRecruiterByUserId(userId);

    const [internships, total] = await Promise.all([
      getRecruiterInternships(recruiter._id, { ...filters, page, limit }),
      countRecruiterInternships(recruiter._id, filters),
    ]);

    return {
      internships,
      pagination: buildPagination(page, limit, total),
    };
  } catch (error) {
    logUnexpected("Failed to fetch recruiter internships", error);

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/*                  Get Recruiter Internship By Id                            */
/* -------------------------------------------------------------------------- */

export const getRecruiterInternshipByIdService = async (
  userId,
  internshipId,
) => {
  try {
    const recruiter = await findRecruiterByUserId(userId);

    const internship = await getRecruiterInternshipById(
      recruiter._id,
      internshipId,
    );

    if (!internship) {
      throw new ApiError(404, "Internship not found.", CODES.NOT_FOUND);
    }

    return internship;
  } catch (error) {
    logUnexpected("Failed to fetch recruiter internship details", error);

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/*                          Update Internship                                 */
/* -------------------------------------------------------------------------- */

export const updateInternshipService = async (
  internshipId,
  internshipData,
  userId,
) => {
  try {
    const recruiter = await findRecruiterByUserId(userId);

    const internship = await findInternshipById(internshipId);

    if (!internship) {
      throw new ApiError(404, "Internship not found.", CODES.NOT_FOUND);
    }

    if (internship.recruiterId.toString() !== recruiter._id.toString()) {
      throw new ApiError(
        403,
        "You are not authorized to update this internship.",
        CODES.NOT_OWNER,
      );
    }

    const isAdminManaged = isManagedHiringRecruiter(recruiter, user?.email);

    if (
      !isAdminManaged &&
      !RECRUITER_EDITABLE_STATUSES.includes(internship.status) &&
      internshipData.status !== INTERNSHIP_STATUS.CLOSED
    ) {
      throw new ApiError(
        400,
        "Only draft or rejected internships can be modified.",
        CODES.NOT_EDITABLE,
      );
    }

    const { status: newStatus, ...fields } = internshipData;

    // A recruiter can only keep it as a draft or send it for review.
    // PUBLISHED, REJECTED, CLOSED and ON_HOLD are admin decisions.
    if (!isAdminManaged && newStatus !== undefined && !RECRUITER_SETTABLE_STATUSES.includes(newStatus)) {
      throw new ApiError(
        403,
        "Only admin can set this status.",
        CODES.STATUS_NOT_ALLOWED,
      );
    }

    if (isAdminManaged) {
      internship.isManaged = true;
      internship.badge = "Managed by Hireshala";
      internship.postedByType = INTERNSHIP_POSTED_BY_TYPES.MANAGED_BY_HIRESHALA;
    }

    internship.set(fields);

    if (newStatus !== undefined) {
      internship.status = newStatus;
    }

    // Checks on the final, merged listing
    if (
      internship.stipend &&
      internship.stipend.max < internship.stipend.min
    ) {
      throw new ApiError(
        400,
        "Validation failed",
        CODES.VALIDATION,
        [
          {
            field: "stipend.max",
            message:
              "Maximum stipend must be greater than or equal to minimum stipend",
          },
        ],
      );
    }

    if (
      internship.status === INTERNSHIP_STATUS.UNDER_REVIEW &&
      internship.applicationDeadline &&
      internship.applicationDeadline.getTime() <= Date.now()
    ) {
      throw new ApiError(
        400,
        "Validation failed",
        CODES.VALIDATION,
        [
          {
            field: "applicationDeadline",
            message: "Application deadline must be in the future",
          },
        ],
      );
    }

    // save() runs the full model validation, so a listing sent for review
    // must have every required field filled in.
    return await saveInternship(internship);
  } catch (error) {
    logUnexpected("Failed to update internship", error);

    throw toClientError(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                          Delete Internship                                 */
/* -------------------------------------------------------------------------- */

export const deleteInternshipService = async (internshipId, user) => {
  try {
    const isAdmin = user.role === "admin";

    const internship = await findInternshipById(internshipId);

    if (!internship) {
      throw new ApiError(404, "Internship not found.", CODES.NOT_FOUND);
    }

    if (!isAdmin) {
      const recruiter = await findRecruiterByUserId(user.id);

      const isManagedHr =
        recruiter?.isAdminManaged ||
        recruiter?.isManagedHiringHr ||
        isManagedHiringRecruiter(recruiter, user?.email);

      const internRecruiterId = internship?.recruiterId ? internship.recruiterId.toString() : null;
      const isOwner = recruiter && internRecruiterId && internRecruiterId === recruiter._id.toString();

      if (!isOwner && !isManagedHr) {
        throw new ApiError(
          403,
          "You are not authorized to delete this internship.",
          CODES.NOT_OWNER,
        );
      }

      const applications = await countInternshipApplications(internship._id);

      if (applications > 0 && !isManagedHr) {
        throw new ApiError(
          409,
          "This internship already has applications and cannot be deleted.",
          CODES.HAS_APPLICATIONS,
        );
      }
    }

    return await deleteInternship(internshipId);
  } catch (error) {
    logUnexpected("Failed to delete internship", error);

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/*                    Get Internship Dashboard Stats                         */
/* -------------------------------------------------------------------------- */

export const getInternshipDashboardStatsService = async (userId) => {
  try {
    const recruiter = await findRecruiterByUserId(userId);

    const stats = await getInternshipStats(recruiter._id);

    const statsMap = {};

    stats.forEach((stat) => {
      statsMap[stat._id] = stat.count;
    });

    const total =
      (statsMap[INTERNSHIP_STATUS.DRAFT] || 0) +
      (statsMap[INTERNSHIP_STATUS.UNDER_REVIEW] || 0) +
      (statsMap[INTERNSHIP_STATUS.PUBLISHED] || 0) +
      (statsMap[INTERNSHIP_STATUS.REJECTED] || 0) +
      (statsMap[INTERNSHIP_STATUS.CLOSED] || 0) +
      (statsMap[INTERNSHIP_STATUS.ON_HOLD] || 0);

    return {
      totalListings: total,
      activeInternships: statsMap[INTERNSHIP_STATUS.PUBLISHED] || 0,
      underReview: statsMap[INTERNSHIP_STATUS.UNDER_REVIEW] || 0,
      closedInternships: statsMap[INTERNSHIP_STATUS.CLOSED] || 0,
    };
  } catch (error) {
    logUnexpected("Failed to fetch internship dashboard statistics", error);

    throw error;
  }
};

export const closeExpiredInternshipsService = async () => {
  try {
    // With several server copies only one runs the job per round.
    const { ran, result } = await withLock("close-expired", 240, closeExpiredInternships);

    if (!ran) {
      logger.info("Expired internships job skipped: another server is running it");
      return null;
    }

    logger.info("Expired internships closed", {
      modifiedCount: result.modifiedCount,
    });

    return result;
  } catch (error) {
    logUnexpected("Failed to close expired internships", error);

    throw error;
  }
};
