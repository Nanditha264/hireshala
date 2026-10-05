import { registerAdmin } from "../services/signup.service.js";
import ApiResponse from "../../../utils/apiResponse.util.js";
import asyncHandler from "../../../utils/asyncHandler.util.js";

/**
 * @swagger
 * /api/v1/admin/signup:
 *   post:
 *     summary: Register a new Super Admin
 *     tags: [Admin Signup]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - organizationName
 *               - officialBusinessEmail
 *               - country
 *               - stateProvince
 *               - fullName
 *               - designation
 *               - phone
 *               - email
 *               - password
 *               - confirmPassword
 *             properties:
 *               organizationName:
 *                 type: string
 *                 example: Acme HR Solutions Inc.
 *               officialBusinessEmail:
 *                 type: string
 *                 format: email
 *                 example: superadmin@acme.com
 *               companyWebsite:
 *                 type: string
 *                 example: https://acme.com
 *               country:
 *                 type: string
 *                 example: United States
 *               stateProvince:
 *                 type: string
 *                 example: California
 *               fullName:
 *                 type: string
 *                 example: Alex Rivera
 *               designation:
 *                 type: string
 *                 example: Chief Technology Officer
 *               phone:
 *                 type: string
 *                 example: "+15555123454"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: superadmin@acme.com
 *               password:
 *                 type: string
 *                 example: NewPassword@123
 *               confirmPassword:
 *                 type: string
 *                 example: NewPassword@123
 *     responses:
 *       201:
 *         description: Super Admin registered successfully
 *       400:
 *         description: Validation error or verification incomplete
 *       409:
 *         description: Email already exists
 */
export const signupAdminController = asyncHandler(async (req, res) => {
    const result = await registerAdmin(req.body);

    return res.status(201).json(
        new ApiResponse(
            201,
            result,
            "Super Admin registered successfully"
        )
    );
});
