import ApiResponse from "../../../utils/apiResponse.util.js";
import asyncHandler from "../../../utils/asyncHandler.util.js";
import ApiError from "../../../utils/apiError.util.js";
import { normalizeUploadedFile } from "../../../services/upload.service.js";
import logger from "../../../config/logger.config.js";

export const uploadToCloudinaryController = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, "File is required.");
  }

  try {
    const file = await normalizeUploadedFile(req.file);

    return res.status(201).json(
      new ApiResponse(
        201,
        file,
        "File uploaded to Cloudinary successfully"
      )
    );
  } catch (error) {
    logger.error("Upload error:", error);
    throw error;
  }
});
