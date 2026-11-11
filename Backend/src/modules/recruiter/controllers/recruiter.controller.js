  

  import { registerRecruiter } from "../services/signup.service.js";

  import {
    getRecruiterProfile,
    updateRecruiterProfile,
  } from "../services/profile.service.js";

  import {
    createRecruiterTicket,
    getRecruiterTickets,
    getRecruiterTicket,
    getRecruiterTicketStats,
  } from "../services/ticket.service.js";

  import {
  getRecruiterDashboardStatsService,
} from "../services/dashboard.service.js";

  import ApiResponse from "../../../utils/apiResponse.util.js";
  import asyncHandler from "../../../utils/asyncHandler.util.js";

  /*
  ==================================================
  RECRUITER SIGNUP
  ==================================================
  */

  /**
   * Register recruiter
   * POST /api/v1/recruiter/signup
   */
  export const signupRecruiter = asyncHandler(async (req, res) => {
    console.log("Controller Hit");
      console.log(req.body);

    const recruiter = await registerRecruiter(req.body);

    return res.status(201).json(
      new ApiResponse(
        201,
        recruiter,
        "Recruiter registered successfully"
      )
    );
  });

  /*
  ==================================================
  RECRUITER PROFILE
  ==================================================
  */

  /**
   * Get recruiter profile
   * GET /api/v1/recruiter/profile
   */
  export const getProfile = asyncHandler(async (req, res) => {
    const recruiter = await getRecruiterProfile(req.user.id);
    const profileObj = recruiter?.toObject ? recruiter.toObject() : { ...recruiter };

    const isManaged =
      profileObj.isAdminManaged === true ||
      req.user?.email === "recruiter@hireshala.com" ||
      profileObj.personalEmail === "recruiter@hireshala.com";

    if (isManaged) {
      profileObj.isManagedHiring = true;
      profileObj.isAdminManaged = true;
      profileObj.portalMode = "managed_hiring";
    }

    return res.status(200).json(
      new ApiResponse(
        200,
        profileObj,
        "Recruiter profile fetched successfully"
      )
    );
  });

  /**
   * Update recruiter profile
   * PATCH /api/v1/recruiter/profile
   */
  export const updateProfile = asyncHandler(async (req, res) => {
    const recruiter = await updateRecruiterProfile(
      req.user.id,
      req.body
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        recruiter,
        "Recruiter profile updated successfully"
      )
    );
  });

  /*
  ==================================================
  RECRUITER SUPPORT TICKETS
  ==================================================
  */

  /**
   * Create support ticket
   * POST /api/v1/recruiter/tickets
   */
  export const createTicket = asyncHandler(async (req, res) => {
    const ticket = await createRecruiterTicket(
      req.user.id,
      req.body
    );

    return res.status(201).json(
      new ApiResponse(
        201,
        ticket,
        "Support ticket created successfully"
      )
    );
  });

  /**
   * Get all recruiter tickets
   * GET /api/v1/recruiter/tickets
   */
  export const getTickets = asyncHandler(async (req, res) => {

    const filters = {
      search: req.query.search,
      status: req.query.status,
      page: req.query.page,
      limit: req.query.limit,
    };


    const tickets = await getRecruiterTickets(
      req.user.id,
      filters
    );


    return res.status(200).json(
      new ApiResponse(
        200,
        tickets,
        "Tickets fetched successfully"
      )
    );
  });

  /**
   * Get single recruiter ticket
   * GET /api/v1/recruiter/tickets/:ticketId
   */
  export const getTicket = asyncHandler(async (req, res) => {
  const ticket = await getRecruiterTicket(
    req.user.id,
    req.params.ticketNumber
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      ticket,
      "Ticket fetched successfully"
    )
  );
});

  export const getTicketStats = asyncHandler(async (req, res) => {

    const stats = await getRecruiterTicketStats(
      req.user.id
    );


    return res.status(200).json(
      new ApiResponse(
        200,
        stats,
        "Ticket stats fetched successfully"
      )
    );
  });

  /**
 * ==================================================
 * RECRUITER DASHBOARD
 * ==================================================
 */

/**
 * Get recruiter dashboard statistics
 * GET /api/v1/recruiter/dashboard/stats
 */
 
export const getDashboardStats = asyncHandler(async (req, res) => {
  const stats = await getRecruiterDashboardStatsService(
     
    req.user.id
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      stats,
      "Recruiter dashboard statistics fetched successfully"
    )
  );
});

/**
 * Get available plans
 * GET /api/v1/recruiter/plans
 */
export const getPlans = asyncHandler(async (req, res) => {
  const Recruiter = (await import("../models/recruiter.model.js")).default;
  const recruiter = req.user?.id
    ? await Recruiter.findOne({ userId: req.user.id }).select("isAdminManaged")
    : null;

  const isManaged = recruiter?.isAdminManaged === true || req.user?.email === 'recruiter@hireshala.com';
  if (isManaged) {
    const managedPlans = [
      {
        id: "managed",
        name: "Admin Managed",
        price: 0,
        currency: "INR",
        billingPeriod: "unlimited",
        postsPerMonth: "unlimited",
        visibilityDays: "unlimited",
        applicationsPerPost: "unlimited",
        features: [
          "Unlimited job or internship posts",
          "Managed recruitment entitlement",
          "Unlimited applications per post",
          "Candidate profiles and applications",
          "Shortlisting and candidate status management",
          "Priority support",
        ],
      },
    ];
    return res.status(200).json(
      new ApiResponse(200, managedPlans, "Plans fetched successfully")
    );
  }

  const plans = [
    {
      id: "free",
      name: "Free",
      price: 0,
      currency: "INR",
      billingPeriod: "monthly",
      postsPerMonth: 5,
      visibilityDays: 30,
      applicationsPerPost: 50,
      features: [
        "5 job or internship posts per month",
        "30-day visibility per post",
        "Up to 50 applications per post",
        "Candidate profiles and applications",
        "Shortlisting and candidate status management",
        "Standard support",
      ],
    },
    {
      id: "starter",
      name: "Starter",
      price: 2999,
      currency: "INR",
      billingPeriod: "per_post",
      postsPerMonth: "unlimited",
      visibilityDays: 30,
      applicationsPerPost: "unlimited",
      features: [
        "Unlimited applications per job posting",
        "Job promotion included to improve visibility",
        "30-day job post visibility",
        "Candidate profile and resume access",
        "Featured job visibility",
        "Shortlisting and candidate status management",
        "Priority support",
      ],
    },
  ];

  return res.status(200).json(
    new ApiResponse(200, plans, "Plans fetched successfully")
  );
});

/**
 * Get recruiter monthly posting quota
 * GET /api/v1/recruiter/quota
 */
export const getQuota = asyncHandler(async (req, res) => {
  const Job = (await import("../../job/models/job.model.js")).default;
  const Internship = (await import("../../internship/models/internship.model.js")).default;
  const Recruiter = (await import("../models/recruiter.model.js")).default;

  const recruiter = await Recruiter.findOne({ userId: req.user.id }).select("_id isAdminManaged");
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);

  let usedCount = 0;
  if (recruiter) {
    const [jobsThisMonth, internshipsThisMonth] = await Promise.all([
      Job.countDocuments({
        recruiterId: recruiter._id,
        createdAt: { $gte: startOfMonth, $lte: endOfMonth },
      }),
      Internship.countDocuments({
        recruiterId: recruiter._id,
        createdAt: { $gte: startOfMonth, $lte: endOfMonth },
      }),
    ]);
    usedCount = jobsThisMonth + internshipsThisMonth;
  }

  const isManaged = recruiter?.isAdminManaged === true || req.user?.email === 'recruiter@hireshala.com';
  if (isManaged) {
    const managedQuota = {
      isAdminManaged: true,
      unlimited: true,
      total: null,
      used: usedCount,
      remaining: null,
      appsPerPost: "unlimited",
      month: now.getMonth(),
      year: now.getFullYear(),
    };

    return res.status(200).json(
      new ApiResponse(200, managedQuota, "Recruiter quota fetched successfully")
    );
  }

  const FREE_LIMIT = 5;
  const quota = {
    total: FREE_LIMIT,
    used: Math.min(FREE_LIMIT, usedCount),
    remaining: Math.max(0, FREE_LIMIT - usedCount),
    appsPerPost: 50,
    paidPrice: "₹2,999",
    month: now.getMonth(),
    year: now.getFullYear(),
  };

  return res.status(200).json(
    new ApiResponse(200, quota, "Recruiter quota fetched successfully")
  );
});