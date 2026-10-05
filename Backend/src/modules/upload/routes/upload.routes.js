import express from "express";
import { uploadSingle } from "../../../middlewares/upload.middleware.js";
import { uploadToCloudinaryController } from "../controllers/upload.controller.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Cloudinary
 *   description: Cloudinary upload APIs
 */

/**
 * @swagger
 * /api/v1/uploads/cloudinary:
 *   post:
 *     summary: Upload a file to Cloudinary
 *     tags: [Cloudinary]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - file
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: JPG, PNG, WEBP, PDF, DOC, or DOCX file
 *     responses:
 *       201:
 *         description: File uploaded successfully
 *       400:
 *         description: Missing or invalid file
 *       503:
 *         description: Cloudinary is not configured
 */
router.post(
  "/cloudinary",
  uploadSingle("file"),
  uploadToCloudinaryController
);

export default router;
