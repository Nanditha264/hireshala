import Recruiter from "../models/recruiter.model.js";
import ApiError from "../../../utils/apiError.util.js";
import { getRecruiterDashboardStats } from "../repositories/dashboard.repository.js";

export const getRecruiterDashboardStatsService = async (userId) => {
  let recruiter = await Recruiter.findOne({
    userId,
  }).select("_id");

  if (!recruiter) {
    try {
      const User = (await import("../../auth/models/user.model.js")).default;
      const user = await User.findById(userId);
      if (user) {
        recruiter = await Recruiter.create({
          userId: user._id,
          firstName: user.firstName || "Recruiter",
          lastName: user.lastName || "User",
          companyName: user.companyName || "Organization",
          companyEmail: user.email,
          contactNumber: user.phoneNumber || "0000000000",
          whatsappNumber: user.phoneNumber || "0000000000",
          profileCompleted: false,
        });
      }
    } catch {}
  }

  if (!recruiter) {
    return {
      totalListings: 0,
      activeJobs: 0,
      activeInternships: 0,
      activeOpportunities: 0,
      totalApplications: 0,
      shortlisted: 0,
      selected: 0,
    };
  }

  const stats = await getRecruiterDashboardStats(recruiter._id);

  return {
    ...stats,
    activeOpportunities: (stats.activeJobs || 0) + (stats.activeInternships || 0),
  };
};
