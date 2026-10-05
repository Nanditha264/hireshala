import { v2 as cloudinary } from "cloudinary";
import env from "./env.config.js";
import logger from "./logger.config.js";

if (env.IS_CLOUDINARY_CONFIGURED) {
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  });
} else {
  logger.warn("Cloudinary is not configured. Set CLOUDINARY_* variables to enable cloud uploads.");
}

export const isCloudinaryConfigured = env.IS_CLOUDINARY_CONFIGURED;
export default cloudinary;
