import Payment, { PAYMENT_STATUSES } from "../models/payment.model.js";

const createPayment = async (paymentData) => {
  return await Payment.create(paymentData);
};

const updatePaymentStatus = async (razorpayOrderId, updateData) => {
  return await Payment.findOneAndUpdate(
    { razorpayOrderId: { $eq: String(razorpayOrderId) } },
    updateData,
    { new: true }
  );
};

const findPaymentByOrderId = async (razorpayOrderId) => {
  return await Payment.findOne({ razorpayOrderId: { $eq: String(razorpayOrderId) } });
};

const findSuccessfulPayment = async ({ userId, moduleType, referenceId }) => {
  return await Payment.findOne({
    userId: { $eq: userId },
    moduleType: { $eq: moduleType },
    referenceId: { $eq: referenceId },
    paymentStatus: PAYMENT_STATUSES.SUCCESS,
  });
};

const getDashboardStatistics = async () => {
  const totalPayments = await Payment.countDocuments();

  const successfulPayments = await Payment.countDocuments({
    paymentStatus: PAYMENT_STATUSES.SUCCESS,
  });

  const pendingPayments = await Payment.countDocuments({
    paymentStatus: PAYMENT_STATUSES.PENDING,
  });

  const failedPayments = await Payment.countDocuments({
    paymentStatus: PAYMENT_STATUSES.FAILED,
  });

  const totalRevenueResult = await Payment.aggregate([
    {
      $match: {
        paymentStatus: PAYMENT_STATUSES.SUCCESS,
      },
    },
    {
      $group: {
        _id: null,
        total: { $sum: "$amount" },
      },
    },
  ]);

  const totalRevenue = totalRevenueResult.length > 0 ? totalRevenueResult[0].total : 0;

  return {
    totalPayments,
    successfulPayments,
    pendingPayments,
    failedPayments,
    totalRevenue,
  };
};

export default {
  createPayment,
  updatePaymentStatus,
  findPaymentByOrderId,
  findSuccessfulPayment,
  getDashboardStatistics,
};