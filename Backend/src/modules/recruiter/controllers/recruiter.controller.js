  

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

    return res.status(200).json(
      new ApiResponse(
        200,
        recruiter,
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