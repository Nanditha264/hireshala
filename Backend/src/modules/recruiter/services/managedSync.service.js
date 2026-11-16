import Job from "../../job/models/job.model.js";
import Internship from "../../internship/models/internship.model.js";
import Recruiter from "../models/recruiter.model.js";
import User from "../../auth/models/user.model.js";
import logger from "../../../config/logger.config.js";

/**
 * Synchronizes existing opportunities posted by admin-managed recruiters
 * (such as recruiter@hireshala.com) so that their postedByType, isManaged,
 * and badge flags correctly route them to the /premium-opportunities view.
 */
export const syncManagedOpportunities = async () => {
  try {
    const managedUsers = await User.find({
      email: {
        $in: [
          "recruiter@hireshala.com",
          "offers-demo-recruiter@hireshala.com",
        ],
      },
    }).select("_id email");

    const managedUserIds = managedUsers.map((u) => u._id);

    const managedRecruiters = await Recruiter.find({
      $or: [
        { userId: { $in: managedUserIds } },
        { personalEmail: "recruiter@hireshala.com" },
        { isAdminManaged: true },
      ],
    }).select("_id");

    const recruiterIds = managedRecruiters.map((r) => r._id);

    if (recruiterIds.length === 0) {
      return;
    }

    const jobResult = await Job.updateMany(
      {
        recruiterId: { $in: recruiterIds },
        $or: [
          { postedByType: { $ne: "MANAGED_BY_HIRESHALA" } },
          { isManaged: { $ne: true } },
          { badge: { $ne: "Managed by Hireshala" } },
        ],
      },
      {
        $set: {
          postedByType: "MANAGED_BY_HIRESHALA",
          isManaged: true,
          badge: "Managed by Hireshala",
        },
      }
    );

    const intResult = await Internship.updateMany(
      {
        recruiterId: { $in: recruiterIds },
        $or: [
          { postedByType: { $ne: "MANAGED_BY_HIRESHALA" } },
          { isManaged: { $ne: true } },
          { badge: { $ne: "Managed by Hireshala" } },
        ],
      },
      {
        $set: {
          postedByType: "MANAGED_BY_HIRESHALA",
          isManaged: true,
          badge: "Managed by Hireshala",
        },
      }
    );

    if (jobResult.modifiedCount > 0 || intResult.modifiedCount > 0) {
      logger.info(
        `Synchronized managed opportunities: ${jobResult.modifiedCount} jobs, ${intResult.modifiedCount} internships updated to MANAGED_BY_HIRESHALA.`
      );
    }
  } catch (err) {
    logger.warn("Sync managed opportunities skipped or failed:", err.message);
  }
};

export default {
  syncManagedOpportunities,
};
