import Job, { JOB_STATUS } from "../../job/models/job.model.js";
import Internship, {
  INTERNSHIP_STATUS,
} from "../../internship/models/internship.model.js";

/**
 * Get recruiter dashboard statistics
 *
 * Total Listings      = All jobs + all internships
 * Active Jobs         = Published jobs
 * Active Internships  = Published + active internships
 */
export const getRecruiterDashboardStats = async (recruiterId) => {
  const [
    totalJobs,
    totalInternships,
    activeJobs,
    activeInternships,
  ] = await Promise.all([
    // Total jobs posted by recruiter
    Job.countDocuments({
      recruiterId,
    }),

    // Total internships posted by recruiter
    Internship.countDocuments({
      recruiterId,
    }),

    // Active jobs
    Job.countDocuments({
      recruiterId,
      status: JOB_STATUS.PUBLISHED,
    }),

    // Active internships
    Internship.countDocuments({
      recruiterId,
      status: INTERNSHIP_STATUS.PUBLISHED,
      isActive: true,
    }),
  ]);

  return {
    totalListings: totalJobs + totalInternships,
    activeJobs,
    activeInternships,
  };
};