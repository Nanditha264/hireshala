import express from "express";

// ======================= controllers ======================= //

import { submitManagedHiringRequestController } from "../controllers/managed-hiring.controller.js";

// ======================= validations ======================= //

import { validateCreateManagedHiring } from "../validations/managed-hiring.validation.js";

// ======================= middlewares ======================= //

// No auth middleware because this is a public managed hiring form.

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Managed Hiring
 *   description: Managed Hiring APIs
 */


/**
 * @swagger
 * /api/v1/managed-hiring:
 *   post:
 *     summary: Submit a managed hiring request
 *     description: >
 *       Public API for companies to submit their hiring requirements to the
 *       HireShala hiring team. Authentication is not required.
 *       The request status is assigned by the backend.
 *     tags:
 *       - Managed Hiring
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: false
 *             required:
 *               - companyName
 *               - contactPersonName
 *               - workEmail
 *               - phoneNumber
 *               - companyWebsite
 *               - companyAddress
 *               - country
 *               - jobRole
 *               - hiringType
 *               - candidateType
 *               - numberOfOpenings
 *               - jobLocation
 *               - experienceRequired    
 *               - salaryRange
 *               - expectedHiringTimeline
 *               - hiringRequirement
 *             properties:
 *               companyName:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *                 example: "Tech Solutions Pvt Ltd"
 *
 *               contactPersonName:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *                 example: "Rahul Sharma"
 *
 *               workEmail:
 *                 type: string
 *                 format: email
 *                 maxLength: 150
 *                 example: "rahul@techsolutions.com"
 *
 *               phoneNumber:
 *                 type: string
 *                 minLength: 10
 *                 maxLength: 15
 *                 example: "9876543210"
 *
 *               companyWebsite:
 *                 type: string
 *                 format: uri
 *                 example: "https://www.techsolutions.com"
 *
 *               companyAddress:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 300
 *                 example: "Sector 62, Noida, Uttar Pradesh"
 *
 *               country:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *                 example: "India"
 *
 *               jobRole:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 150
 *                 example: "MERN Stack Developer"
 *
 *               hiringType:
 *                 type: string
 *                 enum:
 *                   - FULL_TIME
 *                   - INTERNSHIP
 *                   - CONTRACT
 *                   - PART_TIME
 *                 example: "FULL_TIME"
 *
 *               candidateType:
 *                 type: string
 *                 enum:
 *                   - FRESHER
 *                   - EXPERIENCED
 *                   - BOTH
 *                 example: "EXPERIENCED"
 *
 *               numberOfOpenings:
 *                 oneOf:
 *                   - type: integer
 *                     minimum: 1
 *                   - type: string
 *                     pattern: '^[1-9]\d*$'
 *                 example: 5
 *
 *               jobLocation:
 *                 type: string
 *                 enum:
 *                   - ONSITE
 *                   - HYBRID
 *                   - REMOTE
 *                 example: "HYBRID"
 *
 *               experienceRequired:
 *                 type: string
 *                 enum:
 *                   - FRESHER
 *                   - 1-2_YEARS
 *                   - 2-5_YEARS
 *                   - 5_PLUS_YEARS
 *                 example: "1-2_YEARS"
 *
 *               salaryRange:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 100
 *                 example: "6-10 LPA"
 *
 *               expectedHiringTimeline:
 *                 type: string
 *                 enum:
 *                   - WITHIN_7_DAYS
 *                   - WITHIN_15_DAYS
 *                   - WITHIN_30_DAYS
 *                   - MORE_THAN_30_DAYS
 *                 example: "WITHIN_30_DAYS"
 *
 *               hiringRequirement:
 *                 type: string
 *                 minLength: 20
 *                 maxLength: 5000
 *                 example: >
 *                   We are looking for MERN Stack Developers with good
 *                   knowledge of React, Node.js and MongoDB.
 *
 *     responses:
 *       '201':
 *         description: Managed hiring request submitted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Managed hiring request submitted successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: "671234567890abcdef123456"
 *                     status:
 *                       type: string
 *                       enum:
 *                         - NEW
 *                         - CONTACTED
 *                         - IN_PROGRESS
 *                         - COMPLETED
 *                         - CANCELLED
 *                       example: "NEW"
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *
 *       '400':
 *         description: Validation error
 *
 *       '500':
 *         description: Internal server error
 */
// ===================== create managed hiring ===================== //

router.post("/", validateCreateManagedHiring, submitManagedHiringRequestController);

export default router;
