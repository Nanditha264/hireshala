import Razorpay from "razorpay";
import crypto from "node:crypto";

import env from "../../../config/env.config.js";
import paymentRepository from "../repositories/payment.repository.js";
import { PAYMENT_STATUSES } from "../models/payment.model.js";

const isRazorpayConfigured = Boolean(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET);

const razorpay = isRazorpayConfigured
  ? new Razorpay({
      key_id: env.RAZORPAY_KEY_ID,
      key_secret: env.RAZORPAY_KEY_SECRET,
    })
  : null;

const createPaymentOrder = async ({
  userId = null,
  amount,
  currency = "INR",
  moduleType,
  referenceId,
}) => {
  if (!isRazorpayConfigured) {
    throw new Error("Razorpay payment gateway is not configured on this server.");
  }

  // Razorpay expects amount in minor units (paise)
  const razorpayAmount = Math.round(amount * 100);

  const options = {
    amount: razorpayAmount,
    currency,
    // Razorpay allows at most 40 characters in a receipt
    receipt: `receipt_${moduleType.toLowerCase()}_${Date.now()}`.slice(0, 40),
  };

  const order = await razorpay.orders.create(options);

  if (!order) {
    throw new Error("Failed to create Razorpay payment order.");
  }

  // Save the pending payment log in the database
  await paymentRepository.createPayment({
    userId,
    moduleType,
    referenceId,
    amount,
    currency,
    paymentStatus: PAYMENT_STATUSES.PENDING,
    razorpayOrderId: order.id,
  });

  return order;
};

const verifyPayment = async (payload) => {
  if (!isRazorpayConfigured) {
    throw new Error("Razorpay payment gateway is not configured on this server.");
  }

  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = payload;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    throw new Error("Missing required payment verification details.");
  }

  const body = `${razorpay_order_id}|${razorpay_payment_id}`;

  const expectedSignature = crypto
    .createHmac("sha256", env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  const expectedBuffer = Buffer.from(expectedSignature, "utf-8");
  const actualBuffer = Buffer.from(razorpay_signature, "utf-8");

  if (
    expectedBuffer.length !== actualBuffer.length ||
    !crypto.timingSafeEqual(expectedBuffer, actualBuffer)
  ) {
    // Optionally update status to FAILED in the database
    await paymentRepository.updatePaymentStatus(razorpay_order_id, {
      paymentStatus: PAYMENT_STATUSES.FAILED,
    });
    throw new Error("Invalid payment signature.");
  }

  // Update the payment log to SUCCESS
  const updatedPayment = await paymentRepository.updatePaymentStatus(razorpay_order_id, {
    paymentStatus: PAYMENT_STATUSES.SUCCESS,
    razorpayPaymentId: razorpay_payment_id,
    razorpaySignature: razorpay_signature,
    paymentDate: new Date(),
  });

  if (!updatedPayment) {
    throw new Error("Payment record not found.");
  }

  return updatedPayment;
};

const getDashboardStatistics = async () => {
  return await paymentRepository.getDashboardStatistics();
};

export default {
  createPaymentOrder,
  verifyPayment,
  getDashboardStatistics,
};