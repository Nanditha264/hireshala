import {
  findPublicJobs,
  countPublicJobs,
  findPublicJobById,
  findPublicJobFilterOptions,
  findPublicJobSuggestions,
  findSimilarPublicJobs,
  createJob,
  updateJob,
  deleteJob,
  findJobById,
  findRecruiterPostedJobs,
  findRecruiterPostedJobById,
  countRecruiterPostedJobs,
  getStats,
  updateView,
  expireJobs,
} from "../repositories/job.repository.js";

import { generateJobId } from "../utils/jobId.util.js";

import ApiError from "../../../utils/apiError.util.js";

import { ROLES } from "../../../constants/roles.constant.js";

import Job, { JOB_POSTED_BY_TYPES, JOB_STATUS } from "../models/job.model.js";
import {
  isManagedHiringRecruiter,
  enforceManagedHiringHrAccess,
} from "../../recruiter/services/managedHiringLimits.service.js";

import { findCompanyByRecruiterId } from "../../company/repositories/company.repository.js";

import Recruiter from "../../recruiter/models/recruiter.model.js";
import { assertCanPostOpportunity } from "../../recruiter/helper/profileCompletion.helper.js";
import { recordDeletedOpportunity } from "../../recruiter/services/deletedOpportunities.service.js";

import logger from "../../../config/logger.config.js";

// ================ getPublicJobs ========== //

export const getPublicJobsService = async (filters = {}) => {
  const [jobs, total] = await Promise.all([
    findPublicJobs(filters),
    countPublicJobs(filters),
  ]);

  return {
    jobs,
    pagination: {
      page: filters.page,
      limit: filters.limit,
      total,
      totalPages: Math.ceil(total / filters.limit),
    },
  };
};

// ========== getPublicJobById ========== //

export const getPublicJobByIdService = async (jobId) => {
  const job = await findPublicJobById(jobId);

  if (!job) {
    throw new ApiError(404, "Job opportunity not found.");
  }

  updateView(jobId);

  return job;
};

export const getPublicJobFiltersService = async () => {
  return await findPublicJobFilterOptions();
};

export const getPublicJobSuggestionsService = async (searchTerm) => {
  return await findPublicJobSuggestions(searchTerm);
};

export const getSimilarPublicJobsService = async (jobId) => {
  const sourceJob = await findPublicJobById(jobId);
  if (!sourceJob) {
    throw new ApiError(404, "Job opportunity not found.");
  }

  return await findSimilarPublicJobs(sourceJob);
};

// ========== createJob ========== //

export const createJobService = async (jobData, user) => {
  const company = await findCompanyByRecruiterId(user.id);

  if (!company) {
    throw new ApiError(400, "Please register your company first");
  }

  // Admin job
  if (user.role === ROLES.ADMIN) {
    jobData.companyId = company._id;

    jobData.postedByType = JOB_POSTED_BY_TYPES.MANAGED_BY_HIRESHALA;
    jobData.isManaged = true;
    jobData.badge = "Managed by Hireshala";

    jobData.status = JOB_STATUS.PUBLISHED;
    jobData.publishedAt = new Date();
  } else {
    // Recruiter profile
    const recruiter = await Recruiter.findOne({
      userId: user.id,
    }).select(
      "_id isAdminManaged isManagedHiringHr managedHiringHrId jobPostingLimit portalExpiry accountStatus personalEmail companyEmail firstName lastName companyName contactNumber contactNo whatsappNumber whatsappNo designation workLocation location"
    );

    if (!recruiter) {
      throw new ApiError(404, "Recruiter profile not found.");
    }

    assertCanPostOpportunity(recruiter, company);

    // Enforce limits and expiry for managed hiring HR
    await enforceManagedHiringHrAccess(recruiter, user.email);

    jobData.companyId = company._id;
    jobData.recruiterId = recruiter._id;

    // Admin-managed recruiters (HireShala-managed portal) bypass review
    // and are posted as MANAGED_BY_HIRESHALA so they display on /premium-opportunities.
    const isAdminManaged = isManagedHiringRecruiter(recruiter, user.email);

    if (isAdminManaged) {
      jobData.postedByType = JOB_POSTED_BY_TYPES.MANAGED_BY_HIRESHALA;
      jobData.isManaged = true;
      jobData.badge = "Managed by Hireshala";
    } else {
      jobData.postedByType = JOB_POSTED_BY_TYPES.POSTED_DIRECTLY_BY_COMPANY;
      jobData.isManaged = false;
      jobData.badge = "Posted Directly by Company";
    }

    const isStarterPlan =
      String(jobData.postingPlan || "").toUpperCase() === "PREMIUM" ||
      String(jobData.plan || "").toUpperCase() === "PREMIUM";

    if (isStarterPlan) {
      jobData.postingPlan = "PREMIUM";
      jobData.plan = "PREMIUM";
      if (!jobData.isPaid) {
        jobData.isPaid = false;
        jobData.status =
          jobData.status === JOB_STATUS.DRAFT
            ? JOB_STATUS.DRAFT
            : JOB_STATUS.PENDING_PAYMENT;
        jobData.publishedAt = null;
      } else {
        jobData.status = isAdminManaged ? JOB_STATUS.PUBLISHED : JOB_STATUS.UNDER_REVIEW;
        jobData.publishedAt = isAdminManaged ? new Date() : null;
      }
    } else {
      jobData.postingPlan = "FREE";
      jobData.plan = "FREE";
      jobData.isPaid = false;

      if (jobData.status === JOB_STATUS.DRAFT) {
        jobData.status = JOB_STATUS.DRAFT;
        jobData.publishedAt = null;
      } else {
        // Enforce monthly free limit for non-draft free posts
        if (!isAdminManaged) {
          const now = new Date();
          const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
          const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
          const Internship = (await import("../../internship/models/internship.model.js")).default;
          const PricingModel = (await import("../../admin/content-management/models/pricing-model.model.js")).default;

          const [freePricing, jobsThisMonth, internshipsThisMonth] = await Promise.all([
            PricingModel.findOne({ key: "FREE_JOB_POST" }),
            Job.countDocuments({
              recruiterId: recruiter._id,
              createdAt: { $gte: startOfMonth, $lte: endOfMonth },
              plan: { $ne: "PREMIUM" },
              isPaid: { $ne: true },
              status: { $nin: [JOB_STATUS.PENDING_PAYMENT, JOB_STATUS.DRAFT] },
            }),
            Internship.countDocuments({
              recruiterId: recruiter._id,
              createdAt: { $gte: startOfMonth, $lte: endOfMonth },
              plan: { $ne: "PREMIUM" },
              isPaid: { $ne: true },
              status: { $nin: ["PENDING_PAYMENT", "DRAFT"] },
            }),
          ]);

          const freeLimit = freePricing?.jobPostsPerMonth ?? 5;
          const usedCount = jobsThisMonth + internshipsThisMonth;

          if (usedCount >= freeLimit) {
            throw new ApiError(
              403,
              `Monthly free posting limit reached (${freeLimit}/${freeLimit}). Please choose the Starter plan to post this opportunity.`
            );
          }
        }

        jobData.status = isAdminManaged ? JOB_STATUS.PUBLISHED : JOB_STATUS.UNDER_REVIEW;
        jobData.publishedAt = isAdminManaged ? new Date() : null;
      }
    }
  }

  jobData.jobId = await generateJobId();

  return await createJob(jobData);
};

// ========== updateJob ========== //

export const updateJobService = async (jobId, updateData, user) => {
  try {
    const recruiter = await Recruiter.findOne({
      userId: user.id,
    }).select("_id isAdminManaged isManagedHiringHr managedHiringHrId personalEmail companyEmail");

    if (!recruiter) {
      throw new ApiError(404, "Recruiter profile not found.");
    }

    const recruiterId = recruiter._id;

    const job = await findJobById(jobId);

    if (!job) {
      throw new ApiError(404, "Job not found");
    }

    // Check recruiter owns the job
    if (job.recruiterId.toString() !== recruiterId.toString()) {
      throw new ApiError(403, "You are not authorized to update this job.");
    }

    const isAdminManaged = isManagedHiringRecruiter(recruiter, user.email);

    const currentStatus = job.status;

    if (
      !isAdminManaged &&
      ![JOB_STATUS.DRAFT, JOB_STATUS.REJECTED, JOB_STATUS.PENDING_PAYMENT].includes(currentStatus) &&
      updateData.status !== JOB_STATUS.CLOSED
    ) {
      throw new ApiError(400, "Only draft or rejected jobs can be modified.");
    }

    if (updateData.status) {
      const newStatus = updateData.status;

      if (
        newStatus === JOB_STATUS.UNDER_REVIEW &&
        ![JOB_STATUS.DRAFT, JOB_STATUS.REJECTED, JOB_STATUS.PENDING_PAYMENT].includes(currentStatus)
      ) {
        throw new ApiError(
          400,
          "Only draft, rejected or pending payment jobs can be submitted for review.",
        );
      }

      if (
        !isAdminManaged &&
        (newStatus === JOB_STATUS.PUBLISHED ||
          newStatus === JOB_STATUS.REJECTED)
      ) {
        throw new ApiError(403, "Only admin can update this status.");
      }
    }

    if (isAdminManaged) {
      updateData.isManaged = true;
      updateData.badge = "Managed by Hireshala";
      updateData.postedByType = JOB_POSTED_BY_TYPES.MANAGED_BY_HIRESHALA;
    }

    delete updateData.jobId;

    return await updateJob(jobId, updateData);
  } catch (error) {
    logger.error("Failed to update job", {
      message: error.message,
    });

    throw error;
  }
};

// ========== deleteJob ========== //

export const deleteJobService = async (jobId, userId) => {
  const recruiter = await Recruiter.findOne({
    userId,
  }).select("_id personalEmail companyEmail isAdminManaged isManagedHiringHr");

  if (!recruiter) {
    throw new ApiError(404, "Recruiter profile not found.");
  }

  const job = await findJobById(jobId);

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  const isManagedHr =
    recruiter.isAdminManaged ||
    recruiter.isManagedHiringHr ||
    isManagedHiringRecruiter(recruiter, recruiter.personalEmail || recruiter.companyEmail);

  // Check recruiter owns the job
  const jobRecruiterId = job.recruiterId ? job.recruiterId.toString() : null;
  const isOwner = jobRecruiterId && jobRecruiterId === recruiter._id.toString();

  if (!isOwner && !isManagedHr) {
    throw new ApiError(403, "You are not the owner of this job");
  }

  const deleted = await deleteJob(jobId);
  await recordDeletedOpportunity(recruiter._id);
  return deleted;
};

// ========== getRecruiterPostedJobs ========== //

export const getRecruiterPostedJobsService = async (userId, filters = {}) => {
  const { page = 1, limit = 10 } = filters;

  const recruiter = await Recruiter.findOne({
    userId,
  }).select("_id");

  if (!recruiter) {
    throw new ApiError(404, "Recruiter profile not found.");
  }

  const recruiterId = recruiter._id;

  const [jobs, total] = await Promise.all([
    findRecruiterPostedJobs(recruiterId, {
      ...filters,
      page,
      limit,
    }),

    countRecruiterPostedJobs(recruiterId, filters),
  ]);

  return {
    jobs,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

// ========== getRecruiterPostedJobById ========== //

export const getRecruiterPostedJobByIdService = async (userId, jobId) => {
  const recruiter = await Recruiter.findOne({
    userId,
  }).select("_id");

  if (!recruiter) {
    throw new ApiError(404, "Recruiter profile not found.");
  }

  const job = await findRecruiterPostedJobById(recruiter._id, jobId);

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  return job;
};

// ========== getDashboardStats ========== //

export const getDashboardStatsService = async (userId) => {
  const recruiter = await Recruiter.findOne({
    userId,
  }).select("_id");

  if (!recruiter) {
    throw new ApiError(404, "Recruiter profile not found.");
  }

  const stats = await getStats(recruiter._id);

  const statsMap = {};

  stats.forEach((stat) => {
    statsMap[stat._id] = stat.count;
  });

  const total =
    (statsMap[JOB_STATUS.DRAFT] || 0) +
    (statsMap[JOB_STATUS.PUBLISHED] || 0) +
    (statsMap[JOB_STATUS.UNDER_REVIEW] || 0) +
    (statsMap[JOB_STATUS.REJECTED] || 0) +
    (statsMap[JOB_STATUS.CLOSED] || 0) +
    (statsMap[JOB_STATUS.EXPIRED] || 0) +
    (statsMap[JOB_STATUS.ON_HOLD] || 0);

  return {
    totalListings: total,
    activeJobs: statsMap[JOB_STATUS.PUBLISHED] || 0,
    underReview: statsMap[JOB_STATUS.UNDER_REVIEW] || 0,
    closedJobs:
      (statsMap[JOB_STATUS.CLOSED] || 0) + (statsMap[JOB_STATUS.EXPIRED] || 0),
  };
};

export const expireJobsService = async () => {
  try {
    const result = await expireJobs();

    logger.info("Expired jobs updated", {
      modifiedCount: result.modifiedCount,
    });

    return result;
  } catch (error) {
    logger.error("Failed to expire jobs", {
      message: error.message,
    });

    throw error;
  }
};
