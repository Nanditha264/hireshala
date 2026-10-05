import multer from "multer";
import { randomUUID } from "node:crypto";
import cloudinary, {
  isCloudinaryConfigured,
} from "../config/cloudinary.config.js";

import env from "../config/env.config.js";
import ApiError from "../utils/apiError.util.js";

const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const fileFilter = (req, file, cb) => {
  if (!allowedMimeTypes.has(file.mimetype)) {
    return cb(
      new ApiError(400, "Only JPG, PNG, WEBP, PDF, DOC, and DOCX files are allowed."),
    );
  }

  cb(null, true);
};

const cloudinaryStorage = {
  _handleFile(req, file, cb) {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: env.CLOUDINARY_FOLDER,
        public_id: `upload-${randomUUID()}`,
        resource_type: "auto",
      },
      (error, result) => {
        if (error) {
          // Handle Cloudinary errors with proper error codes
          if (error.status === 403 || error.http_code === 403) {
            return cb(new ApiError(403, "Cloudinary authentication failed. Invalid API credentials.", "CLOUDINARY_AUTH_FAILED"));
          }
          if (error.status === 401 || error.http_code === 401) {
            return cb(new ApiError(401, "Cloudinary authentication failed.", "CLOUDINARY_AUTH_FAILED"));
          }
          return cb(new ApiError(error.status || error.http_code || 500, error.message || "Cloudinary upload failed.", "CLOUDINARY_UPLOAD_FAILED"));
        }

        cb(null, {
          path: result.secure_url,
          filename: result.public_id,
          size: result.bytes,
        });
      }
    );

    file.stream.pipe(uploadStream);
  },

  _removeFile(req, file, cb) {
    if (!file.filename) return cb(null);

    cloudinary.uploader.destroy(
      file.filename,
      {
        resource_type: file.mimetype === "application/pdf" ? "raw" : "image",
      },
      cb
    );
  },
};

// Use memory storage for all uploads - Cloudinary upload happens in the service layer
const memoryStorage = multer.memoryStorage();

const upload = multer({
  storage: isCloudinaryConfigured ? cloudinaryStorage : memoryStorage,
  fileFilter,
  limits: {
    fileSize: env.CLOUDINARY_MAX_FILE_SIZE || 10 * 1024 * 1024, // 10MB default
  },
});

/* -------------------------------------------------------------------------- */
/*                              CSV Upload                                    */
/* -------------------------------------------------------------------------- */

/*
 * CSV import ke liye separate memory storage use hoga.
 *
 * CSV Cloudinary par upload nahi hogi.
 * Controller ko req.file.buffer milega.
 */

const csvFileFilter = (_req, file, cb) => {
  const allowedCsvMimeTypes = new Set([
    "text/csv",
    "application/csv",
    "text/plain",
    "application/vnd.ms-excel",
  ]);

  if (!allowedCsvMimeTypes.has(file.mimetype)) {
    return cb(new ApiError(400, "Only CSV files are allowed."));
  }

  cb(null, true);
};

const csvUpload = multer({
  storage: multer.memoryStorage(),

  fileFilter: csvFileFilter,

  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

/*
 * CSV upload middleware.
 *
 * Route:
 * uploadCSV("file")
 *
 * Controller:
 * req.file.buffer
 */
export const uploadCSV = (fieldName = "file") => csvUpload.single(fieldName);
export const uploadSingle = (fieldName = "file") => upload.single(fieldName);
export const uploadArray = (fieldName = "files", maxCount = 5) =>
  upload.array(fieldName, maxCount);
export const uploadFields = (fields) => upload.fields(fields);

export default upload;