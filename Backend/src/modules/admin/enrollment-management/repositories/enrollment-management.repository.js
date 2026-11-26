// TODO: Implement repository

import mongoose from "mongoose";
import CorporateLaunchpadApplication from "../../../premium/models/corporateLaunchpadApplication.model.js";
import LaunchpadEnrollment from "../models/launchpad-enrollment.model.js";
import InternshipEnrollment from "../models/internship-enrollment.model.js";
import Candidate from "../../../candidate/models/candidate.model.js";
import User from "../../../auth/models/user.model.js";
import Company from "../../../company/models/company.model.js";



const findApplicationById = async (applicationId) => {
  return CorporateLaunchpadApplication.findById(applicationId);
};

const findEnrollmentByApplicationId = async (applicationId) => {
  return LaunchpadEnrollment.findOne({
    applicationId,
  });
};

const createLaunchpadEnrollment = async (enrollmentData) => {
  return LaunchpadEnrollment.create(enrollmentData);
};

//cards 
const getLaunchpadEnrollmentStats = async () => {
  const [stats] = await LaunchpadEnrollment.aggregate([
    {
      $group: {
        _id: null,

        totalCandidates: {
          $addToSet: "$candidateId",
        },

        totalCompanies: {
          $addToSet: "$companyId",
        },

        ongoingLaunchpad: {
          $sum: {
            $cond: [
              { $eq: ["$status", "ONGOING"] },
              1,
              0,
            ],
          },
        },

        completedLaunchpad: {
          $sum: {
            $cond: [
              { $eq: ["$status", "COMPLETED"] },
              1,
              0,
            ],
          },
        },

        pendingLaunchpad: {
          $sum: {
            $cond: [
              { $eq: ["$status", "PENDING"] },
              1,
              0,
            ],
          },
        },
      },
    },

    {
      $project: {
        _id: 0,

        totalCandidates: {
          $size: "$totalCandidates",
        },

        totalCompanies: {
          $size: {
            $filter: {
              input: "$totalCompanies",
              as: "company",
              cond: {
                $ne: ["$$company", null],
              },
            },
          },
        },

        ongoingLaunchpad: 1,
        completedLaunchpad: 1,
        pendingLaunchpad: 1,
      },
    },
  ]);

  return (
    stats || {
      totalCandidates: 0,
      totalCompanies: 0,
      ongoingLaunchpad: 0,
      completedLaunchpad: 0,
      pendingLaunchpad: 0,
    }
  );
};



const updateApplicationReviewStatus = async (
  applicationId,
  reviewStatus
) => {
  return CorporateLaunchpadApplication.findOneAndUpdate(
    {
      _id: applicationId,
      applicationStatus: "SUBMITTED",
    },
    {
      $set: {
        reviewStatus,
      },
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  );
};

const getLaunchpadEnrollments = async ({
  page,
  limit,
  search,
  status,
  companyId,
  sortBy,
  sortOrder,
}) => {
  const skip = (page - 1) * limit;

  const matchStage = {};

  if (status) {
    matchStage.status = status;
  }

  if (companyId) {
    matchStage.companyId = new mongoose.Types.ObjectId(companyId);
  }

  const searchStage = search
    ? {
        $or: [
          {
            enrollmentId: {
              $regex: search,
              $options: "i",
            },
          },
          {
            "candidate.firstName": {
              $regex: search,
              $options: "i",
            },
          },
          {
            "candidate.lastName": {
              $regex: search,
              $options: "i",
            },
          },
          {
            "user.email": {
              $regex: search,
              $options: "i",
            },
          },
        ],
      }
    : null;

  const pipeline = [
    {
      $match: matchStage,
    },

    // Candidate lookup
    {
      $lookup: {
        from: "candidates",
        localField: "candidateId",
        foreignField: "_id",
        as: "candidate",
      },
    },

    {
      $unwind: "$candidate",
    },

    // User lookup
    {
      $lookup: {
        from: "users",
        localField: "candidate.userId",
        foreignField: "_id",
        as: "user",
      },
    },

    {
      $unwind: "$user",
    },

    // Search
    ...(searchStage ? [{ $match: searchStage }] : []),

    {
      $facet: {
        data: [
          {
            $sort: {
              [sortBy]: sortOrder === "asc" ? 1 : -1,
            },
          },

          {
            $skip: skip,
          },

          {
            $limit: limit,
          },

          {
            $project: {
              _id: 0,
              enrollmentId: 1,
              candidateId: 1,
              applicationId: 1,
              companyId: 1,
              status: 1,
              startDate: 1,
              completedAt: 1,
              createdAt: 1,

              firstName: "$candidate.firstName",
              lastName: "$candidate.lastName",
              email: "$user.email",
              phone: "$candidate.personal.contactNumber",
            },
          },
        ],

        total: [
          {
            $count: "count",
          },
        ],
      },
    },
  ];

  const [result] = await LaunchpadEnrollment.aggregate(pipeline);

  const total = result?.total?.[0]?.count || 0;

  return {
    enrollments: result?.data || [],

    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const findLaunchpadEnrollmentById = async (enrollmentId) => {
  const [enrollment] = await LaunchpadEnrollment.aggregate([
    {
      $match: {
        enrollmentId,
      },
    },

    // Candidate lookup
    {
      $lookup: {
        from: "candidates",
        localField: "candidateId",
        foreignField: "_id",
        as: "candidate",
      },
    },

    {
      $unwind: {
        path: "$candidate",
        preserveNullAndEmptyArrays: false,
      },
    },

    // User lookup
    {
      $lookup: {
        from: "users",
        localField: "candidate.userId",
        foreignField: "_id",
        as: "user",
      },
    },

    {
      $unwind: {
        path: "$user",
        preserveNullAndEmptyArrays: false,
      },
    },

    // Corporate Launchpad application lookup
    {
      $lookup: {
        from: "corporatelaunchpadapplications",
        localField: "applicationId",
        foreignField: "_id",
        as: "application",
      },
    },

    {
      $unwind: {
        path: "$application",
        preserveNullAndEmptyArrays: true,
      },
    },

    {
      $project: {
        _id: 0,

        enrollmentId: 1,
        status: 1,
        startDate: 1,
        completedAt: 1,
        createdAt: 1,

        applicationId: 1,
        companyId: 1,

        candidate: {
          _id: "$candidate._id",
          firstName: "$candidate.firstName",
          lastName: "$candidate.lastName",

          email: "$user.email",

          personal: "$candidate.personal",
          academics: "$candidate.academics",
          experience: "$candidate.experience",
          preferences: "$candidate.preferences",
          resume: "$candidate.resume",
        },

        application: 1,
      },
    },
  ]);

  return enrollment || null;
};


// intership part 
export const getEnrollmentStats = async () => {
  const [totalCandidates, totalCompanies, ongoingCount, completedCount, pendingCount] = await Promise.all([
    InternshipEnrollment.countDocuments(),
    Company.countDocuments(),
    InternshipEnrollment.countDocuments({ status: { $in: ["ONGOING", "RUNNING"] } }),
    InternshipEnrollment.countDocuments({ status: "COMPLETED" }),
    InternshipEnrollment.countDocuments({ status: "PENDING" }),
  ]);

  return {
    totalCandidates,
    totalCompanies,
    ongoingInternships: ongoingCount,
    completedInternships: completedCount,
    pendingInternships: pendingCount,
  };
};

export const findEnrollments = async ({
  search,
  status,
  page,
  limit,
}) => {
  const query = {};

  if (search) {
    // 1. Find candidates by first or last name matching search
    const candidatesByName = await Candidate.find({
      $or: [
        { firstName: { $regex: search, $options: "i" } },
        { lastName: { $regex: search, $options: "i" } },
      ],
    }).select("_id");
    let candidateIds = candidatesByName.map((c) => c._id);

    // 2. Find users by email matching search
    const users = await User.find({
      email: { $regex: search, $options: "i" },
    }).select("_id");

    if (users.length > 0) {
      const candidatesByEmail = await Candidate.find({
        userId: { $in: users.map((u) => u._id) },
      }).select("_id");
      
      const emailIds = candidatesByEmail.map((c) => c._id);
      candidateIds = [...new Set([...candidateIds, ...emailIds])];
    }

    query.candidateId = { $in: candidateIds };
  }

  if (status) {
    query.status = status;
  }

  let dbQuery = InternshipEnrollment.find(query)
    .populate({
      path: "candidateId",
      populate: {
        path: "userId",
        select: "email",
      },
    })
    .sort({ createdAt: -1 });

  if (page && limit) {
    const skip = (page - 1) * limit;
    dbQuery = dbQuery.skip(skip).limit(limit);
  }

  const [enrollments, totalRecords] = await Promise.all([
    dbQuery.lean(),
    InternshipEnrollment.countDocuments(query),
  ]);

  return {
    enrollments,
    totalRecords,
  };
};


const activateLaunchpadEnrollment = async (enrollmentMongoId) => {
  return LaunchpadEnrollment.findByIdAndUpdate(
    enrollmentMongoId,
    {
      $set: {
        status: "ONGOING",
        startDate: new Date(),
      },
    },
    { new: true }
  );
};

export default {
  findApplicationById,
  findEnrollmentByApplicationId,
  createLaunchpadEnrollment,
  activateLaunchpadEnrollment,
  updateApplicationReviewStatus,
  getLaunchpadEnrollments,
  findLaunchpadEnrollmentById,
    getLaunchpadEnrollmentStats,
};

