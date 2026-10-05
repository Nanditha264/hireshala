import careerGuidanceRepository from "../repositories/career-guidance.repository.js";
import { BOOKING_STATUSES, PAYMENT_STATUSES } from "../models/career-guidance.model.js";
import paymentService from "../../payment/services/payment.service.js";

const createConsultationDetails = async (payload) => {
  return await careerGuidanceRepository.createConsultationDetails(payload);
};

const getConsultationDetailsById = async (id) => {
  return await careerGuidanceRepository.getConsultationDetailsById(id);
};

const getCareerGuidancePlans = async () => {
  return await careerGuidanceRepository.getCareerGuidancePlans();
};

const createPaymentOrder = async (consultationId, planId, userId = null) => {
  const consultation = await careerGuidanceRepository.getConsultationDetailsById(consultationId);
  if (!consultation) {
    throw new Error("Consultation details not found.");
  }

  const plans = await careerGuidanceRepository.getCareerGuidancePlans();

  const selectedPlan = plans.find(
    (plan) => plan._id.toString() === planId
  );

  if (!selectedPlan) {
    throw new Error("Selected plan not found.");
  }

  return await paymentService.createPaymentOrder({
    userId,
    amount: selectedPlan.price,
    currency: "INR",
    moduleType: "CareerGuidance",
    referenceId: consultationId,
  });
};

const verifyPayment = async (payload) => {
  // Delegate validation and payment table recording to Centralized Payment Module
  const payment = await paymentService.verifyPayment(payload);

  // Update CareerGuidance status on success
  return await careerGuidanceRepository.updatePaymentStatus(
    payment.referenceId,
    {
      paymentStatus: PAYMENT_STATUSES.SUCCESS,
      razorpayOrderId: payment.razorpayOrderId,
      razorpayPaymentId: payment.razorpayPaymentId,
      paymentDate: payment.paymentDate,
    }
  );
};

const getBookingStatus = async (consultationId) => {
  const booking =
    await careerGuidanceRepository.getBookingStatus(
      consultationId
    );

  if (!booking) {
    throw new Error("Booking not found.");
  }

  return booking;
};

const TIMELINE_STEPS = [
  {
    step: 1,
    title: "Submit Request",
    description: "Your application and preferences have been submitted successfully.",
  },
  {
    step: 2,
    title: "Expert Review",
    description: "Our industry experts are reviewing your profile.",
  },
  {
    step: 3,
    title: "Callback & Matching",
    description: "A counselor will contact you for your 1-on-1 session.",
  },
];

const TIMELINE_STATUS_MAP = {
  [BOOKING_STATUSES.PENDING]: ["COMPLETED", "IN_PROGRESS", "PENDING"],
  [BOOKING_STATUSES.ON_HOLD]: ["COMPLETED", "ON_HOLD", "PENDING"],
  [BOOKING_STATUSES.COMPLETED]: ["COMPLETED", "COMPLETED", "COMPLETED"],
};

const getBookingTimeline = async (consultationId) => {
  const booking =
    await careerGuidanceRepository.getBookingTimeline(
      consultationId
    );

  if (!booking) {
    throw new Error("Booking not found.");
  }

  const { bookingStatus } = booking;
  const stepStatuses = TIMELINE_STATUS_MAP[bookingStatus] || ["PENDING", "PENDING", "PENDING"];

  const timeline = TIMELINE_STEPS.map((stepConfig, index) => {
    const timelineStep = {
      ...stepConfig,
      status: stepStatuses[index],
    };

    if (stepConfig.step === 1) {
      timelineStep.completedOn = booking.createdAt;
    }

    return timelineStep;
  });

  return {
    orderId: booking.razorpayOrderId,
    bookedOn: booking.createdAt,
    paymentStatus: booking.paymentStatus,
    bookingStatus,
    timeline,
  };
};


const updateBookingStatus = async (
  consultationId,
  bookingStatus
) => {
  const booking =
    await careerGuidanceRepository.updateBookingStatus(
      consultationId,
      bookingStatus
    );

  if (!booking) {
    throw new Error("Booking not found.");
  }

  return booking;
};

const getDashboardStatistics = async () => {
  return await careerGuidanceRepository.getDashboardStatistics();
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