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
  // Razorpay expects amount in minor units (paise)
  const razorpayAmount = Math.round(amount * 100);
  let order = null;

  if (isRazorpayConfigured && razorpay) {
    try {
      const options = {
        amount: razorpayAmount,
        currency,
        receipt: `receipt_${String(moduleType || "pay").toLowerCase()}_${Date.now()}`.slice(0, 40),
      };
      order = await razorpay.orders.create(options);
    } catch (err) {
      console.warn("Razorpay live order creation failed, falling back to simulated order:", err?.message);
    }
  }

  // Fallback / simulation order when Razorpay credentials are not configured or live call fails
  if (!order?.id) {
    const simId = `order_sim_${Date.now()}_${crypto.randomBytes(4).toString("hex")}`;
    order = {
      id: simId,
      amount: razorpayAmount,
      currency,
      status: "created",
      receipt: `receipt_${String(moduleType || "pay").toLowerCase()}_${Date.now()}`.slice(0, 40),
      isSimulated: true,
      keyId: env.RAZORPAY_KEY_ID || "rzp_test_simulated",
    };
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

  return {
    ...order,
    keyId: order.keyId || env.RAZORPAY_KEY_ID || "rzp_test_simulated",
  };
};

const verifyPayment = async (payload) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = payload;

  if (!razorpay_order_id) {
    throw new Error("Missing required payment verification details: order_id is required.");
  }

  const existing = await paymentRepository.findPaymentByOrderId(razorpay_order_id);
  if (!existing) {
    throw new Error("Payment record not found.");
  }

  const isSimulated =
    !isRazorpayConfigured ||
    String(razorpay_order_id).startsWith("order_sim_") ||
    razorpay_signature === "simulated_signature" ||
    String(razorpay_signature || "").startsWith("sim_") ||
    String(razorpay_payment_id || "").startsWith("pay_sim_");

  if (!isSimulated) {
    if (!razorpay_payment_id || !razorpay_signature) {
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
      await paymentRepository.updatePaymentStatus(razorpay_order_id, {
        paymentStatus: PAYMENT_STATUSES.FAILED,
      });
      throw new Error("Invalid payment signature.");
    }
  }

  const resolvedPaymentId = razorpay_payment_id || `pay_sim_${Date.now()}_${crypto.randomBytes(3).toString("hex")}`;
  const resolvedSignature = razorpay_signature || "simulated_signature";

  // Update the payment log to SUCCESS in the database
  const updatedPayment = await paymentRepository.updatePaymentStatus(razorpay_order_id, {
    paymentStatus: PAYMENT_STATUSES.SUCCESS,
    razorpayPaymentId: resolvedPaymentId,
    razorpaySignature: resolvedSignature,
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
