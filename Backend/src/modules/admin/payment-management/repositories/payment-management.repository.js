import Payment, { PAYMENT_STATUSES, PAYMENT_MODULES } from "../../../payment/models/payment.model.js";

/**
 * Fetch aggregation statistics for the payment dashboard cards
 */
export const getPaymentStats = async () => {
  const now = new Date();
  
  // Calculate start of today (UTC midnight based on local server calendar)
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  // Calculate start of current month
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const stats = await Payment.aggregate([
    {
      $facet: {
        totalPayments: [{ $count: "count" }],
        totalRevenue: [
          { $match: { paymentStatus: PAYMENT_STATUSES.SUCCESS } },
          { $group: { _id: null, total: { $sum: "$amount" } } }
        ],
        recruiterPostingRevenue: [
          { $match: { paymentStatus: PAYMENT_STATUSES.SUCCESS, moduleType: PAYMENT_MODULES.RECRUITER_POSTING } },
          { $group: { _id: null, total: { $sum: "$amount" } } }
        ],
        corporateLaunchpadRevenue: [
          { $match: { paymentStatus: PAYMENT_STATUSES.SUCCESS, moduleType: PAYMENT_MODULES.CORPORATE_LAUNCHPAD } },
          { $group: { _id: null, total: { $sum: "$amount" } } }
        ],
        internshipProgramRevenue: [
          { $match: { paymentStatus: PAYMENT_STATUSES.SUCCESS, moduleType: PAYMENT_MODULES.INTERNSHIP_PROGRAM } },
          { $group: { _id: null, total: { $sum: "$amount" } } }
        ],
        careerGuidanceRevenue: [
          { $match: { paymentStatus: PAYMENT_STATUSES.SUCCESS, moduleType: PAYMENT_MODULES.CAREER_GUIDANCE } },
          { $group: { _id: null, total: { $sum: "$amount" } } }
        ],
        thisMonthRevenue: [
          { 
            $match: { 
              paymentStatus: PAYMENT_STATUSES.SUCCESS, 
              paymentDate: { $gte: startOfMonth } 
            } 
          },
          { $group: { _id: null, total: { $sum: "$amount" } } }
        ],
        asOfTodayRevenue: [
          { 
            $match: { 
              paymentStatus: PAYMENT_STATUSES.SUCCESS, 
              paymentDate: { $gte: startOfToday } 
            } 
          },
          { $group: { _id: null, total: { $sum: "$amount" } } }
        ]
      }
    }
  ]);

  const result = stats[0] || {};

  return {
    totalPayments: result.totalPayments?.[0]?.count || 0,
    totalRevenue: result.totalRevenue?.[0]?.total || 0,
    recruiterPostingRevenue: result.recruiterPostingRevenue?.[0]?.total || 0,
    corporateLaunchpadRevenue: result.corporateLaunchpadRevenue?.[0]?.total || 0,
    internshipProgramRevenue: result.internshipProgramRevenue?.[0]?.total || 0,
    careerGuidanceRevenue: result.careerGuidanceRevenue?.[0]?.total || 0,
    thisMonthRevenue: result.thisMonthRevenue?.[0]?.total || 0,
    asOfTodayRevenue: result.asOfTodayRevenue?.[0]?.total || 0
  };
};

/**
 * Helper to escape special regex characters to prevent regex injection and ReDoS vulnerabilities
 */
const escapeRegex = (string) => {
  return string.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, String.raw`\$&`);
};

/**
 * Build payment filter query based on parameters
 */
const buildPaymentQuery = ({ search, status, moduleType, startDate, endDate }) => {
  const query = {};

  if (search) {
    const escapedSearch = escapeRegex(search);
    query.$or = [
      { payerName: { $regex: escapedSearch, $options: "i" } },
      { payerEmail: { $regex: escapedSearch, $options: "i" } },
      { payerMobile: { $regex: escapedSearch, $options: "i" } },
      { uniqueId: { $regex: escapedSearch, $options: "i" } },
      { transactionId: { $regex: escapedSearch, $options: "i" } },
    ];
  }

  if (status) {
    query.paymentStatus = status.toUpperCase();
  }

  if (moduleType) {
    query.moduleType = moduleType;
  }

  if (startDate || endDate) {
    query.paymentDate = {};
    if (startDate) {
      query.paymentDate.$gte = new Date(startDate);
    }
    if (endDate) {
      const end = new Date(endDate);
      end.setHours(23, 59, 59, 999);
      query.paymentDate.$lte = end;
    }
  }

  return query;
};

/**
 * Query paginated list of payments based on filters and search queries
 */
export const findPayments = async ({
  search,
  status,
  moduleType,
  startDate,
  endDate,
  page = 1,
  limit = 10,
}) => {
  const skip = (page - 1) * limit;
  const query = buildPaymentQuery({ search, status, moduleType, startDate, endDate });

  const [payments, totalRecords] = await Promise.all([
    Payment.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Payment.countDocuments(query),
  ]);

  return {
    payments,
    totalRecords,
  };
};

/**
 * Return a Mongoose cursor for streaming payment records (prevents memory OOM issues)
 */
export const findPaymentsCursor = ({
  search,
  status,
  moduleType,
  startDate,
  endDate,
}) => {
  const query = buildPaymentQuery({ search, status, moduleType, startDate, endDate });
  return Payment.find(query).sort({ createdAt: -1 }).cursor();
};

/**
 * Fetch detailed view of a single payment by its ID
 */
export const findPaymentById = async (id) => {
  return await Payment.findById(id).lean();
};

/**
 * Get monthly revenue trends for dashboard visualization
 */
export const getPaymentTrends = async (months = 6) => {
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - months);

  const trends = await Payment.aggregate([
    {
      $match: {
        paymentStatus: PAYMENT_STATUSES.SUCCESS,
        createdAt: { $gte: startDate },
      },
    },
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
        },
        revenue: { $sum: "$amount" },
        transactions: { $sum: 1 },
      },
    },
    {
      $sort: { "_id.year": 1, "_id.month": 1 },
    },
  ]);

  return trends.map((t) => ({
    month: `${t._id.year}-${String(t._id.month).padStart(2, "0")}`,
    revenue: t.revenue,
    transactions: t.transactions,
  }));
};

/**
 * Get payment summary breakdown
 */
export const getPaymentSummary = async () => {
  return await getPaymentStats();
};
