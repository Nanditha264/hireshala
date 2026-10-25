import applicationRepository 
from "../repositories/application.repository.js";
import {Status} from "../models/application.model.js";
import ApiError from "../../../utils/apiError.util.js";
import * as JobRepository from "../../job/repositories/job.repository.js";
import * as InternshipRepository from "../../internship/repositories/internship.repository.js";
import { findCandidateByUserId } from "../../candidate/repositories/candidate.repository.js";
import { createNotification } from "../../notification/services/notification.service.js";
import { NOTIFICATION_TYPES } from "../../notification/models/notification.model.js";
import candidateService from "../../candidate/services/candidate.service.js";



// Create Application
const applyForOpportunity = async (
  candidateId,
  data
) => {

  const candidateProfile = await findCandidateByUserId(candidateId);
  if (candidateProfile) {
    const completionPercentage = candidateProfile.profileCompletionPercentage ?? 0;
    if (completionPercentage < 80) {
      throw new ApiError(
        400,
        `Your profile completion is ${completionPercentage}%. You need at least 80% profile completion to apply for jobs and internships. Please complete your profile first.`
      );
    }
  }

  const existing =
    await applicationRepository
      .findExistingApplication({

        candidateId,

        applicationType:
          data.applicationType,

        jobId:
          data.jobId,

        internshipId:
          data.internshipId,

      });



  if(existing){

    throw new ApiError(
      400,
      "Already applied for this opportunity"
    );

  }



  let resumeData = data.resume || (data.resumeUrl ? { url: data.resumeUrl } : null) || candidateProfile?.resume || null;
  if (typeof resumeData === "string") {
    resumeData = { url: resumeData.trim(), fileName: "Resume Link", fileType: "link" };
  } else if (resumeData && typeof resumeData === "object" && (resumeData.url || resumeData.secureUrl)) {
    const validUrl = (resumeData.url || resumeData.secureUrl).trim();
    resumeData = {
      ...resumeData,
      url: validUrl,
      fileName: resumeData.fileName || "Resume Link",
      fileType: resumeData.fileType || "link",
    };
  }

  const application = await applicationRepository
    .createApplication({

      candidateId,

      ...data,

      ...(resumeData ? { resume: resumeData, resumeId: resumeData.url || resumeData._id || resumeData } : {}),

    });

  // If candidate profile does not have a resume URL yet, sync it
  if (resumeData?.url && (!candidateProfile?.resume || !candidateProfile?.resume?.url)) {
    try {
      await candidateService.updateCandidateResume(candidateId, resumeData.url);
    } catch (e) {}
  }

  await createNotification({
    recipient: candidateId,
    title: "Application Submitted",
    message: `Your ${application.applicationType.toLowerCase()} application has been submitted successfully.`,
    type: NOTIFICATION_TYPES.APPLICATION_SUBMITTED,
    metadata: { applicationId: application._id, applicationType: application.applicationType },
  });

  return application;

};




// Get Applications
const getApplications = async (
  candidateId,
  type,
  page,
  limit
) => {


  return await applicationRepository
    .getCandidateApplications(

      candidateId,

      type,

      page,

      limit

    );

};




// Get Details
const getApplicationDetails = async (
  applicationId
) => {


  return await applicationRepository
    .getApplicationById(

      applicationId

    );

};




// Summary
const getApplicationSummary = async (
  candidateId
) => {


  return await applicationRepository
    .getApplicationSummary(
      candidateId
    );

};

// --------------------------------------------------- //
//         Recruiter Application Stats                 //
// --------------------------------------------------- //
const getRecruiterApplicationStats = async (recruiterId) => {

    const recruiterJobs = await JobRepository.findRecruiterPostedJobs(recruiterId);
    const recruiterInternships = await InternshipRepository.getRecruiterInternships(recruiterId);

    const jobIds = recruiterJobs.map(job => job._id);
    const internshipIds = recruiterInternships.map(internship => internship._id);

    console.log("RECRUITER JOB IDS:", jobIds);

    if(jobIds.length === 0 && internshipIds.length === 0){
        return {
            totalApplicant: 0,
            newApplicant : 0,
            shortlisted : 0,
            interview : 0,
        }
    }


    const stats =  await applicationRepository.getRecruiterApplicationStats(jobIds, internshipIds);

    const statsMap = {};

    stats.forEach((stat) => {
        statsMap[stat._id] = stat.count;
    });

    const totalApplicant = Object.values(statsMap).reduce((total, count) => total + count, 0);

    return {
        totalApplicant: totalApplicant,
        newApplicant : statsMap[Status.APPLIED] || 0,
        shortlisted : statsMap[Status.SHORTLISTED] || 0,
        interview : statsMap[Status.INTERVIEW_SCHEDULED] || 0,
    }

};


// --------------------------------------------------- //
//         Recruiter Applications                      //
// --------------------------------------------------- //
const getRecruiterJobApplications = async (recruiterId, type, page, limit) => {
    const [recruiterJobs, recruiterInternships] = await Promise.all([
      JobRepository.findRecruiterPostedJobs(recruiterId),
      InternshipRepository.getRecruiterInternships(recruiterId),
    ]);
    return applicationRepository.getRecruiterApplications({
      jobIds: recruiterJobs.map(job => job._id),
      internshipIds: recruiterInternships.map(internship => internship._id),
      applicationType: type?.toUpperCase(),
      page,
      limit,
    });
}


// --------------------------------------------------- //
//        Candidate Profile                            //
// --------------------------------------------------- //
const getCandidateProfile = async (applicationId, recruiterId) => {
    await applicationRepository.verifyRecruiterOwnership(applicationId, recruiterId);
    return await applicationRepository.getCandidateProfile(applicationId);
};


//--------------------------------------------------- //
//               update status of application         //
//--------------------------------------------------- //
const updateApplicationStatus = async (applicationId, recruiterId, status) => {

  console.log("UPDATE STATUS:", applicationId, recruiterId, status);

    const isOwner = await applicationRepository.verifyRecruiterOwnership(applicationId, recruiterId);

 
    if (!isOwner) {
        throw new ApiError(403, "You are not authorized to update this application");
    }

    const validStatuses = Object.values(Status);

    if (!validStatuses.includes(status)) {
        throw new ApiError(400, "Invalid status value");
    }

    const application = await applicationRepository.updateApplicationStatus(applicationId, status);
    const notification = {
      [Status.SHORTLISTED]: {
        title: "Application Shortlisted",
        message: "Congratulations! Your application has been shortlisted.",
        type: NOTIFICATION_TYPES.APPLICATION_SHORTLISTED,
      },
      [Status.INTERVIEW_SCHEDULED]: {
        title: "Interview Scheduled",
        message: "Your application has progressed to the interview stage.",
        type: NOTIFICATION_TYPES.INTERVIEW_SCHEDULED,
      },
    }[status];

    if (notification) {
      await createNotification({
        recipient: application.candidateId,
        ...notification,
        metadata: { applicationId: application._id, applicationType: application.applicationType },
      });
    }

    return application;
}

const getCandidateIdByApplicationId = async (applicationId) => {
    const application = await applicationRepository.getApplicationById(applicationId);

    if (!application) {
        throw new ApiError(404, "Application not found");
    }

    return application.candidateId;
}



export default {

  applyForOpportunity,

  getApplications,

  getApplicationDetails,

  getApplicationSummary,

  getRecruiterJobApplications,

  getRecruiterApplicationStats,

  updateApplicationStatus,

  getCandidateProfile,
};
