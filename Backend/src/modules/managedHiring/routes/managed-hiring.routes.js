import express from "express";

// ======================= controllers ======================= //

import { createManagedHiringController } from "../controllers/managed-hiring.controller.js";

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
 * /api/v1/managed/hiring:
 *   post:
 *     summary: Submit a managed hiring request
 *     description: Public API for companies to submit their hiring requirements to the HireShala hiring team. Authentication is not required.
 *     tags: [Managed Hiring]
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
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
 *               - salaryRange
 *               - expectedHiringTimeline
 *               - hiringRequirement
 *             properties:
 *
 *               companyName:
 *                 type: string
 *                 example: "Tech Solutions Pvt Ltd"
 *
 *               contactPersonName:
 *                 type: string
 *                 example: "Rahul Sharma"
 *
 *               workEmail:
 *                 type: string
 *                 format: email
 *                 example: "rahul@techsolutions.com"
 *
 *               phoneNumber:
 *                 type: string
 *                 example: "9876543210"
 *
 *               companyWebsite:
 *                 type: string
 *                 format: uri
 *                 example: "https://www.techsolutions.com"
 *
 *               companyAddress:
 *                 type: string
 *                 example: "Sector 62, Noida, Uttar Pradesh"
 *
 *               country:
 *                 type: string
 *                 example: "India"
 *
 *               jobRole:
 *                 type: string
 *                 example: "MERN Stack Developer"
 *
 *               hiringType:
 *                 type: string
 *                 example: "Full Time"
 *
 *               candidateType:
 *                 type: string
 *                 example: "Experienced"
 *
 *               numberOfOpenings:
 *                 type: integer
 *                 minimum: 1
 *                 example: 5
 *
 *               jobLocation:
 *                 type: string
 *                 example: "Noida"
 *
 *               experienceRequired:
 *                 type: string
 *                 example: "1-3 Years"
 *
 *               salaryRange:
 *                 type: string
 *                 example: "6-10 LPA"
 *
 *               expectedHiringTimeline:
 *                 type: string
 *                 example: "Within 30 Days"
 *
 *               hiringRequirement:
 *                 type: string
 *                 example: "We are looking for MERN Stack Developers with good knowledge of React, Node.js and MongoDB."
 *
 *     responses:
 *       201:
 *         description: Managed hiring request submitted successfully
 *
 *       400:
 *         description: Validation error
 *
 *       500:
 *         description: Internal server error
 */

// ===================== create managed hiring ===================== //

router.post("/", validateCreateManagedHiring, createManagedHiringController);

export default router;
