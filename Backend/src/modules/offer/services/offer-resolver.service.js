import ApiError from "../../../utils/apiError.util.js";
import User from "../../auth/models/user.model.js";
import Candidate from "../../candidate/models/candidate.model.js";

import Job from "../../job/models/job.model.js";
import Internship from "../../internship/models/internship.model.js";
import { COMPENSATION_TYPES, OFFER_TYPES } from "../models/offer.model.js";

export const resolveCandidate = async (candidateId, body = {}) => 
  {
  const [user, profile] = await Promise.all([
    User.findById(candidateId).lean(),
    Candidate.findOne({ $or: [{ _id: candidateId }, { userId: candidateId }] }).lean(),
  ]);

  if (!user && !profile)
   {
    throw new ApiError(404, "Candidate not found.");
  }

  const fullName = [profile?.firstName, 
    profile?.lastName].filter(Boolean).join(" ").trim();

  return {
    candidateName: body.candidateName || fullName || user?.email,
    candidateEmail: body.candidateEmail || user?.email,
    candidateWhatsAppNumber: profile?.personal?.whatsappNumber || profile?.personal?.contactNumber || null,
    notificationRecipientId: user?._id || profile?.userId || null,
  };
};

export const resolveCandidateWhatsAppNumber = async (candidateId) => {
  const profile = await Candidate.findOne({ $or: [{ _id: candidateId }, { userId: candidateId }] })
    .select("personal.whatsappNumber personal.contactNumber")
    .lean();

  return profile?.personal?.whatsappNumber || profile?.personal?.contactNumber || null;
};

export const resolvePosting = async ({ offerType, jobId, 
  internshipId, body = {} }) => 
  {
  if (offerType === OFFER_TYPES.JOB) 
    {
    if (!jobId) 
      {
      throw new ApiError(400, "jobId is required for job offers.");
    }

    const job = await Job.findById(jobId).lean();
    if (!job) throw new ApiError(404, "Job not found.");

    return {
      role: body.role || job.title,
      department: body.department || job.department,
      compensation: body.compensation ?? job.package?.maxCTC ?? job.package?.minCTC,
      compensationType: body.compensationType || COMPENSATION_TYPES.LPA,
    };
  }

  if (offerType === OFFER_TYPES.INTERNSHIP)
    {
    if (!internshipId)
     {
      throw new ApiError(400, "internshipId is required for internship offers.");
    }

    const internship = await Internship.findById(internshipId).lean();
    if (!internship) throw new ApiError(404, "Internship not found.");

    return {
      role: body.role || internship.title,
      department: body.department || internship.department,
      compensation: body.compensation ?? internship.stipend?.max ?? internship.stipend?.min,
      compensationType: body.compensationType || COMPENSATION_TYPES.MONTHLY,
    };
  }

  throw new ApiError(400, "Invalid offer type.");
};



