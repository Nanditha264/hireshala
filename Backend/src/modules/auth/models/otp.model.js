 import mongoose from "mongoose";

const otpSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    purpose: {
      type: String,
      required: true,
      enum: [
        "REGISTER",
        "LOGIN",
        "FORGOT_PASSWORD",
        "CHANGE_EMAIL",
        "PHONE_VERIFICATION",
      ],
      index: true,
    },

    otpHash: {
      type: String,
      required: true,
    },

    expiresAt: {
      type: Date,
      required: true,
    },

    attempts: {
      type: Number,
      default: 0,
      min: 0,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

/**
 * ==========================================================
 * TTL Index
 * ----------------------------------------------------------
 * MongoDB automatically deletes the OTP document when
 * expiresAt time is reached.
 *
 * Example:
 * expiresAt = 10:30 AM
 *
 * Around 10:30 AM (TTL monitor runs about every 60 seconds),
 * MongoDB removes this document automatically.
 * ==========================================================
 */
otpSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

/**
 * ==========================================================
 * Prevent multiple active OTPs for the same email & purpose.
 * ==========================================================
 */
otpSchema.index(
  { email: 1, purpose: 1 },
  { unique: true }
);

 
const OTP =
    mongoose.models.OTP ||
    mongoose.model("OTP", otpSchema);

export default OTP;