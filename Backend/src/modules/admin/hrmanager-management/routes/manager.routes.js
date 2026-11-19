import express from "express";

// import { authMiddleware } from "../../../../middlewares/auth.middleware.js";
// import { adminMiddleware } from "../../../../middlewares/admin.middleware.js";

import { validateCreateManager } from "../validations/manager.validation.js";
import { createManager } from "../controllers/manager.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Admin - Manager Management
 *     description: Manage HireShala managers.
 */

/**
 * @swagger
 * /api/admin/managers:
 *   post:
 *     summary: Create a Manager account
 *     description: >
 *       Allows an authorized Admin to create a Manager account.
 *       Creates the User account and Manager profile together
 *       using a MongoDB transaction. The Manager ID is generated
 *       automatically.
 *     tags:
 *       - Admin - Manager Management
 *
 *     security:
 *       - bearerAuth: []
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fullName
 *               - email
 *               - mobileNumber
 *               - password
 *               - confirmPassword
 *               - status
 *           # Keep your existing properties here.
 *
 *     responses:
 *       201:
 *         description: Manager account created successfully
 *       400:
 *         description: Invalid request data
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Admin access required
 *       409:
 *         description: Email or Manager ID already exists
 *       500:
 *         description: Internal server error
 */

//To Imeplement - uncomment the authentication and authorization middleware once the admin portal is complete
router.post(
  "/",
//   authMiddleware,
//   adminMiddleware,
  validateCreateManager,
  createManager
);

export default router;