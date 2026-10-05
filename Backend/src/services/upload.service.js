import { Readable } from "stream";
import cloudinary, { isCloudinaryConfigured } from "../config/cloudinary.config.js";
import env from "../config/env.config.js";
import ApiError from "../utils/apiError.util.js";

export const uploadBufferToCloudinary = (buffer, options = {}) => {
  if (!isCloudinaryConfigured) {
    throw new ApiError(503, "Cloudinary is not configured.");
  }

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: env.CLOUDINARY_FOLDER,
        resource_type: "auto",
        ...options,
      },
      (error, result) => {
        if (error) {
          // Handle Cloudinary errors with proper error codes
          if (error.status === 403 || error.http_code === 403) {
            return reject(new ApiError(403, "Cloudinary authentication failed. Invalid API credentials.", "CLOUDINARY_AUTH_FAILED"));
          }
          if (error.status === 401 || error.http_code === 401) {
            return reject(new ApiError(401, "Cloudinary authentication failed.", "CLOUDINARY_AUTH_FAILED"));
          }
          return reject(new ApiError(error.status || error.http_code || 500, error.message || "Cloudinary upload failed.", "CLOUDINARY_UPLOAD_FAILED"));
        }
        resolve(result);
      }
    );

    Readable.from(buffer).pipe(uploadStream);
  });
};

export const deleteFromCloudinary = async (publicId, options = {}) => {
  if (!isCloudinaryConfigured) {
    throw new ApiError(503, "Cloudinary is not configured.");
  }

  return cloudinary.uploader.destroy(publicId, {
    resource_type: "image",
    ...options,
  });
};

export const normalizeUploadedFile = async (file) => {
  if (!file) return null;

  if (file.path || file.secure_url) {
    return {
      url: file.path || file.secure_url,
      publicId: file.filename || file.public_id,
      fileName: file.originalname,
      fileType: file.mimetype,
      uploadedAt: new Date(),
    };
  }

  if (file.buffer) {
    const uploaded = await uploadBufferToCloudinary(file.buffer, {
      public_id: file.originalname?.split(".").slice(0, -1).join("."),
    });

    return {
      url: uploaded.secure_url,
      publicId: uploaded.public_id,
      fileName: file.originalname,
      fileType: file.mimetype,
      uploadedAt: new Date(),
    };
  }

  return file;
};

export default {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
  normalizeUploadedFile,
};
