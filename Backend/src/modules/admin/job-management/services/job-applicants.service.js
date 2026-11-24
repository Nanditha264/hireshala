import * as jobRepository from "../../../job/repositories/job.repository.js";
import ApiError from "../../../../utils/apiError.util.js";
import {
  findApplicationsByJobId,
  findCandidatesByUserIds,
} from "../repositories/job-applicants.repository.js";
import { mapJobApplicant, summariseApplicants } from "../utils/job-applicants.utils.js";

/**
 * Turns raw applications into the rows and counts the admin Applications popup
 * shows. Shared by the job and internship applicants endpoints.
 */
export const buildApplicantsPayload = async (applications, opportunityTitle) => {
  const userIds = applications.map((a) => a.candidateId?._id).filter(Boolean);
  const candidates = await findCandidatesByUserIds(userIds);
  const candidateByUserId = new Map(candidates.map((c) => [String(c.userId), c]));

  const applicants = applications.map((application) =>
    mapJobApplicant(
      application,
      candidateByUserId.get(String(application.candidateId?._id)),
      opportunityTitle
    )
  );

  return { applicants, summary: summariseApplicants(applicants) };
};

export const getJobApplicantsService = async (jobId) => {
  const job = await jobRepository.findJobById(jobId);

  if (!job) {
    throw new ApiError(404, "Job not found");
  }

  const applications = await findApplicationsByJobId(jobId);

  return buildApplicantsPayload(applications, job.title);
};
