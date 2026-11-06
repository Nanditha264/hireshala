import { Router } from "express";

import { authMiddleware } from "../../../middlewares/auth.middleware.js";
import { optionalAuthMiddleware } from "../../../middlewares/optionalAuth.middleware.js";
import { internshipRateLimit } from "../utils/internship.rateLimit.js";
import visitorId from "../../../middlewares/visitorId.middleware.js";
import { candidateOnly, recruiterOrAdmin } from "../permissions/internship.permissions.js";

import {
  getFiltersController,
  getSuggestionsController,
  getTrendingController,
  getClosingSoonController,
  getSimilarController,
  getCompanyInternshipsController,
  saveInternshipController,
  unsaveInternshipController,
  getSavedInternshipsController,
  getRecommendedController,
  getApplicationStatusController,
  reportInternshipController,
  recordEventController,
  getAnalyticsController,
} from "../controllers/internship-extras.controller.js";

import {
  validateInternshipParams,
  validateCompanyParams,
  validatePaginationQuery,
  validateSuggestionsQuery,
  validateTrendingQuery,
  validateClosingSoonQuery,
  validateSimilarQuery,
  validateRecommendedQuery,
  validateReportBody,
  validateEventBody,
  validateAnalyticsQuery,
} from "../validations/internship.validation.js";

/**
 * Extra internship APIs. This router is mounted BEFORE the main internship
 * routes so fixed paths like /saved and /filters are never read as an /:id.
 */
const router = Router();

// Public routes: 120 requests/minute per IP. Event tracking gets more room.
const publicLimit = internshipRateLimit({ max: 120 });
const eventLimit = internshipRateLimit({ max: 300 });

/* ------------------------------ Public ----------------------------------- */

/**
 * @swagger
 * /api/v1/internship/filters:
 *   get:
 *     summary: Filter options with counts (departments, categories, locations, work modes, durations, stipend range)
 *     tags: [Internship]
 *     responses:
 *       200:
 *         description: Filters fetched successfully
 */
router.get("/filters", publicLimit, getFiltersController);

/**
 * @swagger
 * /api/v1/internship/suggestions:
 *   get:
 *     summary: Search-box suggestions (roles, companies, locations)
 *     tags: [Internship]
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema: { type: string, minLength: 2, maxLength: 50 }
 *     responses:
 *       200: { description: Suggestions fetched successfully }
 *       400: { description: Validation failed }
 */
router.get("/suggestions", publicLimit, validateSuggestionsQuery, getSuggestionsController);

/**
 * @swagger
 * /api/v1/internship/trending:
 *   get:
 *     summary: Trending internships (recent clicks and apply-starts, falls back to most viewed)
 *     tags: [Internship]
 *     parameters:
 *       - in: query
 *         name: days
 *         schema: { type: integer, minimum: 1, maximum: 30, default: 7 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1, maximum: 20, default: 10 }
 *     responses:
 *       200: { description: Trending internships fetched successfully }
 */
router.get("/trending", publicLimit, validateTrendingQuery, getTrendingController);

/**
 * @swagger
 * /api/v1/internship/closing-soon:
 *   get:
 *     summary: Internships whose deadline is within the next N days
 *     tags: [Internship]
 *     parameters:
 *       - in: query
 *         name: days
 *         schema: { type: integer, minimum: 1, maximum: 30, default: 3 }
 *       - in: query
 *         name: page
 *         schema: { type: integer, minimum: 1, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1, maximum: 100, default: 10 }
 *     responses:
 *       200: { description: Closing-soon internships fetched successfully }
 */
router.get("/closing-soon", publicLimit, validateClosingSoonQuery, getClosingSoonController);

/**
 * @swagger
 * /api/v1/internship/company/{companyId}:
 *   get:
 *     summary: Open internships of one company
 *     tags: [Internship]
 *     parameters:
 *       - in: path
 *         name: companyId
 *         required: true
 *         schema: { type: string }
 *       - in: query
 *         name: page
 *         schema: { type: integer, minimum: 1, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1, maximum: 100, default: 10 }
 *     responses:
 *       200: { description: Company internships fetched successfully }
 *       404: { description: Company not found }
 */
router.get(
  "/company/:companyId",
  publicLimit,
  validateCompanyParams,
  validatePaginationQuery,
  getCompanyInternshipsController,
);

/* ----------------------------- Candidate --------------------------------- */

/**
 * @swagger
 * /api/v1/internship/saved:
 *   get:
 *     summary: Internships saved by the logged-in candidate
 *     tags: [Internship]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, minimum: 1, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1, maximum: 100, default: 10 }
 *     responses:
 *       200: { description: Saved internships fetched successfully }
 *       401: { description: Authentication required }
 */
router.get(
  "/saved",
  authMiddleware,
  candidateOnly,
  validatePaginationQuery,
  getSavedInternshipsController,
);

/**
 * @swagger
 * /api/v1/internship/recommended:
 *   get:
 *     summary: Internships matched to the candidate's profile preferences
 *     tags: [Internship]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1, maximum: 20, default: 10 }
 *     responses:
 *       200: { description: Recommended internships fetched successfully }
 *       401: { description: Authentication required }
 */
router.get(
  "/recommended",
  authMiddleware,
  candidateOnly,
  validateRecommendedQuery,
  getRecommendedController,
);

/**
 * @swagger
 * /api/v1/internship/{id}/save:
 *   post:
 *     summary: Save an internship (safe to call twice)
 *     tags: [Internship]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Internship saved }
 *       404: { description: Internship not found }
 *   delete:
 *     summary: Remove an internship from saved
 *     tags: [Internship]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Internship removed from saved }
 */
router.post("/:id/save", authMiddleware, candidateOnly, validateInternshipParams, saveInternshipController);
router.delete("/:id/save", authMiddleware, candidateOnly, validateInternshipParams, unsaveInternshipController);

/**
 * @swagger
 * /api/v1/internship/{id}/application-status:
 *   get:
 *     summary: Has the candidate applied to / saved this internship?
 *     tags: [Internship]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Application status fetched successfully }
 *       404: { description: Internship not found }
 */
router.get(
  "/:id/application-status",
  authMiddleware,
  candidateOnly,
  validateInternshipParams,
  getApplicationStatusController,
);

/**
 * @swagger
 * /api/v1/internship/{id}/report:
 *   post:
 *     summary: Report an internship (one report per user)
 *     tags: [Internship]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [reason]
 *             properties:
 *               reason: { type: string, enum: [SPAM, FAKE, MISLEADING, INAPPROPRIATE, OTHER] }
 *               note: { type: string, maxLength: 500 }
 *     responses:
 *       201: { description: Report submitted }
 *       409: { description: Already reported }
 */
router.post(
  "/:id/report",
  authMiddleware,
  candidateOnly,
  validateInternshipParams,
  validateReportBody,
  reportInternshipController,
);

/* ------------------------- Public tracking / similar --------------------- */

/**
 * @swagger
 * /api/v1/internship/{id}/similar:
 *   get:
 *     summary: Similar internships (same department, category or location)
 *     tags: [Internship]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1, maximum: 20, default: 6 }
 *     responses:
 *       200: { description: Similar internships fetched successfully }
 *       404: { description: Internship not found }
 */
router.get("/:id/similar", publicLimit, validateInternshipParams, validateSimilarQuery, getSimilarController);

/**
 * @swagger
 * /api/v1/internship/{id}/events:
 *   post:
 *     summary: Record an impression, click or apply-start (works logged out)
 *     tags: [Internship]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [type]
 *             properties:
 *               type: { type: string, enum: [impression, click, apply_started] }
 *     responses:
 *       201: { description: Event recorded }
 */
router.post(
  "/:id/events",
  eventLimit,
  visitorId,
  optionalAuthMiddleware,
  validateInternshipParams,
  validateEventBody,
  recordEventController,
);

/* ------------------------------ Recruiter -------------------------------- */

/**
 * @swagger
 * /api/v1/internship/recruiter/{id}/analytics:
 *   get:
 *     summary: Impressions, clicks, applications and saves of one of the recruiter's internships
 *     tags: [Internship]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *       - in: query
 *         name: from
 *         schema: { type: string, format: date }
 *       - in: query
 *         name: to
 *         schema: { type: string, format: date }
 *     responses:
 *       200: { description: Analytics fetched successfully }
 *       403: { description: Not your internship }
 */
router.get(
  "/recruiter/:id/analytics",
  authMiddleware,
  recruiterOrAdmin,
  validateInternshipParams,
  validateAnalyticsQuery,
  getAnalyticsController,
);

export default router;
