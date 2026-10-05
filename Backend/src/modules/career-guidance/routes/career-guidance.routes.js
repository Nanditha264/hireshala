import express from "express";
import careerGuidanceController from "../controllers/career-guidance.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Career Guidance
 *   description: Career Guidance APIs
 */


/**
 * @swagger
 * /api/v1/career-guidance/consultation-details:
 *   post:
 *     summary: Create consultation details
 *     tags: [Career Guidance]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullName:
 *                 type: string
 *               mobileNumber:
 *                 type: string
 *               emailAddress:
 *                 type: string
 *               goalsAndChallenges:
 *                 type: string
 *     responses:
 *       201:
 *         description: Consultation created successfully
 */
router.post(
  "/consultation-details",
  careerGuidanceController.createConsultationDetails
);


/**
 * @swagger
 * /api/v1/career-guidance/consultation-details/{id}:
 *   get:
 *     summary: Get consultation details by ID
 *     tags: [Career Guidance]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Consultation details fetched successfully
 */
router.get(
  "/consultation-details/:id",
  careerGuidanceController.getConsultationDetailsById
);


/**
 * @swagger
 * /api/v1/career-guidance/plans:
 *   get:
 *     summary: Get career guidance plans
 *     tags: [Career Guidance]
 *     responses:
 *       200:
 *         description: Plans fetched successfully
 */
router.get(
  "/plans",
  careerGuidanceController.getCareerGuidancePlans
);


/**
 * @swagger
 * /api/v1/career-guidance/payment/order:
 *   post:
 *     summary: Create Razorpay payment order
 *     tags: [Career Guidance]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               consultationId:
 *                 type: string
 *               planId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Payment order created successfully
 */
router.post(
  "/payment/order",
  careerGuidanceController.createPaymentOrder
);


/**
 * @swagger
 * /api/v1/career-guidance/payment/verify:
 *   post:
 *     summary: Verify Razorpay payment
 *     tags: [Career Guidance]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               consultationId:
 *                 type: string
 *               razorpay_order_id:
 *                 type: string
 *               razorpay_payment_id:
 *                 type: string
 *               razorpay_signature:
 *                 type: string
 *     responses:
 *       200:
 *         description: Payment verified successfully
 */
router.post(
  "/payment/verify",
  careerGuidanceController.verifyPayment
);


/**
 * @swagger
 * /api/v1/career-guidance/booking-status/{consultationId}:
 *   get:
 *     summary: Get booking status
 *     tags: [Career Guidance]
 *     parameters:
 *       - in: path
 *         name: consultationId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Booking status fetched successfully
 */
router.get(
  "/booking-status/:consultationId",
  careerGuidanceController.getBookingStatus
);


/**
 * @swagger
 * /api/v1/career-guidance/booking-timeline/{consultationId}:
 *   get:
 *     summary: Get booking timeline
 *     tags: [Career Guidance]
 *     parameters:
 *       - in: path
 *         name: consultationId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Booking timeline fetched successfully
 */
router.get(
  "/booking-timeline/:consultationId",
  careerGuidanceController.getBookingTimeline
);


/**
 * @swagger
 * /api/v1/career-guidance/booking-status/{consultationId}:
 *   patch:
 *     summary: Update booking status
 *     tags: [Career Guidance]
 *     parameters:
 *       - in: path
 *         name: consultationId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               bookingStatus:
 *                 type: string
 *     responses:
 *       200:
 *         description: Booking status updated successfully
 */
router.patch(
  "/booking-status/:consultationId",
  careerGuidanceController.updateBookingStatus
);


/**
 * @swagger
 * /api/v1/career-guidance/dashboard/statistics:
 *   get:
 *     summary: Get dashboard statistics
 *     tags: [Career Guidance]
 *     responses:
 *       200:
 *         description: Dashboard statistics fetched successfully
 */
router.get(
  "/dashboard/statistics",
  careerGuidanceController.getDashboardStatistics
);


export default router;