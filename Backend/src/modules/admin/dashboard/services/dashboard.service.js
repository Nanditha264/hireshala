
import * as dashboardRepository from "../repositories/dashboard.repository.js";
import { JOB_STATUS } from "../../../job/models/job.model.js";
import { INTERNSHIP_STATUS } from "../../../internship/models/internship.model.js";
import { COMPANY_VERIFICATION_STATUS } from "../../../company/models/company.model.js";
import { PAYMENT_MODULES } from "../../../payment/models/payment.model.js";
import { ROLES } from "../../../../constants/roles.constant.js";
import {
  resolvePeriodRange,
  resolveDayRange,
  calcGrowthPercentage,
} from "../utils/dashboard.utils.js";

/* -------------------------------------------------------------------------- */
/*                             1. Overview Statistics                          */
/* -------------------------------------------------------------------------- */

export const getOverviewStatsService = async () => {
  return dashboardRepository.getOverviewCounts();
};

/* -------------------------------------------------------------------------- */
/*                          2. Pending Verifications                           */
/* -------------------------------------------------------------------------- */

export const getPendingVerificationsService = async () => {
  const [jobStatus, internshipStatus, companyStatus, recruiterStatus] = await Promise.all([
    dashboardRepository.getJobStatusBreakdown(),
    dashboardRepository.getInternshipStatusBreakdown(),
    dashboardRepository.getCompanyVerificationBreakdown(),
    dashboardRepository.getRecruiterVerificationBreakdown(),
  ]);

  const pendingJobs = jobStatus[JOB_STATUS.UNDER_REVIEW] || 0;
  const pendingInternships = internshipStatus[INTERNSHIP_STATUS.UNDER_REVIEW] || 0;
  const pendingCompanies = companyStatus[COMPANY_VERIFICATION_STATUS.PENDING] || 0;
  const pendingRecruiters = recruiterStatus.pending || 0;

  return {
    pendingJobs,
    pendingInternships,
    pendingCompanies,
    pendingRecruiters,
    totalPending: pendingJobs + pendingInternships + pendingCompanies + pendingRecruiters,
    breakdown: {
      jobs: jobStatus,
      internships: internshipStatus,
      companies: companyStatus,
      recruiters: recruiterStatus,
    },
    notes: [
      "Job/Internship pending state maps to status = UNDER_REVIEW; Company pending state maps to verificationStatus = PENDING.",
      "Recruiter verification currently only has the boolean `isCompanyVerified` flag — REJECTED/SUSPENDED states don't exist on the Recruiter schema yet, so pendingRecruiters = isCompanyVerified:false.",
    ],
  };
};

/* -------------------------------------------------------------------------- */
/*                             5. Support Tickets                              */
/* -------------------------------------------------------------------------- */

const KNOWN_TICKET_STATUSES = new Set(["OPEN", "PENDING", "RESOLVED", "CLOSED"]);

export const getSupportTicketsService = async () => {
  const breakdown = await dashboardRepository.getTicketStatusBreakdown();

  const totalTickets = Object.values(breakdown).reduce((sum, count) => sum + count, 0);
  const otherTickets = Object.keys(breakdown)
    .filter((status) => !KNOWN_TICKET_STATUSES.has(status))
    .reduce((sum, status) => sum + breakdown[status], 0);

  return {
    totalTickets,
    resolvedTickets: breakdown.RESOLVED || 0,
    pendingTickets: breakdown.PENDING || 0,
    openTickets: breakdown.OPEN || 0,
    closedTickets: breakdown.CLOSED || 0,
    otherTickets,
    breakdown,
  };
};

/* -------------------------------------------------------------------------- */
/*                             6. New Users Today                              */
/* -------------------------------------------------------------------------- */

export const getNewUsersTodayService = async (date) => {
  const { start, end } = resolveDayRange(date);

  const [roleBreakdown, companies] = await Promise.all([
    dashboardRepository.getUserRegistrationsByRole(start, end),
    dashboardRepository.countNewCompanies(start, end),
  ]);

  // Historically both "student" and "candidate" role values have been used
  // to represent the candidate/student persona (see User model default vs
  // candidate signup) — both are counted under "students" here.
  const students = (roleBreakdown[ROLES.STUDENT] || 0) + (roleBreakdown[ROLES.CANDIDATE] || 0);
  const recruiters = roleBreakdown[ROLES.RECRUITER] || 0;

  return {
    date: start.toISOString().slice(0, 10),
    students,
    recruiters,
    companies,
    total: students + recruiters + companies,
    breakdown: {
      byRole: roleBreakdown,
      companies,
    },
  };
};

/* -------------------------------------------------------------------------- */
/*                          3 & 4. Revenue / Enrollment sources                */
/* -------------------------------------------------------------------------- */

/**
 * There is currently no Payment / Subscription / PremiumProgram pricing
 * model implemented in this codebase (they exist only as empty stub
 * files), so there is no ledger to compute real monetary revenue from.
 * Enrollment counts below ARE real, sourced from PremiumApplication,
 * CorporateLaunchpadApplication and CareerGuidance. Revenue fields are
 * kept in the response shape (as 0 / dataAvailable:false) so the
 * frontend can integrate now and light up automatically once a Payment
 * ledger exists.
 */
const usePaymentCountOrFallback = (paymentCount, fallbackCount) => {
  if (paymentCount === null || paymentCount === undefined) {
    return Number(fallbackCount || 0);
  }

  return Number(paymentCount);
};

const fetchEnrollmentSourceCounts = async (start, end, previousStart, previousEnd) => {
  const [
    internshipPaymentCurrent,
    internshipPaymentPrevious,
    launchpadPaymentCurrent,
    launchpadPaymentPrevious,
    careerGuidancePaymentCurrent,
    careerGuidancePaymentPrevious,
    recruiterPaymentCurrent,
    recruiterPaymentPrevious,
    internshipLegacyCurrent,
    internshipLegacyPrevious,
    launchpadLegacyCurrent,
    launchpadLegacyPrevious,
    careerGuidanceLegacyCurrent,
    careerGuidanceLegacyPrevious,
  ] = await Promise.all([
    dashboardRepository.countSuccessfulPaymentsByModule(PAYMENT_MODULES.INTERNSHIP_PROGRAM, start, end),
    dashboardRepository.countSuccessfulPaymentsByModule(PAYMENT_MODULES.INTERNSHIP_PROGRAM, previousStart, previousEnd),
    dashboardRepository.countSuccessfulPaymentsByModule(PAYMENT_MODULES.CORPORATE_LAUNCHPAD, start, end),
    dashboardRepository.countSuccessfulPaymentsByModule(PAYMENT_MODULES.CORPORATE_LAUNCHPAD, previousStart, previousEnd),
    dashboardRepository.countSuccessfulPaymentsByModule(PAYMENT_MODULES.CAREER_GUIDANCE, start, end),
    dashboardRepository.countSuccessfulPaymentsByModule(PAYMENT_MODULES.CAREER_GUIDANCE, previousStart, previousEnd),
    dashboardRepository.countSuccessfulPaymentsByModule(PAYMENT_MODULES.RECRUITER_POSTING, start, end),
    dashboardRepository.countSuccessfulPaymentsByModule(PAYMENT_MODULES.RECRUITER_POSTING, previousStart, previousEnd),
    dashboardRepository.countPremiumApplications(start, end),
    dashboardRepository.countPremiumApplications(previousStart, previousEnd),
    dashboardRepository.countCorporateLaunchpadApplications(start, end),
    dashboardRepository.countCorporateLaunchpadApplications(previousStart, previousEnd),
    dashboardRepository.countCareerGuidanceBookings(start, end),
    dashboardRepository.countCareerGuidanceBookings(previousStart, previousEnd),
  ]);

  return {
    internship: {
      current: usePaymentCountOrFallback(internshipPaymentCurrent, internshipLegacyCurrent),
      previous: usePaymentCountOrFallback(internshipPaymentPrevious, internshipLegacyPrevious),
    },
    launchpad: {
      current: usePaymentCountOrFallback(launchpadPaymentCurrent, launchpadLegacyCurrent),
      previous: usePaymentCountOrFallback(launchpadPaymentPrevious, launchpadLegacyPrevious),
    },
    careerGuidance: {
      current: usePaymentCountOrFallback(careerGuidancePaymentCurrent, careerGuidanceLegacyCurrent.paid),
      previous: usePaymentCountOrFallback(careerGuidancePaymentPrevious, careerGuidanceLegacyPrevious.paid),
    },
    recruiter: {
      current: usePaymentCountOrFallback(recruiterPaymentCurrent, 0),
      previous: usePaymentCountOrFallback(recruiterPaymentPrevious, 0),
    },
  };
};

const REVENUE_DATA_NOTES = [
  "Monetary values are placeholders (0) — there is no Payment/Subscription/PremiumProgram pricing model implemented yet to source real amounts from.",
  "enrollmentCount / totalEnrollments and their growth percentages ARE real, computed from PremiumApplication, CorporateLaunchpadApplication (status=SUBMITTED) and CareerGuidance (paymentStatus=SUCCESS) records for the selected period.",
  "Recruiter Revenue is derived from successful RecruiterPosting payments in the Payment ledger for the selected period.",
];

export const getRevenueDistributionService = async ({ period, startDate, endDate }) => {
  const { start, end, previousStart, previousEnd } = resolvePeriodRange({
    period,
    startDate,
    endDate,
  });

  const sources = await fetchEnrollmentSourceCounts(start, end, previousStart, previousEnd);

  const buildCategory = (key, label, current, previous) => ({
    key,
    label,
    revenue: 0,
    previousRevenue: 0,
    growthPercentage: 0,
    percentageOfTotal: 0,
    enrollmentCount: current,
    previousEnrollmentCount: previous,
    enrollmentGrowthPercentage: calcGrowthPercentage(current, previous),
    dataAvailable: false,
  });

  const categories = [
    buildCategory("INTERNSHIP_PROGRAMS", "Internship Programs", sources.internship.current, sources.internship.previous),
    buildCategory("CORPORATE_LAUNCHPAD", "Corporate LaunchPad", sources.launchpad.current, sources.launchpad.previous),
    buildCategory("CAREER_GUIDANCE", "Career Guidance", sources.careerGuidance.current, sources.careerGuidance.previous),
    buildCategory("RECRUITER_REVENUE", "Recruiter Revenue", sources.recruiter.current, sources.recruiter.previous),
  ];

  const totalRevenue = categories.reduce((sum, category) => sum + category.revenue, 0);
  const previousTotalRevenue = categories.reduce((sum, category) => sum + category.previousRevenue, 0);

  return {
    period,
    range: { start, end },
    previousRange: { start: previousStart, end: previousEnd },
    currency: "INR",
    totalRevenue,
    previousTotalRevenue,
    growthPercentage: calcGrowthPercentage(totalRevenue, previousTotalRevenue),
    categories,
    notes: REVENUE_DATA_NOTES,
  };
};

export const getEnrollmentAnalyticsService = async ({ period, startDate, endDate }) => {
  const { start, end, previousStart, previousEnd } = resolvePeriodRange({
    period,
    startDate,
    endDate,
  });

  const sources = await fetchEnrollmentSourceCounts(start, end, previousStart, previousEnd);

  const buildCategory = (key, label, current, previous) => ({
    key,
    label,
    totalEnrollments: current,
    previousEnrollments: previous,
    percentageGrowth: calcGrowthPercentage(current, previous),
    revenue: 0,
    previousRevenue: 0,
    revenueGrowthPercentage: 0,
    dataAvailable: false,
  });

  const categories = [
    buildCategory("INTERNSHIP_STUDENTS", "Internship Students", sources.internship.current, sources.internship.previous),
    buildCategory("LAUNCHPAD_ENROLLMENTS", "Launchpad Enrollments", sources.launchpad.current, sources.launchpad.previous),
    buildCategory("CAREER_GUIDANCE", "Career Guidance", sources.careerGuidance.current, sources.careerGuidance.previous),
  ];

  
  const totalEnrollments = categories.reduce((sum, category) => sum + category.totalEnrollments, 0);
  const previousTotalEnrollments = categories.reduce((sum, category) => sum + category.previousEnrollments, 0);

  return {
    period,
    range: { start, end },
    previousRange: { start: previousStart, end: previousEnd },
    totalEnrollments,
    previousTotalEnrollments,
    overallGrowthPercentage: calcGrowthPercentage(totalEnrollments, previousTotalEnrollments),
    categories,
    notes: REVENUE_DATA_NOTES.slice(0, 2),
  };
};

export default {
  getOverviewStatsService,
  getPendingVerificationsService,
  getSupportTicketsService,
  getNewUsersTodayService,
  getRevenueDistributionService,
  getEnrollmentAnalyticsService,
};
