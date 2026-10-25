import ApiError from "../../../utils/apiError.util.js";
import logger from "../../../config/logger.config.js";
import { INTERNSHIP_STATUS } from "../models/internship.model.js";
import Recruiter from "../../recruiter/models/recruiter.model.js";

import {
  getAllPublicInternships,
  getPublicInternshipsCount,
  getPublicInternshipById,
  createInternship,
  getRecruiterInternships,
  countRecruiterInternships,
  getRecruiterInternshipById,
  getInternshipStats,
  findInternshipById,
  updateInternship,
  deleteInternship,
  closeExpiredInternships,
} from "../repositories/internship.repository.js";

/* -------------------------------------------------------------------------- */
/*                     Get All Public Internships                             */
/* -------------------------------------------------------------------------- */

export const getPublicInternships = async (filters = {}) => {
  const { page = 1, limit = 10 } = filters;

  try {
    const [internships, total] = await Promise.all([
      getAllPublicInternships({
        ...filters,
        page,
        limit,
      }),
      getPublicInternshipsCount(filters),
    ]);

    return {
      internships,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  } catch (error) {
    logger.error("Failed to fetch public internships", {
      message: error.message,
    });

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
      throw new ApiError(404, "Internship not found.");
    }

    return internship;
  } catch (error) {
    logger.error("Failed to fetch internship details", {
      message: error.message,
    });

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
      throw new ApiError(403, "Only recruiters can create internships.");
    }

    if (!company) {
      throw new ApiError(400, "Please register your company first.");
    }

    const recruiter = await Recruiter.findOne({
      userId: user.id,
    });

    if (!recruiter) {
      throw new ApiError(404, "Recruiter profile not found.");
    }

    internshipData.companyId = company._id;
    internshipData.recruiterId = recruiter._id;

    // Recruiter-created internships: when posted, go to UNDER_REVIEW, unless explicitly DRAFT
    if (internshipData.status === "DRAFT") {
      internshipData.status = "DRAFT";
    } else {
      internshipData.status = "UNDER_REVIEW";
    }
    internshipData.publishedAt = null;

    return await createInternship(internshipData);
  } catch (error) {
    logger.error("Failed to create internship", {
      message: error.message,
    });

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/*                     Get Recruiter Internships                              */
/* -------------------------------------------------------------------------- */

export const getRecruiterInternshipsService = async (userId, filters = {}) => {
  const { page = 1, limit = 10 } = filters;

  try {
    const recruiter = await Recruiter.findOne({
      userId,
    }).select("_id");

    if (!recruiter) {
      throw new ApiError(404, "Recruiter profile not found.");
    }

    const recruiterId = recruiter._id;

    const [internships, total] = await Promise.all([
      getRecruiterInternships(recruiterId, {
        ...filters,
        page,
        limit,
      }),
      countRecruiterInternships(recruiterId, filters),
    ]);

    return {
      internships,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  } catch (error) {
    logger.error("Failed to fetch recruiter internships", {
      message: error.message,
    });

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
    const recruiter = await Recruiter.findOne({
      userId,
    }).select("_id");

    if (!recruiter) {
      throw new ApiError(404, "Recruiter profile not found.");
    }

    const internship = await getRecruiterInternshipById(
      recruiter._id,
      internshipId,
    );

    if (!internship) {
      throw new ApiError(404, "Internship not found.");
    }

    return internship;
  } catch (error) {
    logger.error("Failed to fetch recruiter internship details", {
      message: error.message,
    });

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
    const recruiter = await Recruiter.findOne({
      userId,
    }).select("_id");

    if (!recruiter) {
      throw new ApiError(404, "Recruiter profile not found.");
    }

    const recruiterId = recruiter._id;

    const internship = await findInternshipById(internshipId);

    if (!internship) {
      throw new ApiError(404, "Internship not found.");
    }

    if (internship.recruiterId.toString() !== recruiterId.toString()) {
      throw new ApiError(
        403,
        "You are not authorized to update this internship.",
      );
    }

    const currentStatus = internship.status;

    if (
      ![INTERNSHIP_STATUS.DRAFT, INTERNSHIP_STATUS.REJECTED].includes(
        currentStatus,
      )
    ) {
      throw new ApiError(
        400,
        "Only draft or rejected internships can be modified.",
      );
    }

    // Status transition validation
    if (internshipData.status) {
      const newStatus = internshipData.status;

      // Recruiter can only send DRAFT , Rejected → UNDER_REVIEW
      if (
        newStatus === INTERNSHIP_STATUS.UNDER_REVIEW &&
        ![INTERNSHIP_STATUS.DRAFT, INTERNSHIP_STATUS.REJECTED].includes(
          currentStatus,
        )
      ) {
        throw new ApiError(
          400,
          "Only draft or rejected internships can be submitted for review.",
        );
      }

      // Published / Rejected status can only be changed by Admin
      if (
        newStatus === INTERNSHIP_STATUS.PUBLISHED ||
        newStatus === INTERNSHIP_STATUS.REJECTED
      ) {
        throw new ApiError(403, "Only admin can update this status.");
      }
    }

    return await updateInternship(internshipId, internshipData);
  } catch (error) {
    logger.error("Failed to update internship", {
      message: error.message,
    });

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/*                          Delete Internship                                 */
/* -------------------------------------------------------------------------- */

export const deleteInternshipService = async (internshipId, userId) => {
  try {
    const recruiter = await Recruiter.findOne({
      userId,
    }).select("_id");

    if (!recruiter) {
      throw new ApiError(404, "Recruiter profile not found.");
    }

    const internship = await findInternshipById(internshipId);

    if (!internship) {
      throw new ApiError(404, "Internship not found.");
    }

    if (internship.recruiterId.toString() !== recruiter._id.toString()) {
      throw new ApiError(
        403,
        "You are not authorized to delete this internship.",
      );
    }

    return await deleteInternship(internshipId);
  } catch (error) {
    logger.error("Failed to delete internship", {
      message: error.message,
    });

    throw error;
  }
};

/* -------------------------------------------------------------------------- */
/*                    Get Internship Dashboard Stats                         */
/* -------------------------------------------------------------------------- */

export const getInternshipDashboardStatsService = async (userId) => {
  try {
    const recruiter = await Recruiter.findOne({
      userId,
    }).select("_id");

    if (!recruiter) {
      throw new ApiError(404, "Recruiter profile not found.");
    }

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
    logger.error("Failed to fetch internship dashboard statistics", {
      message: error.message,
    });

    throw error;
  }
};


export const closeExpiredInternshipsService = async () => {
  try {
    const result = await closeExpiredInternships();

    logger.info("Expired internships closed", {
      modifiedCount: result.modifiedCount,
    });

    return result;
  } catch (error) {
    logger.error("Failed to close expired internships", {
      message: error.message,
    });

    throw error;
  }
};
