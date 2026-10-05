import careerGuidanceService from "../services/career-guidance.service.js";

const createConsultationDetails = async (req, res) => {
  try {
    const result =
      await careerGuidanceService.createConsultationDetails(req.body);

    return res.status(201).json({
      success: true,
      message: "Consultation details submitted successfully.",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getConsultationDetailsById = async (req, res) => {
  try {
    const result = await careerGuidanceService.getConsultationDetailsById(
      req.params.id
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
    return res.status(500).json({
      success: false,
      message: error.message,
    });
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
    const { consultationId, planId } = req.body;
    const userId = req.user ? req.user.id : null;

    if (!consultationId || !planId) {
      return res.status(400).json({
        success: false,
        message: "Both consultationId and planId are required.",
      });
    }

    const order =
      await careerGuidanceService.createPaymentOrder(consultationId, planId, userId);

    return res.status(200).json({
      success: true,
      message: "Payment order created successfully.",
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const verifyPayment = async (req, res) => {
  try {
    const payment =
      await careerGuidanceService.verifyPayment(req.body);

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully.",
      data: payment,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getBookingStatus = async (req, res) => {
  try {
    const { consultationId } = req.params;

    const booking =
      await careerGuidanceService.getBookingStatus(
        consultationId
      );

    return res.status(200).json({
      success: true,
      message: "Booking status fetched successfully.",
      data: booking,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};


const getBookingTimeline = async (req, res) => {
  try {
    const { consultationId } = req.params;

    const timeline =
      await careerGuidanceService.getBookingTimeline(
        consultationId
      );

    return res.status(200).json({
      success: true,
      message: "Booking timeline fetched successfully.",
      data: timeline,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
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
    return res.status(400).json({
      success: false,
      message: error.message,
    });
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
  updateBookingStatus,
  getDashboardStatistics,
};