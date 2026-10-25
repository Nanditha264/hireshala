import mongoose from "mongoose";
import Application from "../models/application.model.js";
import Candidate from "../../candidate/models/candidate.model.js";
import ApiError from "../../../utils/apiError.util.js";

// Create Application
const createApplication = async (data) => {
  return await Application.create({
    ...data,

    statusHistory: [
      {
        status: "APPLIED",
        changedAt: new Date(),
      },
    ],
  });
};

// Check duplicate application
const findExistingApplication = async ({
  candidateId,
  applicationType,
  jobId,
  internshipId,
}) => {
  const query = {
    candidateId,
    applicationType,
  };

  if (applicationType === "JOB") {
    query.jobId = jobId;
  }

  if (applicationType === "INTERNSHIP") {
    query.internshipId = internshipId;
  }

  return await Application.findOne(query).lean();
};

// Get Candidate Applications
const getCandidateApplications = async (
  candidateId,
  applicationType,
  page = 1,
  limit = 10,
) => {
  const filter = {
    candidateId,
  };

  if (applicationType) {
    filter.applicationType = applicationType.toUpperCase();
  }

  const skip = (page - 1) * limit;

  const applications = await Application.find(filter)
    .sort({
      createdAt: -1,
    })
    .skip(skip)
    .limit(limit)
    .populate("candidateId", "firstName lastName email profilePicture")
  .populate({
    path: "jobId",
    select: "title location package companyId",
    populate: {
      path: "companyId",
      select: "organizationName logo",
    },
  })
  .populate({
    path: "internshipId",
    select: "title location stipend companyId",
    populate: {
      path: "companyId",
      select: "organizationName logo",
    },
  })
  .lean();
    // .populate("candidateId", "firstName lastName email profilePicture")
    // .populate("jobId", "title companyName location package ")
    // .populate("jobId.companyId","organizationName logo")
    // .populate("internshipId", "title companyName location stipend")
    // .populate("internshipId.companyId","organizationName logo")
    // .lean();

  const total = await Application.countDocuments(filter);

  const candidateProfile = await Candidate.findOne({ userId: candidateId }).select("resume").lean();
  const defaultResume = candidateProfile?.resume || null;

  const formattedApplications = applications.map((app) => {
    const resumeObj = app.resume || defaultResume;
    return {
      ...app,
      resume: app.resume || resumeObj,
      resumeId: app.resumeId || (resumeObj?.url ? resumeObj : resumeObj),
    };
  });

  return {
    applications: formattedApplications,

    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};



// Get Application Details
const getApplicationById = async (applicationId) => {
  return await Application.findOne({
    _id: applicationId
  })
    .populate("jobId", "title companyName location description")
    .populate("internshipId", "title companyName location description")
    .lean();
};

// Application Summary
const getApplicationSummary = async (candidateId) => {
  if (!candidateId || !mongoose.Types.ObjectId.isValid(candidateId)) {
    return {
      totalApplications: 0,
      jobApplications: 0,
      internshipApplications: 0,
    };
  }

  const result = await Application.aggregate([
    {
      $match: {
        candidateId: new mongoose.Types.ObjectId(candidateId),
      },
    },

    {
      $group: {
        _id: "$applicationType",

        count: {
          $sum: 1,
        },
      },
    },
  ]);

  const summary = {
    totalApplications: 0,

    jobApplications: 0,

    internshipApplications: 0,
  };

  result.forEach((item) => {
    summary.totalApplications += item.count;

    if (item._id === "JOB") {
      summary.jobApplications = item.count;
    }

    if (item._id === "INTERNSHIP") {
      summary.internshipApplications = item.count;
    }
  });

  return summary;
};



// --------------------------------------------------- //
//         Recruiter Application Stats                 //
// --------------------------------------------------- //
export const getRecruiterApplicationStats = async (jobIds = [], internshipIds = []) => {
    const ownership = [
      ...(jobIds.length ? [{ jobId: { $in: jobIds } }] : []),
      ...(internshipIds.length ? [{ internshipId: { $in: internshipIds } }] : []),
    ];
    if (!ownership.length) return [];

    const stats =  await Application.aggregate([
        {
            $match: {
                $or: ownership,
            },
        },
        {
            $group: {
                _id: "$status",
                count: { $sum: 1 },
            },
        },
    ]);


    return stats ;
}


// ---------------------------------------------------- //
//         Recruiter Job Applications                   //
// ---------------------------------------------------- //
const getRecruiterApplications = async ({
  jobIds = [],
  internshipIds = [],
  applicationType,
  page = 1,
  limit = 10,
}) => {
  const ownership = [];

  if ((!applicationType || applicationType === "JOB") && jobIds.length) {
    ownership.push({
      jobId: { $in: jobIds },
      applicationType: "JOB",
    });
  }

  if (
    (!applicationType || applicationType === "INTERNSHIP") &&
    internshipIds.length
  ) {
    ownership.push({
      internshipId: { $in: internshipIds },
      applicationType: "INTERNSHIP",
    });
  }
  const query = ownership.length ? { $or: ownership } : { _id: null };
  const skip = (page - 1) * limit;

  const [applications, total] = await Promise.all([
    Application.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("candidateId", "firstName lastName email profilePicture")
      .populate("jobId", "title companyName location")
      .populate("internshipId", "title companyName location")
      .lean(),
    Application.countDocuments(query),
  ]);

  const userIds = applications.map(a => a.candidateId?._id || a.candidateId).filter(Boolean);
  const candidateProfiles = await Candidate.find({ userId: { $in: userIds } }).select("userId resume").lean();
  const resumeMap = {};
  candidateProfiles.forEach(c => {
    if (c.userId) resumeMap[c.userId.toString()] = c.resume;
  });

  const formattedApplications = applications.map((app) => {
    const userIdStr = app.candidateId?._id ? app.candidateId._id.toString() : app.candidateId?.toString();
    const resumeObj = app.resume || (userIdStr ? resumeMap[userIdStr] : null);
    return {
      ...app,
      resume: app.resume || resumeObj,
      resumeId: app.resumeId || (resumeObj?.url ? resumeObj : resumeObj),
    };
  });

  return {
    applications: formattedApplications,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

// --------------------------------------------------- //
//         Recruiter Internship Applications           //
// --------------------------------------------------- //

// --------------------------------------------------- //
//        Candidate Profile                            //
// --------------------------------------------------- //
const getCandidateProfile = async (applicationId) => {
  const data = await Application
    .findById(applicationId)
    .populate("candidateId", "firstName lastName email profilePicture")
    .populate("resumeId", "url publicId")
    .lean();

  // 1. Check if application exists
  if (!data) {
    throw new Error("Application not found");
  }

  let candResume = null;
  if (data.candidateId?._id) {
    const cand = await Candidate.findOne({ userId: data.candidateId._id }).select("resume").lean();
    candResume = cand?.resume || null;
  }

  const resObj = data.resume || data.resumeId || candResume;

  // 2. Return payload safely using optional chaining and fallbacks
  return {
    candidate: {
      name: `${data.candidateId?.firstName || ''} ${data.candidateId?.lastName || ''}`.trim() || "N/A",
      email: data.candidateId?.email || null,
    },
    resume: {
      url: typeof resObj === "object" ? resObj?.url || resObj?.secureUrl : (resObj || null),
      secureUrl: typeof resObj === "object" ? resObj?.url || resObj?.secureUrl : (resObj || null),
      publicId: typeof resObj === "object" ? resObj?.publicId : null,
      fileName: typeof resObj === "object" ? resObj?.fileName || "Resume Link" : "Resume Link",
    },
  };
};




//--------------------------------------------------- //
//        Recruiter Ownership Verification            //
//--------------------------------------------------- //
const verifyRecruiterOwnership = async (applicationId, recruiterId) => {
    const application = await Application.findById(applicationId)
    .populate("jobId", "recruiterId")
    .populate("internshipId", "recruiterId")
    .lean();

    if (!application) {
        throw new ApiError(404, "Application not found");
    }


    // Check if the recruiter owns the job or internship associated with the application
    if (application.applicationType === "JOB" && application.jobId.recruiterId.toString() !== recruiterId) {
        throw new ApiError(403, "Unauthorized: You do not own this job application");
    }
    if (application.applicationType === "INTERNSHIP" && application.internshipId.recruiterId.toString() !== recruiterId) {
        throw new ApiError(403, "Unauthorized: You do not own this internship application");
    }

    return true;
};


// --------------------------------------------------- //
//        Update Application Status                     //
// --------------------------------------------------- //
const updateApplicationStatus = async (applicationId, newStatus) => {
    const application = await Application.findById(applicationId);

    if (!application) {
        throw new ApiError(404, "Application not found");
    }

    console.log("Updating application status for applicationId:", applicationId, "to newStatus:", newStatus);

    // Update status and add to history

    application.status = newStatus;
    application.statusHistory.push({
        status: newStatus,
        changedAt: new Date(),
    });

    await application.save();

    return application;
};


const countApplicationPerJobId = async (jobIds)=>{
  return await Application.aggregate([
    {
      $match : {
        jobId : {
          $in : jobIds
        }
      }
    },{
      $group : {
        _id : "$jobId",
        count : {
          $sum : 1
        }
      }
    }
  ])
}

const countApplicationPerInternshipId = async (internshipIds) => {
  return await Application.aggregate([
    {
      $match: {
        internshipId: {
          $in: internshipIds
        }
      }
    },
    {
      $group: {
        _id: "$internshipId",
        count: {
          $sum: 1
        }
      }
    }
  ])
}

export default {
  createApplication,

  findExistingApplication,

  getCandidateApplications,

  getApplicationSummary,

  getRecruiterApplicationStats, // done

  getCandidateProfile,

  getRecruiterApplications,

  updateApplicationStatus,

  getApplicationById,

  verifyRecruiterOwnership,

  countApplicationPerJobId,
  countApplicationPerInternshipId
};
