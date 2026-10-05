import mongoose from "mongoose";

import Job, { JOB_STATUS } from "../models/job.model.js";

import logger from "../../../config/logger.config.js";

import User from "../../auth/models/user.model.js";

/* -------------------------------------------------------------------------- */
/*                              Select Fields                                 */
/* -------------------------------------------------------------------------- */

const CandidateJobBaseSelect = `
  title
  companyId
  recruiterId
  postedByType
  workMode
  experience
  location
  package
`;

const CandidateJobDetailSelect = `
  ${CandidateJobBaseSelect}
  employmentType
  numberOfOpenings
  category
  department
  applicationEndDate
  aboutTheRole
  roleResponsibilities
  requirements
  preferredQualifications
  eligibility
  additionalInfo
  skills
  additionalCompensation
  employeeBenefits
  additionalEmployeeBenefits
  hiringHighlights
  publishedAt
`;

const RecruiterJobBaseSelect = `
  title
  companyId
  recruiterId
  postedByType
  workMode
  experience
  location
  package
  status
  views
  createdAt
`;

const RecruiterJobDetailSelect = `
  ${CandidateJobDetailSelect}
  status
  views
`;

/* -------------------------------------------------------------------------- */
/*                          Build Public Job Query                             */
/* -------------------------------------------------------------------------- */

const buildPublicJobQuery = ({ search, workMode } = {}) => {
  const query = {
    status: JOB_STATUS.PUBLISHED,
  };

  if (search) {
    query.$text = { $search: search };
  }

  if (workMode) {
    query.workMode = workMode;
  }

  return query;
};

/* -------------------------------------------------------------------------- */
/*                        Build Recruiter Job Query                            */
/* -------------------------------------------------------------------------- */

const buildRecruiterJobQuery = ({
  search,
  workMode,
  status,
  recruiterId,
} = {}) => {
  const query = {};

  if (search) {
    query.$text = { $search: search };
  }

  if (workMode) {
    query.workMode = workMode;
  }

  if (status) {
    query.status = status;
  } else {
    // If no status filter, show all recruiter jobs.
    query.status = {
      $in: [
        JOB_STATUS.DRAFT,
        JOB_STATUS.PUBLISHED,
        JOB_STATUS.CLOSED,
        JOB_STATUS.EXPIRED,
        JOB_STATUS.UNDER_REVIEW,
        JOB_STATUS.REJECTED,
      ],
    };
  }

  if (recruiterId) {
    query.recruiterId = recruiterId;
  }

  return query;
};

/* -------------------------------------------------------------------------- */
/*                         Populate Job Relations                              */
/* -------------------------------------------------------------------------- */

const populateJobRelations = (query) =>
  query
    .populate({
      path: "companyId",
      select: "organizationName logo location website",
    })
    .populate({
      path: "recruiterId",
      select: "firstName lastName userId companyName",
    });

/* -------------------------------------------------------------------------- */
/*                           Find Public Jobs                                  */
/* -------------------------------------------------------------------------- */

export const findPublicJobs = async ({
  page = 1,
  limit = 10,
  search,
  workMode,
} = {}) => {
  const query = buildPublicJobQuery({ search, workMode });

  return await populateJobRelations(
    Job.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select(CandidateJobBaseSelect),
  ).lean();
};

/* -------------------------------------------------------------------------- */
/*                         Count Public Jobs                                   */
/* -------------------------------------------------------------------------- */

export const countPublicJobs = async ({ search, workMode } = {}) => {
  const query = buildPublicJobQuery({ search, workMode });

  return await Job.countDocuments(query);
};

/* -------------------------------------------------------------------------- */
/*                    Count Recruiter Posted Jobs                              */
/* -------------------------------------------------------------------------- */

export const countRecruiterPostedJobs = async (
  recruiterId,
  { search, workMode, status } = {},
) => {
  const query = buildRecruiterJobQuery({
    search,
    workMode,
    status,
    recruiterId,
  });

  return await Job.countDocuments(query);
};

/* -------------------------------------------------------------------------- */
/*                         Find Public Job By ID                               */
/* -------------------------------------------------------------------------- */

export const findPublicJobById = async (id) => {
  return await populateJobRelations(
    Job.findOne({
      _id: id,
      status: JOB_STATUS.PUBLISHED,
    }).select(CandidateJobDetailSelect),
  ).lean();
};

/* -------------------------------------------------------------------------- */
/*                              Update View                                    */
/* -------------------------------------------------------------------------- */

export const updateView = (jobId) => {
  Job.updateOne({ _id: jobId }, { $inc: { views: 1 } }).catch((err) =>
    logger.error(err),
  );
};

/* -------------------------------------------------------------------------- */
/*                              Create Job                                     */
/* -------------------------------------------------------------------------- */

export const createJob = async (jobData) => {
  return await Job.create(jobData);
};

/* -------------------------------------------------------------------------- */
/*                              Update Job                                     */
/* -------------------------------------------------------------------------- */

export const updateJob = async (jobId, updateData) => {
  return await Job.findByIdAndUpdate(jobId, updateData, {
    new: true,
    runValidators: true,
  })
    .populate({
      path: "companyId",
      select: "organizationName logo location website",
    })
    .populate({
      path: "recruiterId",
      select: "firstName lastName userId companyName",
    });
};

/* -------------------------------------------------------------------------- */
/*                              Delete Job                                     */
/* -------------------------------------------------------------------------- */

export const deleteJob = async (jobId) => {
  return await Job.findByIdAndDelete(jobId);
};

/* -------------------------------------------------------------------------- */
/*                           Find Job By ID                                    */
/* -------------------------------------------------------------------------- */

export const findJobById = async (jobId, populateFields = []) => {
  let query = Job.findById(jobId);

  populateFields.forEach((field) => {
    query = query.populate(field);
  });

  return await query;
};

/* -------------------------------------------------------------------------- */
/*                     Find Recruiter Posted Jobs                              */
/* -------------------------------------------------------------------------- */

export const findRecruiterPostedJobs = async (
  recruiterId,
  { page = 1, limit = 10, search, workMode, status } = {},
) => {
  const query = buildRecruiterJobQuery({
    search,
    workMode,
    status,
    recruiterId,
  });

  return await populateJobRelations(
    Job.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select(RecruiterJobBaseSelect),
  ).lean();
};

/* -------------------------------------------------------------------------- */
/*                  Find Recruiter Posted Job By ID                            */
/* -------------------------------------------------------------------------- */

export const findRecruiterPostedJobById = async (recruiterId, jobId) => {
  return await populateJobRelations(
    Job.findOne({
      _id: jobId,
      recruiterId: recruiterId,
    }).select(RecruiterJobDetailSelect),
  ).lean();
};

/* -------------------------------------------------------------------------- */
/*                               Get Stats                                     */
/* -------------------------------------------------------------------------- */

export const getStats = async (recruiterId = null) => {
  const pipeline = [];

  if (recruiterId) {
    pipeline.push({
      $match: {
        recruiterId: new mongoose.Types.ObjectId(recruiterId),
      },
    });
  }

  pipeline.push({
    $group: {
      _id: "$status",
      count: { $sum: 1 },
    },
  });

  return Job.aggregate(pipeline);
};

/* -------------------------------------------------------------------------- */
/*                            Increment Views                                  */
/* -------------------------------------------------------------------------- */

export const incrementViews = async (jobId) => {
  return await Job.findByIdAndUpdate(jobId, {
    $inc: {
      views: 1,
    },
  });
};

/* -------------------------------------------------------------------------- */
/*                              Get All Jobs                                   */
/* -------------------------------------------------------------------------- */

export const getAllJobs = async (query) => {
  return await Job.find(query);
};

/* -------------------------------------------------------------------------- */
/*                  Get Users For New Job Notifications                       */
/* -------------------------------------------------------------------------- */

/**
 * Finds active users who have enabled the
 * "Jobs & Internships" email preference.
 *
 * These users are eligible to receive an email when
 * a job is published by Admin.
 *
 * User authentication data comes from the User collection.
 * Candidate firstName comes from the Candidate collection.
 */

export const getUsersForJobNotifications = async () => {
  return await User.aggregate([
    {
      $match: {
        isActive: true,
        "emailPreferences.jobsAndInternships": true,
      },
    },

    /* ---------------------------------------------------------------------- */
    /* Join User with Candidate                                               */
    /* ---------------------------------------------------------------------- */

    {
      $lookup: {
        from: "candidates",
        localField: "_id",
        foreignField: "userId",
        as: "candidate",
      },
    },

    /* ---------------------------------------------------------------------- */
    /* Convert candidate array into object                                    */
    /* ---------------------------------------------------------------------- */

    {
      $unwind: {
        path: "$candidate",
        preserveNullAndEmptyArrays: true,
      },
    },

    /* ---------------------------------------------------------------------- */
    /* Select only required fields                                            */
    /* ---------------------------------------------------------------------- */

    {
      $project: {
        _id: 1,
        email: 1,
        firstName: "$candidate.firstName",
        lastName: "$candidate.lastName",
      },
    },
  ]);
};

export const expireJobs = async () => {
  return await Job.updateMany(
    {
      status: JOB_STATUS.PUBLISHED,
      applicationEndDate: {
        $lt: new Date(),
      },
    },
    {
      $set: {
        status: JOB_STATUS.EXPIRED,
      },
    },
  );
};