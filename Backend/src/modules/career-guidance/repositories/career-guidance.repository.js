import Razorpay from "razorpay";

import env from "../../../config/env.config.js";

import CareerGuidance, { BOOKING_STATUSES, PAYMENT_STATUSES } from "../models/career-guidance.model.js";
import Plan from "../models/plan.model.js";

// const razorpay = new Razorpay({
//   key_id: env.RAZORPAY_KEY_ID,
//   key_secret: env.RAZORPAY_KEY_SECRET,
// });

const createConsultationDetails = async (payload) => {
  return await CareerGuidance.findOneAndUpdate(
    { candidateId: payload.candidateId },
    { $set: payload },
    { new: true, upsert: true, runValidators: true }
  );
};

const getConsultationDetailsById = async (id, candidateId) => {
  return await CareerGuidance.findOne({ _id: id, candidateId });
};

const getCareerGuidancePlans = async () => {
  return await Plan.find({ isActive: true });
};

// const createPaymentOrder = async (options) => {
//   return await razorpay.orders.create(options);
// };

const updatePaymentStatus = async (consultationId, updateData) => {
  return await CareerGuidance.findByIdAndUpdate(
    consultationId,
    updateData,
    { new: true }
  );
};

const getConsultationById = async (consultationId) => {
  return await CareerGuidance.findById(consultationId);
};

const getBookingStatus = async (consultationId, candidateId) => {
  return await CareerGuidance.findOne({ _id: consultationId, candidateId }).select(
    "fullName paymentStatus bookingStatus paymentDate razorpayOrderId razorpayPaymentId"
  );
};

const getBookingTimeline = async (consultationId, candidateId) => {
  return await CareerGuidance.findOne({ _id: consultationId, candidateId });
};

const getMyBooking = async (candidateId) => {
  return await CareerGuidance.findOne({ candidateId });
};

const updateBookingStatus = async (
  consultationId,
  bookingStatus
) => {
  return await CareerGuidance.findByIdAndUpdate(
    consultationId,
    { bookingStatus },
    { new: true }
  );
};


const getDashboardStatistics = async () => {
  const totalConsultations = await CareerGuidance.countDocuments();

  const successfulPayments = await CareerGuidance.countDocuments({
    paymentStatus: PAYMENT_STATUSES.SUCCESS,
  });

  const pendingPayments = await CareerGuidance.countDocuments({
    paymentStatus: PAYMENT_STATUSES.PENDING,
  });

  const pending = await CareerGuidance.countDocuments({
    bookingStatus: BOOKING_STATUSES.PENDING,
  });

  const onHold = await CareerGuidance.countDocuments({
    bookingStatus: BOOKING_STATUSES.ON_HOLD,
  });

  const completed = await CareerGuidance.countDocuments({
    bookingStatus: BOOKING_STATUSES.COMPLETED,
  });

  return {
    totalConsultations,
    successfulPayments,
    pendingPayments,
    pending,
    onHold,
    completed,
  };
};

export default {
  createConsultationDetails,
  getConsultationDetailsById,
  getCareerGuidancePlans,
  // createPaymentOrder,
  updatePaymentStatus,
  getConsultationById,
  getBookingStatus,
  getBookingTimeline,
  getMyBooking,
  updateBookingStatus,
  getDashboardStatistics,
};
