import mongoose from "mongoose";
import Candidate from "../../../candidate/models/candidate.model.js";
import InternshipProgram from "../../../premium/models/premiumApplication.model.js";
import CorporateLaunchpad from "../../../premium/models/corporateLaunchpadApplication.model.js";
import CareerGuidance from "../../../career-guidance/models/career-guidance.model.js";
import getDateRange from "../../../../utils/dateRange.util.js";

/* ACCOUNT STATISTICS */
const getAccountStats = async (dateFilter) => {
  const {
    startDate: todayStart,
    endDate: todayEnd,
  } = getDateRange();

  const todayFilter = {
    createdAt: {
      $gte: todayStart,
      $lte: todayEnd,
    },
  };

  const [
    totalAccounts,
    internshipProgram,
    corporateLaunchpad,
    careerGuidance,
    completeProfile,
    incompleteProfile,
    newCandidates,
  ] = await Promise.all([
    Candidate.countDocuments(dateFilter),
    InternshipProgram.countDocuments(dateFilter),
    CorporateLaunchpad.countDocuments(dateFilter),
    CareerGuidance.countDocuments(dateFilter),
    Candidate.countDocuments({
      ...dateFilter,
      profileCompleted: true,
    }),
    Candidate.countDocuments({
      ...dateFilter,
      profileCompleted: false,
    }),
    Candidate.countDocuments(todayFilter),
  ]);

  return {
    totalAccounts,
    internshipProgram,
    corporateLaunchpad,
    careerGuidance,
    completeProfile,
    incompleteProfile,
    newCandidates,
  };
};

/* STUDENT MATCH */
const buildStudentMatch = ({
  dateFilter = {},
  search,
  gender,
  passingYear,
  lookingFor,
  profileStatus,
}) => {
  const match = {
    ...dateFilter,
  };

  if (search) {
    match.$or = [
      {
        uniqueId: {
          $regex: search,
          $options: "i",
        },
      },
      {
        firstName: {
          $regex: search,
          $options: "i",
        },
      },
      {
        lastName: {
          $regex: search,
          $options: "i",
        },
      },
    ];
  }

  if (gender) {
    match["personal.gender"] = gender;
  }

  if (passingYear !== undefined) {
    match["academics.higherEducation.passingYear"] =
      passingYear;
  }

  if (lookingFor) {
    match["preferences.preferredJobTypes"] =
      lookingFor;
  }

  if (profileStatus !== undefined) {
    match.profileCompleted = profileStatus;
  }

  return match;
};

/* STUDENT PIPELINE */
const buildStudentPipeline = ({
  dateFilter,
  search,
  gender,
  passingYear,
  lookingFor,
  profileStatus,
  program,
}) => {
  const rawMatch = buildStudentMatch({
    dateFilter,
    search,
    gender,
    passingYear,
    lookingFor,
    profileStatus,
  });

  const safeMatch = mongoose.sanitizeFilter(rawMatch);

  const pipeline = [
    {
      $match: safeMatch,
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $unwind: {
        path: "$user",
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $lookup: {
        from: InternshipProgram.collection.name,
        localField: "_id",
        foreignField: "candidateId",
        as: "internshipProgram",
      },
    },
    {
      $lookup: {
        from: CorporateLaunchpad.collection.name,
        localField: "_id",
        foreignField: "candidateId",
        as: "corporateLaunchpad",
      },
    },
    {
      $lookup: {
        from: CareerGuidance.collection.name,
        localField: "_id",
        foreignField: "candidateId",
        as: "careerGuidance",
      },
    },
  ];

  const programMap = {
    internship: "internshipProgram",
    corporate_launchpad: "corporateLaunchpad",
    career_guidance: "careerGuidance",
  };

  const programField = programMap[program];

  if (programField) {
    pipeline.push({
      $match: {
        $expr: {
          $gt: [
            {
              $size: `$${programField}`,
            },
            0,
          ],
        },
      },
    });
  }

  pipeline.push({
    $project: {
      _id: 0,

      candidateId: {
        $toString: "$_id",
      },

      uniqueId: 1,
      firstName: 1,
      lastName: 1,

      email: "$user.email",

      gender: "$personal.gender",

      contactNumber:
        "$personal.contactNumber",

      tenthPercentage:
        "$academics.schoolEducation.tenth.percentageRange",

      twelfthPercentage:
        "$academics.schoolEducation.twelfthOrDiploma.percentageRange",

      birthplace:
        "$personal.currentAddress.city",

      course:
        "$academics.higherEducation.degree",

      college:
        "$academics.higherEducation.collegeName",

      collegeLocation:
        "$academics.higherEducation.collegeLocation",

      passingYear:
        "$academics.higherEducation.passingYear",

      lookingFor:
        "$preferences.preferredJobTypes",

      profileCompleted: 1,

      createdAt: 1,
    },
  });

  return pipeline;
};

/* STUDENT LIST */
const getStudents = async ({
  dateFilter,
  search,
  gender,
  passingYear,
  lookingFor,
  profileStatus,
  program,
  page = 1,
  limit = 10,
}) => {
  const skip = (page - 1) * limit;

  const pipeline = buildStudentPipeline({
    dateFilter,
    search,
    gender,
    passingYear,
    lookingFor,
    profileStatus,
    program,
  });

  pipeline.push({
    $facet: {
      students: [
        {
          $sort: {
            createdAt: -1,
          },
        },
        {
          $skip: skip,
        },
        {
          $limit: limit,
        },
      ],

      total: [
        {
          $count: "count",
        },
      ],
    },
  });

  const [result] =
    await Candidate.aggregate(pipeline);

  const total =
    result?.total?.[0]?.count ?? 0;

  return {
    students: result?.students ?? [],
    total,
  };
};

/* STUDENT EXPORT */
const getStudentsForExport = async ({
  dateFilter,
  search,
  gender,
  passingYear,
  lookingFor,
  profileStatus,
  program,
}) => {
  const pipeline = buildStudentPipeline({
    dateFilter,
    search,
    gender,
    passingYear,
    lookingFor,
    profileStatus,
    program,
  });

  return Candidate.aggregate(pipeline);
};

export default {
  getAccountStats,
  getStudents,
  getStudentsForExport,
};