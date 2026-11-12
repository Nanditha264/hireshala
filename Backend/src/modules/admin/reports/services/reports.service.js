import User from "../../../auth/models/user.model.js";
import Payment, { PAYMENT_STATUSES } from "../../../payment/models/payment.model.js";
import Job, { JOB_STATUS } from "../../../job/models/job.model.js";
import Internship, { INTERNSHIP_STATUS } from "../../../internship/models/internship.model.js";
import Application from "../../../application/models/application.model.js";

const buildDateMatch = (startDate, endDate, dateField = "createdAt") => {
  const match = {};
  if (startDate || endDate) {
    match[dateField] = {};
    if (startDate) {
      match[dateField].$gte = new Date(startDate);
    }
    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      match[dateField].$lte = end;
    }
  }
  return match;
};

export const getUsersReportService = async ({ startDate, endDate } = {}) => {
  const dateMatch = buildDateMatch(startDate, endDate);

  const [roleBreakdown, totalCount, activeCount, verifiedCount, timeline] = await Promise.all([
    User.aggregate([
      { $match: dateMatch },
      { $group: { _id: "$role", count: { $sum: 1 } } },
    ]),
    User.countDocuments(dateMatch),
    User.countDocuments({ ...dateMatch, isActive: true }),
    User.countDocuments({ ...dateMatch, isEmailVerified: true }),
    User.aggregate([
      { $match: dateMatch },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]),
  ]);

  const roles = {};
  roleBreakdown.forEach((r) => {
    roles[r._id || "unknown"] = r.count;
  });

  return {
    totalUsers: totalCount,
    activeUsers: activeCount,
    verifiedUsers: verifiedCount,
    roles,
    timeline: timeline.map((t) => ({
      period: `${t._id.year}-${String(t._id.month).padStart(2, "0")}`,
      count: t.count,
    })),
  };
};

export const getPaymentsReportService = async ({ startDate, endDate } = {}) => {
  const dateMatch = buildDateMatch(startDate, endDate, "paymentDate");

  const [statusBreakdown, moduleBreakdown, totals, timeline] = await Promise.all([
    Payment.aggregate([
      { $match: dateMatch },
      {
        $group: {
          _id: "$paymentStatus",
          count: { $sum: 1 },
          amount: { $sum: "$amount" },
        },
      },
    ]),
    Payment.aggregate([
      { $match: { ...dateMatch, paymentStatus: PAYMENT_STATUSES.SUCCESS } },
      {
        $group: {
          _id: "$moduleType",
          count: { $sum: 1 },
          amount: { $sum: "$amount" },
        },
      },
    ]),
    Payment.aggregate([
      { $match: { ...dateMatch, paymentStatus: PAYMENT_STATUSES.SUCCESS } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$amount" },
          successfulTransactions: { $sum: 1 },
        },
      },
    ]),
    Payment.aggregate([
      { $match: { ...dateMatch, paymentStatus: PAYMENT_STATUSES.SUCCESS } },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          revenue: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]),
  ]);

  return {
    totalRevenue: totals[0]?.totalRevenue || 0,
    successfulTransactions: totals[0]?.successfulTransactions || 0,
    statusBreakdown: statusBreakdown.map((s) => ({
      status: s._id,
      count: s.count,
      amount: s.amount,
    })),
    moduleBreakdown: moduleBreakdown.map((m) => ({
      module: m._id,
      count: m.count,
      amount: m.amount,
    })),
    timeline: timeline.map((t) => ({
      period: `${t._id.year}-${String(t._id.month).padStart(2, "0")}`,
      revenue: t.revenue,
      transactions: t.count,
    })),
  };
};

export const getJobsReportService = async ({ startDate, endDate } = {}) => {
  const dateMatch = buildDateMatch(startDate, endDate);

  const [jobStatusBreakdown, internshipStatusBreakdown, workModeBreakdown, totalApplications] = await Promise.all([
    Job.aggregate([
      { $match: dateMatch },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
    Internship.aggregate([
      { $match: dateMatch },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
    Job.aggregate([
      { $match: dateMatch },
      { $group: { _id: "$workMode", count: { $sum: 1 } } },
    ]),
    Application.countDocuments(dateMatch),
  ]);

  const jobStatuses = {};
  jobStatusBreakdown.forEach((s) => {
    jobStatuses[s._id || "unknown"] = s.count;
  });

  const internshipStatuses = {};
  internshipStatusBreakdown.forEach((s) => {
    internshipStatuses[s._id || "unknown"] = s.count;
  });

  const workModes = {};
  workModeBreakdown.forEach((w) => {
    workModes[w._id || "unknown"] = w.count;
  });

  return {
    jobs: {
      total: Object.values(jobStatuses).reduce((a, b) => a + b, 0),
      published: jobStatuses[JOB_STATUS.PUBLISHED] || 0,
      underReview: jobStatuses[JOB_STATUS.UNDER_REVIEW] || 0,
      rejected: jobStatuses[JOB_STATUS.REJECTED] || 0,
      breakdown: jobStatuses,
    },
    internships: {
      total: Object.values(internshipStatuses).reduce((a, b) => a + b, 0),
      published: internshipStatuses[INTERNSHIP_STATUS.PUBLISHED] || 0,
      underReview: internshipStatuses[INTERNSHIP_STATUS.UNDER_REVIEW] || 0,
      rejected: internshipStatuses[INTERNSHIP_STATUS.REJECTED] || 0,
      breakdown: internshipStatuses,
    },
    workModes,
    totalApplications,
  };
};
