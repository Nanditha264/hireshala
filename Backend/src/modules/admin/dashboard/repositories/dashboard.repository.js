import Candidate from "../../../candidate/models/candidate.model.js";
import Recruiter from "../../../recruiter/models/recruiter.model.js";
import Company from "../../../company/models/company.model.js";
import Internship, { INTERNSHIP_STATUS } from "../../../internship/models/internship.model.js";
import Job, { JOB_STATUS } from "../../../job/models/job.model.js";
import User from "../../../auth/models/user.model.js";
import Ticket from "../../../recruiter/models/ticket.model.js";
import PremiumApplication from "../../../premium/models/premiumApplication.model.js";
import CorporateLaunchpadApplication from "../../../premium/models/corporateLaunchpadApplication.model.js";
import CareerGuidance, { PAYMENT_STATUSES } from "../../../career-guidance/models/career-guidance.model.js";
import Payment, { PAYMENT_STATUSES as PAYMENT_STATUS_ENUM } from "../../../payment/models/payment.model.js";
import { ROLES } from "../../../../constants/roles.constant.js";


const groupCountsToMap = (rows) => {
  const map = {};
  rows.forEach((row) => {
    map[row._id] = row.count;
  });
  return map;
};

/* -------------------------------------------------------------------------- */
/*                             1. Overview Statistics                          */
/* -------------------------------------------------------------------------- */

/**
 * estimatedDocumentCount() is used for un-filtered totals — it reads
 * collection metadata instead of scanning documents, which is the
 * cheapest possible count. Filtered counts use countDocuments() against
 * already-indexed fields (status, role).
 */
export const getOverviewCounts = async () => {
  const [
    totalStudents,
    totalRecruiters,
    totalCompanies,
    activeInternships,
    activeJobs,
    activeSubadmins,
  ] = await Promise.all([
    Candidate.estimatedDocumentCount(),
    Recruiter.estimatedDocumentCount(),
    Company.estimatedDocumentCount(),
    Internship.countDocuments({ status: INTERNSHIP_STATUS.PUBLISHED, isActive: true }),
    Job.countDocuments({ status: JOB_STATUS.PUBLISHED }),
    // Subadmin Module should be here. 
    User.countDocuments({ role: ROLES.SUB_ADMIN, isActive: true }),
  ]);

  return {
    totalStudents,
    totalRecruiters,
    totalCompanies,
    activeInternships,
    activeJobs,
    activeSubadmins,
  };
};

/* -------------------------------------------------------------------------- */
/*                          2. Pending Verifications                           */
/* -------------------------------------------------------------------------- */

export const getJobStatusBreakdown = async () =>
  groupCountsToMap(
    await Job.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
  );

export const getInternshipStatusBreakdown = async () =>
  groupCountsToMap(
    await Internship.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
  );

export const getCompanyVerificationBreakdown = async () =>
  groupCountsToMap(
    await Company.aggregate([{ $group: { _id: "$verificationStatus", count: { $sum: 1 } } }]),
  );

/**
 * Recruiter schema currently only tracks verification via the boolean
 * `isCompanyVerified` flag — there is no PENDING/REJECTED/SUSPENDED
 * enum on Recruiter yet.
 */
export const getRecruiterVerificationBreakdown = async () => {
  const rows = await Recruiter.aggregate([
    { $group: { _id: "$isCompanyVerified", count: { $sum: 1 } } },
  ]);

  const result = { verified: 0, pending: 0 };
  rows.forEach((row) => {
    if (row._id === true) result.verified = row.count;
    else result.pending += row.count;
  });

  return result;
};

/* -------------------------------------------------------------------------- */
/*                             5. Support Tickets                              */
/* -------------------------------------------------------------------------- */

export const getTicketStatusBreakdown = async () =>
  groupCountsToMap(
    await Ticket.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
  );

/* -------------------------------------------------------------------------- */
/*                             6. New Users Today                              */
/* -------------------------------------------------------------------------- */

export const getUserRegistrationsByRole = async (start, end) =>
  groupCountsToMap(
    await User.aggregate([
      { $match: { createdAt: { $gte: start, $lt: end } } },
      { $group: { _id: "$role", count: { $sum: 1 } } },
    ]),
  );

export const countNewCompanies = async (start, end) =>
  Company.countDocuments({ createdAt: { $gte: start, $lt: end } });

/* -------------------------------------------------------------------------- */
/*                4. Enrollment sources (real counts, no revenue yet)          */
/* -------------------------------------------------------------------------- */

export const countPremiumApplications = async (start, end) =>
  PremiumApplication.countDocuments({
    status: "SUBMITTED",
    submittedAt: { $gte: start, $lt: end },
  });

export const countCorporateLaunchpadApplications = async (start, end) =>
  CorporateLaunchpadApplication.countDocuments({
    status: "SUBMITTED",
    submittedAt: { $gte: start, $lt: end },
  });

export const countCareerGuidanceBookings = async (start, end) => {
  const [total, paid] = await Promise.all([
    CareerGuidance.countDocuments({ createdAt: { $gte: start, $lt: end } }),
    CareerGuidance.countDocuments({
      createdAt: { $gte: start, $lt: end },
      paymentStatus: PAYMENT_STATUSES.SUCCESS,
    }),
  ]);

  return { total, paid };
};

export const countSuccessfulPaymentsByModule = async (moduleType, start, end) =>
  Payment.countDocuments({
    moduleType,
    paymentStatus: PAYMENT_STATUS_ENUM.SUCCESS,
    paymentDate: { $gte: start, $lt: end },
  });

export default {
  getOverviewCounts,
  getJobStatusBreakdown,
  getInternshipStatusBreakdown,
  getCompanyVerificationBreakdown,
  getRecruiterVerificationBreakdown,
  getTicketStatusBreakdown,
  getUserRegistrationsByRole,
  countNewCompanies,
  countPremiumApplications,
  countCorporateLaunchpadApplications,
  countCareerGuidanceBookings,
  countSuccessfulPaymentsByModule,
};
