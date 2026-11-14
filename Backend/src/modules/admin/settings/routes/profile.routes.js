import express from "express";
import { authMiddleware } from "../../../../middlewares/auth.middleware.js";
import { ROLES } from "../../../../constants/roles.constant.js";
import ApiError from "../../../../utils/apiError.util.js";
import {
    getAdminProfileController,
    updateAdminProfileController,
    changePasswordController,
    toggleTwoFactorController,
} from "../controllers/profile.controller.js";

const requireAdmin = (req, _res, next) => {
    if (req.user?.role !== ROLES.ADMIN) {
        throw new ApiError(403, "Super Admin access required for profile settings");
    }
    next();
};

const profileRouter = express.Router();
profileRouter.use(authMiddleware, requireAdmin);
/**
 * @swagger
 * components:
 *   schemas:
 *
 *     AdminProfileResponse:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: Admin profile ID
 *           example: "66c7a8f2e4b123456789abcd"
 *
 *         userId:
 *           type: string
 *           description: Associated User ID
 *           example: "66c7a8f2e4b123456789abce"
 *
 *         name:
 *           type: string
 *           description: Full name of the admin
 *           example: "Platform Admin"
 *
 *         phone:
 *           type: string
 *           description: Admin's mobile number
 *           example: "+91 98123 45678"
 *
 *         designation:
 *           type: string
 *           description: Admin's designation
 *           example: "Founder & CEO"
 *
 *         organizationName:
 *           type: string
 *           description: Organization name
 *           example: "HireShala"
 *
 *         officialBusinessEmail:
 *           type: string
 *           format: email
 *           description: Official business email
 *           example: "business@hireshala.com"
 *
 *         companyWebsite:
 *           type: string
 *           description: Company website
 *           example: "https://www.hireshala.com"
 *
 *         country:
 *           type: string
 *           description: Country
 *           example: "India"
 *
 *         stateProvince:
 *           type: string
 *           description: State or province
 *           example: "Maharashtra"
 *
 *         avatarUrl:
 *           type: string
 *           nullable: true
 *           description: Admin profile avatar URL
 *           example: "https://example.com/avatar.jpg"
 *
 *         twoFactorEnabled:
 *           type: boolean
 *           description: Whether two-factor authentication is enabled
 *           example: true
 *
 *         passwordUpdatedAt:
 *           type: string
 *           format: date-time
 *           description: Date when the password was last updated
 *           example: "2026-08-20T10:30:00.000Z"
 *
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2026-08-01T08:00:00.000Z"
 *
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2026-08-22T09:30:00.000Z"
 *
 *
 *     UpdateAdminProfileRequest:
 *       type: object
 *       description: Fields that can be updated in the Admin profile. All fields are optional. Official business email cannot be changed through this endpoint.
 *       properties:
 *         name:
 *           type: string
 *           description: Full name of the admin
 *           maxLength: 100
 *           example: "Platform Admin"
 *
 *         phone:
 *           type: string
 *           description: Admin's mobile number
 *           example: "+91 98123 45678"
 *
 *         designation:
 *           type: string
 *           description: Admin's designation
 *           maxLength: 100
 *           example: "Founder & CEO"
 *
 *         organizationName:
 *           type: string
 *           description: Organization name
 *           maxLength: 100
 *           example: "HireShala"
 *
 *         officialBusinessEmail:
 *           type: string
 *           format: email
 *           description: Official business email
 *           example: "business@hireshala.com"
 *
 *         companyWebsite:
 *           type: string
 *           description: Company website
 *           example: "https://www.hireshala.com"
 *
 *         country:
 *           type: string
 *           description: Country
 *           example: "India"
 *
 *         stateProvince:
 *           type: string
 *           description: State or province
 *           example: "Maharashtra"
 *
 *         avatarUrl:
 *           type: string
 *           nullable: true
 *           description: Admin profile avatar URL
 *           example: "https://example.com/avatar.jpg"
 *
 *
 *     ChangePasswordRequest:
 *       type: object
 *       required:
 *         - currentPassword
 *         - newPassword
 *       properties:
 *         currentPassword:
 *           type: string
 *           format: password
 *           description: Current admin password
 *           example: "Test@1234"
 *
 *         newPassword:
 *           type: string
 *           format: password
 *           minLength: 8
 *           description: New password. Must be at least 8 characters.
 *           example: "NewPass@5678"
 *
 *
 *     ToggleTwoFactorRequest:
 *       type: object
 *       required:
 *         - enable
 *       properties:
 *         enable:
 *           type: boolean
 *           description: Set to true to enable 2FA or false to disable it
 *           example: true
 */

/**
 * @swagger
 * /api/v1/admin/profile:
 *   get:
 *     summary: Fetch the logged-in Admin's profile
 *     tags: [Admin Profile]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Admin profile fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AdminProfileResponse'
 *       404:
 *         description: Admin profile not found
 *       401:
 *         description: Unauthorized
 */
profileRouter.get("/", 
    authMiddleware, 
    //authorize("ADMIN"), 
    getAdminProfileController
);

/**
 * @swagger
 * /api/v1/admin/profile:
 *   put:
 *     summary: Update the logged-in Admin's profile
 *     description: Partially updates the Admin's organizational profile. Only include the fields you want to change — omitted fields are left untouched. Email cannot be changed through this endpoint.
 *     tags: [Admin Profile]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       description: Any subset of profile fields to update. All fields are optional.
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateAdminProfileRequest'
 *           examples:
 *             updatePhoneOnly:
 *               summary: Update just the phone number
 *               value:
 *                 phone: "+91 99999 88888"
 *             updateFullProfile:
 *               summary: Update multiple fields at once
 *               value:
 *                 name: Platform Admin
 *                 phone: "+91 98123 45678"
 *                 designation: Founder & CEO
 *                 organizationName: HireShala
 *                 officialBusinessEmail: business@hireshala.com
 *                 companyWebsite: www.hireshala.com
 *                 country: India
 *                 stateProvince: Maharashtra
 *     responses:
 *       200:
 *         description: Admin profile updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AdminProfileResponse'
 *       404:
 *         description: Admin profile not found
 *       401:
 *         description: Unauthorized
 */
profileRouter.put("/", 
    authMiddleware, 
    //authorize("ADMIN"), 
    updateAdminProfileController
);

/**
 * @swagger
 * /api/v1/admin/profile/change-password:
 *   post:
 *     summary: Change the logged-in Admin's password
 *     description: Requires current password confirmation. Revokes all active sessions on success, forcing re-login everywhere.
 *     tags: [Admin Profile]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       description: Current and new password. New password must be at least 8 characters.
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ChangePasswordRequest'
 *           example:
 *             currentPassword: Test@1234
 *             newPassword: NewPass@5678
 *     responses:
 *       200:
 *         description: Password changed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Password changed successfully. Please log in again.
 *       400:
 *         description: Current password incorrect, or new password too short
 *       401:
 *         description: Unauthorized
 */
profileRouter.post("/change-password", 
    authMiddleware, 
    //authorize("ADMIN"), 
    changePasswordController);

 /**
 * @swagger
 * /api/v1/admin/profile/2fa/toggle:
 *   put:
 *     summary: Enable or disable two-factor authentication for the Admin account
 *     description: Explicitly sets the Admin's 2FA status to on or off. Requires the desired state to be passed in the request body.
 *     tags: [Admin Profile]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       description: The desired two-factor authentication state.
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ToggleTwoFactorRequest'
 *           example:
 *             enable: true
 *     responses:
 *       200:
 *         description: Two-factor authentication setting updated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 twoFactorEnabled:
 *                   type: boolean
 *                   example: true
 *       400:
 *         description: enable must be true or false
 *       404:
 *         description: Admin profile not found
 *       401:
 *         description: Unauthorized
 */
profileRouter.put("/2fa/toggle", 
    authMiddleware, 
    //authorize("ADMIN"), 
    toggleTwoFactorController);

export default profileRouter;