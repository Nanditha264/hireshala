import express from "express";
import { authMiddleware } from "../../../middlewares/auth.middleware.js";
import {
  getEmailPreferencesController,
  updateEmailPreferencesController,
} from "../controllers/email-preference.controller.js";
import { validateEmailPreferencesBody } from "../validations/email-preference.validation.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Email Preferences
 *   description: Optional product-email preferences for the signed-in user
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     EmailPreferences:
 *       type: object
 *       properties:
 *         jobsAndInternships:
 *           type: boolean
 *           description: Receive job and internship emails.
 *           example: true
 *         applicationAndProfileUpdates:
 *           type: boolean
 *           description: Receive application and profile-status emails.
 *           example: true
 *         professionalAndGuidanceContent:
 *           type: boolean
 *           description: Receive professional and career-guidance emails.
 *           example: false
 */

router.use(authMiddleware);

/**
 * @swagger
 * /api/v1/email-preferences:
 *   get:
 *     summary: Get my email preferences
 *     tags: [Email Preferences]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Email preferences fetched successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 statusCode:
 *                   type: integer
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/EmailPreferences'
 *       401:
 *         description: Authentication is required.
 */
router.get("/", getEmailPreferencesController);
router.get("/email-preferences", getEmailPreferencesController);

/**
 * @swagger
 * /api/v1/email-preferences:
 *   patch:
 *     summary: Update my email preferences
 *     tags: [Email Preferences]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             minProperties: 1
 *             additionalProperties: false
 *             properties:
 *               jobsAndInternships:
 *                 type: boolean
 *               applicationAndProfileUpdates:
 *                 type: boolean
 *               professionalAndGuidanceContent:
 *                 type: boolean
 *           example:
 *             jobsAndInternships: true
 *             applicationAndProfileUpdates: false
 *             professionalAndGuidanceContent: true
 *     responses:
 *       200:
 *         description: Email preferences updated successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 statusCode:
 *                   type: integer
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/EmailPreferences'
 *       400:
 *         description: At least one valid preference Boolean is required.
 *       401:
 *         description: Authentication is required.
 */
router.patch(
  "/",
  validateEmailPreferencesBody,
  updateEmailPreferencesController,
);

router.patch(
  "/email-preferences",
  validateEmailPreferencesBody,
  updateEmailPreferencesController,
);

export default router;
