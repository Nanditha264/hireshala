import careerGuidanceService from "../services/career-guidance.service.js";
import env from "../../../config/env.config.js";

const sendError = (res, error, fallbackStatus) =>
  res.status(error.statusCode || fallbackStatus).json({
    success: false,
    message: error.message,
    ...(error.code ? { code: error.code } : {}),
  });

const createConsultationDetails = async (req, res) => {
  try {
    const result =
      await careerGuidanceService.createConsultationDetails(req.user.id, req.body);

    return res.status(201).json({
      success: true,
      message: "Consultation details submitted successfully.",
      data: result,
    });
  } catch (error) {
    return sendError(res, error, 500);
  }
};

const getConsultationDetailsById = async (req, res) => {
  try {
    const result = await careerGuidanceService.getConsultationDetailsById(
      req.params.id,
      req.user.id,
    );

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Consultation details not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Consultation details fetched successfully.",
      data: result,
    });
  } catch (error) {
    return sendError(res, error, 500);
  }
};

const getCareerGuidancePlans = async (req, res) => {
  try {
    const plans = await careerGuidanceService.getCareerGuidancePlans();

    return res.status(200).json({
      success: true,
      message: "Career guidance plans fetched successfully.",
      data: plans,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createPaymentOrder = async (req, res) => {
  try {
    const { consultationId, planId, expectedAmount } = req.body;
    const userId = req.user.id;

    if (!consultationId || !planId) {
      return res.status(400).json({
        success: false,
        message: "Both consultationId and planId are required.",
      });
    }

    const order =
      await careerGuidanceService.createPaymentOrder(
        consultationId,
        planId,
        userId,
        expectedAmount,
      );

    return res.status(200).json({
      success: true,
      message: "Payment order created successfully.",
      data: {
        ...order,
        keyId: env.RAZORPAY_KEY_ID,
      },
    });
  } catch (error) {
    return sendError(res, error, 500);
  }
};


const verifyPayment = async (req, res) => {
  try {
    const payment =
      await careerGuidanceService.verifyPayment(req.body, req.user.id);

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully.",
      data: payment,
    });
  } catch (error) {
    return sendError(res, error, 400);
  }
};

const getBookingStatus = async (req, res) => {
  try {
    const { consultationId } = req.params;

    const booking =
      await careerGuidanceService.getBookingStatus(
        consultationId,
        req.user.id,
      );

    return res.status(200).json({
      success: true,
      message: "Booking status fetched successfully.",
      data: booking,
    });
  } catch (error) {
    return sendError(res, error, 404);
  }
};


const getBookingTimeline = async (req, res) => {
  try {
    const { consultationId } = req.params;

    const timeline =
      await careerGuidanceService.getBookingTimeline(
        consultationId,
        req.user.id,
      );

    return res.status(200).json({
      success: true,
      message: "Booking timeline fetched successfully.",
      data: timeline,
    });
  } catch (error) {
    return sendError(res, error, 404);
  }
};

const getMyBooking = async (req, res) => {
  try {
    const booking = await careerGuidanceService.getMyBooking(req.user.id);
    return res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    return sendError(res, error, 500);
  }
};

const getCandidateDashboardData = async (req, res) => {
  try {
    const data = await careerGuidanceService.getCandidateDashboardData(req.user.id);
    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    return sendError(res, error, 500);
  }
};

const createTicket = async (req, res) => {
  try {
    const ticket = await careerGuidanceService.createTicket(req.user.id, req.body);
    return res.status(201).json({
      success: true,
      message: "Ticket created successfully.",
      data: ticket,
    });
  } catch (error) {
    return sendError(res, error, 400);
  }
};

const completeTicket = async (req, res) => {
  try {
    const { ticketId } = req.params;
    const ticket = await careerGuidanceService.completeTicket(req.user.id, ticketId);
    return res.status(200).json({
      success: true,
      message: "Ticket marked as completed.",
      data: ticket,
    });
  } catch (error) {
    return sendError(res, error, 400);
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { consultationId } = req.params;
    const { bookingStatus } = req.body;

    const booking =
      await careerGuidanceService.updateBookingStatus(
        consultationId,
        bookingStatus
      );

    return res.status(200).json({
      success: true,
      message: "Booking status updated successfully.",
      data: booking,
    });
  } catch (error) {
    return sendError(res, error, 400);
  }
};


const getDashboardStatistics = async (req, res) => {
  try {
    const statistics =
      await careerGuidanceService.getDashboardStatistics();

    return res.status(200).json({
      success: true,
      message: "Dashboard statistics fetched successfully.",
      data: statistics,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export default {
  createConsultationDetails,
  getConsultationDetailsById,
  getCareerGuidancePlans,
  createPaymentOrder,
  verifyPayment,
  getBookingStatus,
  getBookingTimeline,
  getMyBooking,
  getCandidateDashboardData,
  createTicket,
  completeTicket,
  updateBookingStatus,
  getDashboardStatistics,
};
