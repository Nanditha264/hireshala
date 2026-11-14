import express from "express";
import { authMiddleware } from "../../../../middlewares/auth.middleware.js";
import { ROLES } from "../../../../constants/roles.constant.js";
import ApiError from "../../../../utils/apiError.util.js";
import {
    getSubAdminSessionsController,
    revokeSubAdminSessionController
}
    from "../controllers/security.controller.js";

const requireSuperAdmin = (req, _res, next) => {
    if (req.user?.role !== ROLES.ADMIN) {
        throw new ApiError(403, "Super Admin access required to manage sub-admin sessions");
    }
    next();
};

const securityRouter = express.Router();

/**
 * @swagger
 * components:
 *   schemas:
 *
 *     SubAdminSessionResponse:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Unique session ID
 *           example: "6a7afe654d86fe3c391ffec8"
 *
 *         subAdminId:
 *           type: string
 *           description: ID of the Sub-Admin associated with the session
 *           example: "6a86ae53d4ca0e686b1203dd"
 *
 *         device:
 *           type: string
 *           description: Device used to log in
 *           example: "MacBook Pro"
 *
 *         browser:
 *           type: string
 *           description: Browser used for the session
 *           example: "Chrome"
 *
 *         operatingSystem:
 *           type: string
 *           description: Operating system of the device
 *           example: "macOS"
 *
 *         ipAddress:
 *           type: string
 *           description: IP address from which the session was created
 *           example: "192.168.1.100"
 *
 *         location:
 *           type: object
 *           description: Approximate location associated with the IP address
 *           properties:
 *             city:
 *               type: string
 *               example: "Lucknow"
 *             state:
 *               type: string
 *               example: "Uttar Pradesh"
 *             country:
 *               type: string
 *               example: "India"
 *
 *         lastActivityAt:
 *           type: string
 *           format: date-time
 *           description: Last activity recorded for this session
 *           example: "2026-08-22T07:20:15.000Z"
 *
 *         loggedInAt:
 *           type: string
 *           format: date-time
 *           description: Time when the Sub-Admin logged in
 *           example: "2026-08-22T05:30:00.000Z"
 *
 *         expiresAt:
 *           type: string
 *           format: date-time
 *           description: Time when the session expires
 *           example: "2026-08-29T05:30:00.000Z"
 *
 *         isActive:
 *           type: boolean
 *           description: Whether the session is currently active
 *           example: true
 *
 *
 *     RevokeSessionResponse:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           description: Confirmation message after revoking the session
 *           example: "Sub-admin session revoked successfully"
 *
 *         sessionId:
 *           type: string
 *           description: ID of the revoked session
 *           example: "6a7afe654d86fe3c391ffec8"
 */

/**
 * @swagger
 * /api/v1/admin/settings/security/sub-admin-sessions:
 *   get:
 *     summary: List all active Sub-Admin login sessions
 *     description: Returns device, browser, IP, location, and last activity for every currently active Sub-Admin session.
 *     tags: [Admin Settings - Security]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sub-admin sessions fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/SubAdminSessionResponse'
 *                 meta:
 *                   type: object
 *                   properties:
 *                     totalSessions:
 *                       type: number
 *                       example: 3
 *       401:
 *         description: Unauthorized
 */
securityRouter.get(
    "/sub-admin-sessions",
    authMiddleware,
    requireSuperAdmin, 
    getSubAdminSessionsController
);

/**
 * @swagger
 * /api/v1/admin/settings/security/sub-admin-sessions/{sessionId}:
 *   delete:
 *     summary: Revoke a specific Sub-Admin session
 *     description: Immediately invalidates the session — the Sub-Admin is forced to log in again on their next request.
 *     tags: [Admin Settings - Security]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: sessionId
 *         required: true
 *         schema:
 *           type: string
 *         example: 6a7afe654d86fe3c391ffec8
 *     responses:
 *       200:
 *         description: Sub-admin session revoked successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RevokeSessionResponse'
 *       400:
 *         description: Session is already inactive
 *       404:
 *         description: Session not found
 *       401:
 *         description: Unauthorized
 */
securityRouter.delete(
    "/sub-admin-sessions/:sessionId",
    authMiddleware,
    requireSuperAdmin,
    revokeSubAdminSessionController
);

export default securityRouter;