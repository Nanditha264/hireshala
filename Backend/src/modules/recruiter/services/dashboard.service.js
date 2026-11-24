import Recruiter from "../models/recruiter.model.js";
import ApiError from "../../../utils/apiError.util.js";
import { getRecruiterDashboardStats } from "../repositories/dashboard.repository.js";
import { getDeletedOpportunitiesCount } from "./deletedOpportunities.service.js";

export const getRecruiterDashboardStatsService = async (userId) => {
  const recruiter = await Recruiter.findOne({
    userId,
  }).select("_id deletedOpportunities");

  if (!recruiter) {
    return {
      totalListings: 0,
      activeJobs: 0,
      activeInternships: 0,
      activeOpportunities: 0,
      totalApplications: 0,
      shortlisted: 0,
      selected: 0,
      underReview: 0,
      deletedOpportunities: 0,
    };
  }

  const stats = await getRecruiterDashboardStats(recruiter._id);

  return {
    ...stats,
    activeOpportunities: (stats.activeJobs || 0) + (stats.activeInternships || 0),
    deletedOpportunities: getDeletedOpportunitiesCount(recruiter),
  };
};
