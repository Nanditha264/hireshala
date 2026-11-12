import mongoose from "mongoose";
import Candidate from "../../../candidate/models/candidate.model.js";
import InternshipProgram from "../../../premium/models/premiumApplication.model.js";
import CorporateLaunchpad from "../../../premium/models/corporateLaunchpadApplication.model.js";
import CareerGuidance from "../../../career-guidance/models/career-guidance.model.js";
import getDateRange from "../../../../utils/dateRange.util.js";

/* ACCOUNT STATISTICS */
const getAccountStats = async (dateFilter = {}) => {
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayEnd = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    23,
    59,
    59,
    999,
  );

  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const monthEnd = new Date(
    now.getFullYear(),
    now.getMonth() + 1,
    0,
    23,
    59,
    59,
    999,
  );

  const yearStart = new Date(now.getFullYear(), 0, 1);
  const yearEnd = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);

  const [
    totalAccounts,
    accountsCreatedToday,
    accountsCreatedThisMonth,
    accountsCreatedThisYear,
    completeProfile,
    incompleteProfile,
    internshipProgram,
    corporateLaunchpad,
    careerGuidance,
  ] = await Promise.all([
    Candidate.countDocuments(dateFilter),
    Candidate.countDocuments({
      ...dateFilter,
      createdAt: { $gte: todayStart, $lte: todayEnd },
    }),
    Candidate.countDocuments({
      ...dateFilter,
      createdAt: { $gte: monthStart, $lte: monthEnd },
    }),
    Candidate.countDocuments({
      ...dateFilter,
      createdAt: { $gte: yearStart, $lte: yearEnd },
    }),
    Candidate.countDocuments({
      ...dateFilter,
      profileCompleted: true,
    }),
    Candidate.countDocuments({
      ...dateFilter,
      profileCompleted: false,
    }),
    InternshipProgram.countDocuments(dateFilter),
    CorporateLaunchpad.countDocuments(dateFilter),
    CareerGuidance.countDocuments(dateFilter),
  ]);

  return {
    totalAccounts,
    accountsCreatedToday,
    accountsCreatedThisMonth,
    accountsCreatedThisYear,
    newCandidates: accountsCreatedToday, // backwards compatibility
    completeProfile,
    incompleteProfile,
    internshipProgram,
    corporateLaunchpad,
    careerGuidance,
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
  currentState,
  birthplaceState,
  collegeState,
  degree,
  tenthPercentage,
  twelfthPercentage,
  totalExp,
  internshipExp,
  fullTimeExp,
  openToWork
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
      {
        "personal.contactNumber": {
          $regex: search,
          $options: "i",
        },
      },
      {
        "academics.higherEducation.collegeName": {
          $regex: search,
          $options: "i",
        },
      },
      {
        "personal.currentAddress.city": {
          $regex: search,
          $options: "i",
        },
      },
      {
        "academics.higherEducation.degree": {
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

  if (currentState) {
    match["personal.currentAddress.state"] = { $regex: currentState, $options: "i" };
  }

  if (birthplaceState) {
    match["personal.permanentAddress.address.state"] = { $regex: birthplaceState, $options: "i" };
  }

  if (collegeState) {
    match["academics.higherEducation.collegeState"] = { $regex: collegeState, $options: "i" };
  }

  if (degree) {
    match["academics.higherEducation.degree"] = { $regex: degree, $options: "i" };
  }

  if (tenthPercentage) {
    match["academics.schoolEducation.tenth.percentageRange"] = tenthPercentage;
  }

  if (twelfthPercentage) {
    match["academics.schoolEducation.twelfthOrDiploma.percentageRange"] = twelfthPercentage;
  }

  if (totalExp === "true" || totalExp === true) {
    match["experience.hasExperience"] = true;
  } else if (totalExp === "false" || totalExp === false) {
    match["experience.hasExperience"] = false;
  }

  if (openToWork !== undefined) {
    match["preferences.openToWork"] = openToWork === "true" || openToWork === true;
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
  currentState,
  birthplaceState,
  collegeState,
  degree,
  tenthPercentage,
  twelfthPercentage,
  totalExp,
  internshipExp,
  fullTimeExp,
  openToWork
}) => {
  const rawMatch = buildStudentMatch({
    dateFilter,
    search,
    gender,
    passingYear,
    lookingFor,
    profileStatus,
    currentState,
    birthplaceState,
    collegeState,
    degree,
    tenthPercentage,
    twelfthPercentage,
    totalExp,
    internshipExp,
    fullTimeExp,
    openToWork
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

      id: {
        $toString: "$_id",
      },

      userId: {
        $toString: "$userId",
      },

      uniqueId: 1,
      firstName: 1,
      lastName: 1,
      name: { $concat: ["$firstName", " ", "$lastName"] },

      email: "$user.email",
      isActive: { $ifNull: ["$user.isActive", true] },
      isBlocked: {
        $cond: [{ $eq: ["$user.isActive", false] }, true, false],
      },
      status: {
        $cond: {
          if: { $eq: ["$user.isActive", false] },
          then: "Blocked",
          else: {
            $cond: {
              if: { $eq: ["$profileCompleted", true] },
              then: "Complete Profile",
              else: "Incomplete Profile",
            },
          },
        },
      },

      gender: "$personal.gender",

      contactNumber: "$personal.contactNumber",
      mobileNo: { $ifNull: ["$personal.contactNumber", "N/A"] },

      tenthPercentage: "$academics.schoolEducation.tenth.percentageRange",
      twelfthPercentage: "$academics.schoolEducation.twelfthOrDiploma.percentageRange",

      currentState: { $ifNull: ["$personal.currentAddress.state", "N/A"] },
      currentCity: { $ifNull: ["$personal.currentAddress.city", "N/A"] },
      birthplaceState: { $ifNull: ["$personal.permanentAddress.address.state", "N/A"] },
      birthplace: "$personal.currentAddress.city",

      collegeState: {
        $ifNull: [
          "$academics.higherEducation.collegeState",
          { $ifNull: ["$academics.higherEducation.collegeLocation", "N/A"] }
        ],
      },
      collegeLocation: "$academics.higherEducation.collegeLocation",

      course: "$academics.higherEducation.degree",
      degree: { $ifNull: ["$academics.higherEducation.degree", "N/A"] },

      college: "$academics.higherEducation.collegeName",
      collegeName: { $ifNull: ["$academics.higherEducation.collegeName", "N/A"] },

      passingYear: "$academics.higherEducation.passingYear",

      internshipExp: {
        $cond: [{ $eq: ["$experience.hasExperience", true] }, "Yes", "No"],
      },
      fullTimeExp: {
        $cond: [{ $eq: ["$experience.hasExperience", true] }, "Yes", "No"],
      },
      totalExp: {
        $cond: [{ $eq: ["$experience.hasExperience", true] }, "1+ yrs", "0-1 yrs"],
      },

      lookingFor: "$preferences.preferredJobTypes",
      preferredProfile: "$preferences.preferredJobTypes",
      whichRoleLookingFor: "$preferences.preferredJobTypes",
      opportunities: "$preferences.preferredJobTypes",
      openToWork: { $ifNull: ["$preferences.openToWork", true] },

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
  currentState,
  birthplaceState,
  collegeState,
  degree,
  tenthPercentage,
  twelfthPercentage,
  totalExp,
  internshipExp,
  fullTimeExp,
  openToWork,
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
    currentState,
    birthplaceState,
    collegeState,
    degree,
    tenthPercentage,
    twelfthPercentage,
    totalExp,
    internshipExp,
    fullTimeExp,
    openToWork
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
  currentState,
  birthplaceState,
  collegeState,
  degree,
  tenthPercentage,
  twelfthPercentage,
  totalExp,
  internshipExp,
  fullTimeExp,
  openToWork
}) => {
  const pipeline = buildStudentPipeline({
    dateFilter,
    search,
    gender,
    passingYear,
    lookingFor,
    profileStatus,
    program,
    currentState,
    birthplaceState,
    collegeState,
    degree,
    tenthPercentage,
    twelfthPercentage,
    totalExp,
    internshipExp,
    fullTimeExp,
    openToWork
  });

  return Candidate.aggregate(pipeline);
};

export default {
  getAccountStats,
  getStudents,
  getStudentsForExport,
};