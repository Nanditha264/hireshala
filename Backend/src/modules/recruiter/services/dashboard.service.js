import Recruiter from "../models/recruiter.model.js";
import ApiError from "../../../utils/apiError.util.js";
import { getRecruiterDashboardStats } from "../repositories/dashboard.repository.js";

export const getRecruiterDashboardStatsService = async (userId) => {
  const recruiter = await Recruiter.findOne({
    userId,
  }).select("_id");

  if (!recruiter) {
    throw new ApiError(404, "Recruiter profile not found.");
  }

  const stats = await getRecruiterDashboardStats(recruiter._id);

  return stats;
};
