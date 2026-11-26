import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

import corporateLaunchpadPaymentService from "../src/modules/premium/services/corporateLaunchpadPayment.service.js";
import paymentRepository from "../src/modules/payment/repositories/payment.repository.js";
import paymentService from "../src/modules/payment/services/payment.service.js";
import {
  PAYMENT_MODULES,
  PAYMENT_STATUSES,
} from "../src/modules/payment/models/payment.model.js";
import Candidate from "../src/modules/candidate/models/candidate.model.js";
import CorporateLaunchpadApplication from "../src/modules/premium/models/corporateLaunchpadApplication.model.js";
import LaunchpadEnrollment from "../src/modules/admin/enrollment-management/models/launchpad-enrollment.model.js";
import LaunchpadEnrollmentCounter from "../src/modules/admin/enrollment-management/models/launchpadEnrollmentCounter.model.js";
import enrollmentRepository from "../src/modules/admin/enrollment-management/repositories/enrollment-management.repository.js";
import {
  createLaunchpadEnrollment,
  updateLaunchpadApplicationReviewStatus,
  getLaunchpadEnrollmentStats,
  getLaunchpadEnrollments,
  getLaunchpadEnrollmentProfile,
} from "../src/modules/admin/enrollment-management/services/enrollment-management.service.js";
import enrollmentController from "../src/modules/admin/enrollment-management/controllers/enrollment-management.controller.js";

const createMockRes = () => {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
};

test("corporateLaunchpadPaymentService.verifyPayment auto-creates application and enrollment on new payment", async () => {
  const origFindOrder = paymentRepository.findPaymentByOrderId;
  const origVerify = paymentService.verifyPayment;
  const origCandFindOne = Candidate.findOne;
  const origAppFindOne = CorporateLaunchpadApplication.findOne;
  const origAppInsertOne = CorporateLaunchpadApplication.collection.insertOne;
  const origAppFindById = CorporateLaunchpadApplication.findById;
  const origEnrollFindOne = LaunchpadEnrollment.findOne;
  const origEnrollCreate = LaunchpadEnrollment.create;
  const origCounterUpdate = LaunchpadEnrollmentCounter.findOneAndUpdate;

  try {
    const userId = new mongoose.Types.ObjectId();
    const candidateId = new mongoose.Types.ObjectId();
    const appId = new mongoose.Types.ObjectId();

    paymentRepository.findPaymentByOrderId = async () => ({
      userId,
      moduleType: PAYMENT_MODULES.CORPORATE_LAUNCHPAD,
      paymentStatus: PAYMENT_STATUSES.PENDING,
      razorpayOrderId: "order_123",
      amount: 121000,
      currency: "INR",
    });

    paymentService.verifyPayment = async () => ({
      paymentStatus: PAYMENT_STATUSES.SUCCESS,
      razorpayOrderId: "order_123",
      razorpayPaymentId: "pay_123",
      amount: 121000,
      currency: "INR",
    });

    Candidate.findOne = async () => ({ _id: candidateId, userId });

    CorporateLaunchpadApplication.findOne = async () => null;
    CorporateLaunchpadApplication.collection.insertOne = async () => ({
      insertedId: appId,
    });
    CorporateLaunchpadApplication.findById = async () => ({
      _id: appId,
      candidateId,
      applicationStatus: "SUBMITTED",
    });

    LaunchpadEnrollment.findOne = async () => null;
    LaunchpadEnrollmentCounter.findOneAndUpdate = async () => ({ sequence: 7 });

    let createdPayload = null;
    LaunchpadEnrollment.create = async (data) => {
      createdPayload = data;
      return data;
    };

    const result = await corporateLaunchpadPaymentService.verifyPayment(userId, {
      razorpay_order_id: "order_123",
      razorpay_payment_id: "pay_123",
      razorpay_signature: "sig_123",
    });

    assert.strictEqual(result.paymentStatus, PAYMENT_STATUSES.SUCCESS);
    assert.strictEqual(result.razorpayPaymentId, "pay_123");
    assert.ok(createdPayload);
    assert.strictEqual(createdPayload.status, "PENDING");
    assert.strictEqual(String(createdPayload.candidateId), String(candidateId));
    assert.strictEqual(String(createdPayload.applicationId), String(appId));
    assert.match(createdPayload.enrollmentId, /^LPE-\d{4}-0007$/);
  } finally {
    paymentRepository.findPaymentByOrderId = origFindOrder;
    paymentService.verifyPayment = origVerify;
    Candidate.findOne = origCandFindOne;
    CorporateLaunchpadApplication.findOne = origAppFindOne;
    CorporateLaunchpadApplication.collection.insertOne = origAppInsertOne;
    CorporateLaunchpadApplication.findById = origAppFindById;
    LaunchpadEnrollment.findOne = origEnrollFindOne;
    LaunchpadEnrollment.create = origEnrollCreate;
    LaunchpadEnrollmentCounter.findOneAndUpdate = origCounterUpdate;
  }
});

test("corporateLaunchpadPaymentService.verifyPayment handles idempotent retry, draft application, existing enrollment, and non-fatal auto-enroll error", async () => {
  const origFindOrder = paymentRepository.findPaymentByOrderId;
  const origVerify = paymentService.verifyPayment;
  const origCandFindOne = Candidate.findOne;
  const origAppFindOne = CorporateLaunchpadApplication.findOne;
  const origEnrollFindOne = LaunchpadEnrollment.findOne;

  try {
    const userId = new mongoose.Types.ObjectId();
    const candidateId = new mongoose.Types.ObjectId();
    const appId = new mongoose.Types.ObjectId();

    // 1. Idempotent retry when already paid with same paymentId & draft app upgraded
    let appSaved = false;
    paymentRepository.findPaymentByOrderId = async () => ({
      userId,
      moduleType: PAYMENT_MODULES.CORPORATE_LAUNCHPAD,
      paymentStatus: PAYMENT_STATUSES.SUCCESS,
      razorpayOrderId: "order_paid",
      razorpayPaymentId: "pay_same",
      amount: 121000,
      currency: "INR",
    });
    Candidate.findOne = async () => ({ _id: candidateId, userId });
    CorporateLaunchpadApplication.findOne = async () => ({
      _id: appId,
      applicationStatus: "DRAFT",
      async save() {
        appSaved = true;
      },
    });
    LaunchpadEnrollment.findOne = async () => ({
      enrollmentId: "LPE-2026-0001",
    });

    const retryRes = await corporateLaunchpadPaymentService.verifyPayment(userId, {
      razorpay_order_id: "order_paid",
      razorpay_payment_id: "pay_same",
    });
    assert.strictEqual(retryRes.paymentStatus, PAYMENT_STATUSES.SUCCESS);
    assert.strictEqual(appSaved, true);

    // 2. Non-fatal error inside autoCreateEnrollmentOnPayment on new payment
    paymentRepository.findPaymentByOrderId = async () => ({
      userId,
      moduleType: PAYMENT_MODULES.CORPORATE_LAUNCHPAD,
      paymentStatus: PAYMENT_STATUSES.PENDING,
      razorpayOrderId: "order_new",
    });
    paymentService.verifyPayment = async () => ({
      paymentStatus: PAYMENT_STATUSES.SUCCESS,
      razorpayOrderId: "order_new",
      razorpayPaymentId: "pay_new",
      amount: 121000,
      currency: "INR",
    });
    CorporateLaunchpadApplication.findOne = async () => {
      throw new Error("DB error during auto-enroll");
    };

    const nonFatalRes = await corporateLaunchpadPaymentService.verifyPayment(userId, {
      razorpay_order_id: "order_new",
      razorpay_payment_id: "pay_new",
    });
    assert.strictEqual(nonFatalRes.paymentStatus, PAYMENT_STATUSES.SUCCESS);
  } finally {
    paymentRepository.findPaymentByOrderId = origFindOrder;
    paymentService.verifyPayment = origVerify;
    Candidate.findOne = origCandFindOne;
    CorporateLaunchpadApplication.findOne = origAppFindOne;
    LaunchpadEnrollment.findOne = origEnrollFindOne;
  }
});

test("enrollmentRepository.activateLaunchpadEnrollment updates status to ONGOING and sets startDate", async () => {
  const origFindByIdAndUpdate = LaunchpadEnrollment.findByIdAndUpdate;
  try {
    let capturedArgs = null;
    LaunchpadEnrollment.findByIdAndUpdate = async (id, update, opts) => {
      capturedArgs = { id, update, opts };
      return { _id: id, status: "ONGOING", startDate: update.$set.startDate };
    };

    const id = new mongoose.Types.ObjectId();
    const updated = await enrollmentRepository.activateLaunchpadEnrollment(id);
    assert.strictEqual(updated.status, "ONGOING");
    assert.ok(capturedArgs.update.$set.startDate instanceof Date);
    assert.strictEqual(capturedArgs.opts.new, true);
  } finally {
    LaunchpadEnrollment.findByIdAndUpdate = origFindByIdAndUpdate;
  }
});

test("enrollment-management service & controller handle Launchpad enrollment lifecycle", async () => {
  const origFindAppById = enrollmentRepository.findApplicationById;
  const origUpdateReview = enrollmentRepository.updateApplicationReviewStatus;
  const origFindEnrollByApp = enrollmentRepository.findEnrollmentByApplicationId;
  const origActivateEnroll = enrollmentRepository.activateLaunchpadEnrollment;
  const origCreateEnroll = enrollmentRepository.createLaunchpadEnrollment;
  const origGetStats = enrollmentRepository.getLaunchpadEnrollmentStats;
  const origGetEnrollments = enrollmentRepository.getLaunchpadEnrollments;
  const origFindById = enrollmentRepository.findLaunchpadEnrollmentById;
  const origCounterUpdate = LaunchpadEnrollmentCounter.findOneAndUpdate;

  try {
    const appId = new mongoose.Types.ObjectId();
    const candidateId = new mongoose.Types.ObjectId();
    const enrollMongoId = new mongoose.Types.ObjectId();

    // 1. updateLaunchpadApplicationReviewStatus -> ACCEPTED when enrollment already exists (activates it)
    enrollmentRepository.findApplicationById = async () => ({
      _id: appId,
      candidateId,
      applicationStatus: "SUBMITTED",
      reviewStatus: "ACCEPTED",
    });
    enrollmentRepository.updateApplicationReviewStatus = async (id, status) => ({
      _id: id,
      reviewStatus: status,
    });
    enrollmentRepository.findEnrollmentByApplicationId = async () => ({
      _id: enrollMongoId,
      enrollmentId: "LPE-2026-0001",
    });
    let activatedId = null;
    enrollmentRepository.activateLaunchpadEnrollment = async (id) => {
      activatedId = id;
      return { _id: id, status: "ONGOING" };
    };

    const reviewRes = await updateLaunchpadApplicationReviewStatus(String(appId), "ACCEPTED");
    assert.strictEqual(reviewRes.reviewStatus, "ACCEPTED");
    assert.strictEqual(String(activatedId), String(enrollMongoId));

    // 2. updateLaunchpadApplicationReviewStatus -> ACCEPTED when no enrollment exists (legacy create)
    enrollmentRepository.findEnrollmentByApplicationId = async () => null;
    LaunchpadEnrollmentCounter.findOneAndUpdate = async () => ({ sequence: 2 });
    enrollmentRepository.createLaunchpadEnrollment = async (data) => data;

    const legacyRes = await updateLaunchpadApplicationReviewStatus(String(appId), "ACCEPTED");
    assert.strictEqual(legacyRes.reviewStatus, "ACCEPTED");

    // 3. createLaunchpadEnrollment service
    const createdEnroll = await createLaunchpadEnrollment(String(appId));
    assert.match(createdEnroll.enrollmentId, /^LPE-\d{4}-0002$/);

    // 4. Stats, list, profile services
    enrollmentRepository.getLaunchpadEnrollmentStats = async () => ({ totalCandidates: 4 });
    enrollmentRepository.getLaunchpadEnrollments = async () => ({
      enrollments: [{ enrollmentId: "LPE-2026-0001" }],
      pagination: { page: 1, limit: 10, total: 1, totalPages: 1 },
    });
    enrollmentRepository.findLaunchpadEnrollmentById = async () => ({
      enrollmentId: "LPE-2026-0001",
    });

    const stats = await getLaunchpadEnrollmentStats();
    assert.strictEqual(stats.totalCandidates, 4);

    const list = await getLaunchpadEnrollments({ page: 1, limit: 10 });
    assert.strictEqual(list.enrollments.length, 1);

    const profile = await getLaunchpadEnrollmentProfile("LPE-2026-0001");
    assert.strictEqual(profile.enrollmentId, "LPE-2026-0001");

    // 5. Controller handlers
    const res1 = createMockRes();
    await enrollmentController.createLaunchpadEnrollment(
      { params: { applicationId: String(appId) } },
      res1,
      () => {}
    );
    assert.strictEqual(res1.statusCode, 201);

    const res2 = createMockRes();
    await enrollmentController.updateLaunchpadApplicationReviewStatus(
      { params: { applicationId: String(appId) }, body: { reviewStatus: "ACCEPTED" } },
      res2,
      () => {}
    );
    assert.strictEqual(res2.statusCode, 200);

    const res3 = createMockRes();
    await enrollmentController.getLaunchpadEnrollmentStats({}, res3, () => {});
    assert.strictEqual(res3.statusCode, 200);

    const res4 = createMockRes();
    await enrollmentController.getLaunchpadEnrollments({ query: {} }, res4, () => {});
    assert.strictEqual(res4.statusCode, 200);

    const res5 = createMockRes();
    await enrollmentController.getLaunchpadEnrollmentProfile(
      { params: { enrollmentId: "LPE-2026-0001" } },
      res5,
      () => {}
    );
    assert.strictEqual(res5.statusCode, 200);
  } finally {
    enrollmentRepository.findApplicationById = origFindAppById;
    enrollmentRepository.updateApplicationReviewStatus = origUpdateReview;
    enrollmentRepository.findEnrollmentByApplicationId = origFindEnrollByApp;
    enrollmentRepository.activateLaunchpadEnrollment = origActivateEnroll;
    enrollmentRepository.createLaunchpadEnrollment = origCreateEnroll;
    enrollmentRepository.getLaunchpadEnrollmentStats = origGetStats;
    enrollmentRepository.getLaunchpadEnrollments = origGetEnrollments;
    enrollmentRepository.findLaunchpadEnrollmentById = origFindById;
    LaunchpadEnrollmentCounter.findOneAndUpdate = origCounterUpdate;
  }
});
