import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";
process.env.CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME || "test-cloud";
process.env.CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY || "test-key";
process.env.CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET || "test-secret";

const { default: cloudinary, isCloudinaryConfigured } = await import("../src/config/cloudinary.config.js");
const { uploadSingle } = await import("../src/middlewares/upload.middleware.js");
const uploadService = await import("../src/services/upload.service.js");

test("Cloudinary config is available", () => {
  assert.equal(isCloudinaryConfigured, true);
  assert.equal(typeof cloudinary.uploader.upload_stream, "function");
});

test("Cloudinary upload middleware is available", () => {
  assert.equal(typeof uploadSingle, "function");
  assert.equal(typeof uploadSingle("file"), "function");
});

test("Cloudinary upload service helpers are available", () => {
  assert.equal(typeof uploadService.uploadBufferToCloudinary, "function");
  assert.equal(typeof uploadService.deleteFromCloudinary, "function");
  assert.equal(typeof uploadService.normalizeUploadedFile, "function");
});
