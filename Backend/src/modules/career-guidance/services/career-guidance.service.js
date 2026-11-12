import careerGuidanceRepository from "../repositories/career-guidance.repository.js";
import { BOOKING_STATUSES, PAYMENT_STATUSES } from "../models/career-guidance.model.js";
import paymentService from "../../payment/services/payment.service.js";
import paymentRepository from "../../payment/repositories/payment.repository.js";
import { findCandidateByUserId } from "../../candidate/repositories/candidate.repository.js";
import ApiError from "../../../utils/apiError.util.js";

const getCandidateProfile = async (userId) => {
  const candidate = await findCandidateByUserId(userId);
  if (!candidate) throw new ApiError(404, "Candidate profile not found.");
  return candidate;
};

const createConsultationDetails = async (userId, payload) => {
  const candidate = await getCandidateProfile(userId);
  return await careerGuidanceRepository.createConsultationDetails({
    ...payload,
    candidateId: candidate._id,
  });
};

const getConsultationDetailsById = async (id, userId) => {
  const candidate = await getCandidateProfile(userId);
  const consultation = await careerGuidanceRepository.getConsultationDetailsById(
    id,
    candidate._id,
  );
  if (!consultation) throw new ApiError(404, "Consultation details not found.");
  return consultation;
};

const getCareerGuidancePlans = async () => {
  return await careerGuidanceRepository.getCareerGuidancePlans();
};

const createPaymentOrder = async (consultationId, planId, userId) => {
  const candidate = await getCandidateProfile(userId);
  const consultation = await careerGuidanceRepository.getConsultationDetailsById(
    consultationId,
    candidate._id,
  );
  if (!consultation) {
    throw new ApiError(404, "Consultation details not found.");
  }

  const plans = await careerGuidanceRepository.getCareerGuidancePlans();

  const selectedPlan = plans.find(
    (plan) => plan._id.toString() === planId
  );

  if (!selectedPlan) {
    throw new ApiError(404, "Selected plan not found.");
  }

  return await paymentService.createPaymentOrder({
    userId,
    amount: selectedPlan.price,
    currency: "INR",
    moduleType: "CareerGuidance",
    referenceId: consultationId,
  });
};

const getBookingStatus = async (consultationId, userId) => {
  const candidate = await getCandidateProfile(userId);
  const booking =
    await careerGuidanceRepository.getBookingStatus(
      consultationId,
      candidate._id,
    );

  if (!booking) {
    throw new ApiError(404, "Booking not found.");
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

const getBookingTimeline = async (consultationId, userId) => {
  const candidate = await getCandidateProfile(userId);
  const booking =
    await careerGuidanceRepository.getBookingTimeline(
      consultationId,
      candidate._id,
    );

  if (!booking) {
    throw new ApiError(404, "Booking not found.");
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

const verifyPayment = async (payload, userId) => {
  const candidate = await getCandidateProfile(userId);
  const paymentRecord = await paymentRepository.findPaymentByOrderId(
    payload.razorpay_order_id,
  );

  if (
    !paymentRecord ||
    String(paymentRecord.userId) !== String(userId) ||
    paymentRecord.moduleType !== "CareerGuidance"
  ) {
    throw new ApiError(404, "Payment not found.");
  }

  const consultation = await careerGuidanceRepository.getConsultationDetailsById(
    paymentRecord.referenceId,
    candidate._id,
  );
  if (!consultation) throw new ApiError(404, "Consultation details not found.");

  const payment = await paymentService.verifyPayment(payload);
  return await careerGuidanceRepository.updatePaymentStatus(payment.referenceId, {
    paymentStatus: PAYMENT_STATUSES.SUCCESS,
    razorpayOrderId: payment.razorpayOrderId,
    razorpayPaymentId: payment.razorpayPaymentId,
    paymentDate: payment.paymentDate,
  });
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
