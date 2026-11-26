import ApiError from "../../../../utils/apiError.util.js";
import { findCandidatesByUserIds } from "../../job-management/repositories/job-applicants.repository.js";
import { getAccessSummaries } from "./recruiter-access.service.js";
import {
  findRecruiterWithLogin,
  findRecruiterCompany,
  findRecruiterJobs,
  findRecruiterInternships,
  countApplicationsForPosts,
  findApplicationsWithStatus,
} from "../repositories/recruiter-overview.repository.js";
import {
  HIRED_STATUSES,
  buildRecruiterStats,
  mapHiredCandidate,
  mapRecruiterProfile,
  mapRecruiterCompany,
} from "../utils/recruiter-overview.utils.js";

const indexById = (posts) => new Map(posts.map((post) => [String(post._id), post]));

const toHiredRow = (application, candidates, jobsById, internshipsById) => {
  const isInternship = Boolean(application.internshipId);
  const postId = String(isInternship ? application.internshipId : application.jobId);
  const post = (isInternship ? internshipsById : jobsById).get(postId);
  const candidate = candidates.get(String(application.candidateId?._id));

  return mapHiredCandidate(application, candidate, post, isInternship);
};

/**
 * Everything the admin Recruiter Account Details page shows that is not in the
 * recruiter list: full profile, company, post and application counts, and the
 * candidates this recruiter hired.
 */
export const getRecruiterOverviewService = async (recruiterId) => {
  const recruiter = await findRecruiterWithLogin(recruiterId);

  if (!recruiter) {
    throw new ApiError(404, "Recruiter not found");
  }

  const [company, jobs, internships] = await Promise.all([
    findRecruiterCompany(recruiter),
    findRecruiterJobs(recruiterId),
    findRecruiterInternships(recruiterId),
  ]);

  const postIds = {
    jobIds: jobs.map((job) => job._id),
    internshipIds: internships.map((internship) => internship._id),
  };

  const [totalApplications, hiredApplications] = await Promise.all([
    countApplicationsForPosts(postIds),
    findApplicationsWithStatus(postIds, HIRED_STATUSES),
  ]);

  const userIds = hiredApplications.map((a) => a.candidateId?._id).filter(Boolean);
  const candidateList = await findCandidatesByUserIds(userIds);
  const candidates = new Map(candidateList.map((c) => [String(c.userId), c]));
  const jobsById = indexById(jobs);
  const internshipsById = indexById(internships);

  const access = (await getAccessSummaries([recruiter._id]))(recruiter._id);

  return {
    access,
    profile: mapRecruiterProfile(recruiter),
    company: mapRecruiterCompany(company, recruiter),
    stats: buildRecruiterStats({
      jobs,
      internships,
      totalApplications,
      totalHired: hiredApplications.length,
    }),
    hiredCandidates: hiredApplications.map((application) =>
      toHiredRow(application, candidates, jobsById, internshipsById)
    ),
  };
};
