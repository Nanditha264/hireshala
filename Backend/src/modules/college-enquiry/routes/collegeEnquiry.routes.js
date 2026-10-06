import { Router } from "express";
import { createCollegeEnquiryController } from "../controllers/collegeEnquiry.controller.js";
import { validateCreateCollegeEnquiry } from "../validations/collegeEnquiry.validation.js";

const router = Router();

// Public form submission for colleges and TPO/placement teams.
/**
 * @swagger
 * /api/v1/college-enquiries:
 *   post:
 *     summary: Submit a college partnership enquiry
 *     description: Allows a college, TPO, or placement team to submit partnership requirements.
 *     tags: [College Enquiry]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - collegeName
 *               - state
 *               - city
 *               - coursesOffered
 *               - collegeEmail
 *               - collegeContactNumber
 *               - tpoName
 *               - tpoEmail
 *               - tpoContactNumber
 *               - coordinatorName
 *               - coordinatorEmail
 *               - coordinatorContactNumber
 *               - studentsReadyForPlacement
 *               - studentsReadyForInternship
 *               - requirements
 *             properties:
 *               collegeName:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 200
 *                 example: Indian Institute of Technology
 *               state:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *                 example: Madhya Pradesh
 *               city:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 100
 *                 example: Bhopal
 *               coursesOffered:
 *                 type: array
 *                 minItems: 1
 *                 maxItems: 50
 *                 items:
 *                   type: string
 *                   minLength: 1
 *                   maxLength: 100
 *                 example: [B.Tech, MBA]
 *               collegeEmail:
 *                 type: string
 *                 format: email
 *                 maxLength: 254
 *                 example: info@college.edu
 *               collegeContactNumber:
 *                 type: string
 *                 pattern: '^[6-9][0-9]{9}$'
 *                 example: "9876543210"
 *               tpoName:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 150
 *                 example: Rajesh Kumar
 *               tpoEmail:
 *                 type: string
 *                 format: email
 *                 maxLength: 254
 *                 example: tpo@college.edu
 *               tpoContactNumber:
 *                 type: string
 *                 pattern: '^[6-9][0-9]{9}$'
 *                 example: "9876543210"
 *               coordinatorName:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 150
 *                 example: Anita Sharma
 *               coordinatorEmail:
 *                 type: string
 *                 format: email
 *                 maxLength: 254
 *                 example: coordinator@college.edu
 *               coordinatorContactNumber:
 *                 type: string
 *                 pattern: '^[6-9][0-9]{9}$'
 *                 example: "9876543210"
 *               studentsReadyForPlacement:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 1000000
 *                 example: 250
 *               studentsReadyForInternship:
 *                 type: integer
 *                 minimum: 0
 *                 maximum: 1000000
 *                 example: 180
 *               requirements:
 *                 type: array
 *                 minItems: 1
 *                 maxItems: 50
 *                 items:
 *                   type: string
 *                   minLength: 1
 *                   maxLength: 200
 *                 example: [Campus Placement, Internship]
 *               additionalRequirements:
 *                 type: string
 *                 maxLength: 500
 *                 example: We need a hiring drive for final-year engineering students.
 *     responses:
 *       201:
 *         description: College enquiry submitted successfully
 *       400:
 *         description: Validation failed
 */
router.post("/", validateCreateCollegeEnquiry, createCollegeEnquiryController);

export default router;
