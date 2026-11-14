import express from "express";
import { authMiddleware } from "../../../../middlewares/auth.middleware.js";
import { ROLES } from "../../../../constants/roles.constant.js";
import ApiError from "../../../../utils/apiError.util.js";
import {
    getEmailSettingsController,
    revealApiKeyController,
    sendTestMailController,
} from "../controllers/smtpEmailConfig.controller.js";

const requireSuperAdmin = (req, _res, next) => {
    if (req.user?.role !== ROLES.ADMIN) {
        throw new ApiError(403, "Super Admin access required to reveal sensitive email keys");
    }
    next();
};

const router = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     EmailSettingsResponse:
 *       type: object
 *       properties:
 *         provider:
 *           type: string
 *           description: Email service provider
 *           example: "SendGrid"
 *
 *         smtpHost:
 *           type: string
 *           description: SMTP server hostname
 *           example: "smtp.sendgrid.net"
 *
 *         smtpPort:
 *           type: integer
 *           description: SMTP server port
 *           example: 587
 *
 *         smtpSecure:
 *           type: boolean
 *           description: Whether SMTP connection uses a secure connection
 *           example: false
 *
 *         smtpUsername:
 *           type: string
 *           description: SMTP username
 *           example: "apikey"
 *
 *         smtpAuthenticated:
 *           type: boolean
 *           description: Whether the SMTP configuration has been successfully authenticated
 *           example: true
 *
 *         fromEmail:
 *           type: string
 *           format: email
 *           description: Default sender email address
 *           example: "noreply@hireshala.com"
 *
 *         fromName:
 *           type: string
 *           description: Default sender display name
 *           example: "HireShala"
 *
 *         replyToEmail:
 *           type: string
 *           format: email
 *           description: Default reply-to email address
 *           example: "support@hireshala.com"
 *
 *         sendGridApiKey:
 *           type: string
 *           description: Masked SendGrid API key. The full key is available only through the reveal-key endpoint.
 *           example: "SG.xxxxxxxxxxxxxxxxxxxxx...xxxx"
 *
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           description: Last time the email configuration was updated
 *           example: "2026-08-22T08:30:00.000Z"
 *
 *
 *     RevealApiKeyResponse:
 *       type: object
 *       properties:
 *         apiKey:
 *           type: string
 *           description: Full SendGrid API key
 *           example: "SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
 *
 *         message:
 *           type: string
 *           description: Confirmation message
 *           example: "API key revealed successfully"
 *
 *
 *     SendTestMailResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           description: Result of the test email operation
 *           example: "Test email sent successfully"
 *
 *         smtpAuthenticated:
 *           type: boolean
 *           description: Whether SMTP authentication was successful
 *           example: true
 */

/**
 * @swagger
 * /api/v1/admin/settings/email:
 *   get:
 *     summary: Fetch email & deliverability configuration (read-only)
 *     tags: [Admin Settings - Email]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Email settings fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/EmailSettingsResponse'
 *       401:
 *         description: Unauthorized
 */
router.get("/", 
    authMiddleware, 
    // authorize("ADMIN"), 
    getEmailSettingsController
);

/**
 * @swagger
 * /api/v1/admin/settings/email/reveal-key:
 *   post:
 *     summary: Reveal the full SendGrid API key
 *     description: Returns the complete, unmasked API key. Should be treated as a sensitive, audit-worthy action.
 *     tags: [Admin Settings - Email]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: API key revealed successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RevealApiKeyResponse'
 *       404:
 *         description: No API key currently configured
 *       401:
 *         description: Unauthorized
 */
router.post("/reveal-key", 
    authMiddleware, 
    requireSuperAdmin, 
    revealApiKeyController
);

/**
 * @swagger
 * /api/v1/admin/settings/email/test:
 *   post:
 *     summary: Send a test email using the current SMTP configuration
 *     description: Sends a test email to the logged-in Admin's own address and updates the smtpAuthenticated status based on the result.
 *     tags: [Admin Settings - Email]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Test email sent successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SendTestMailResponse'
 *       400:
 *         description: Failed to send test email (SMTP connection/auth error)
 *       401:
 *         description: Unauthorized
 */
router.post("/test", 
    authMiddleware, 
    // authorize("ADMIN"), 
    sendTestMailController
);

export default router;