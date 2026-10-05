 import bcrypt from "bcrypt";

import ApiError from "../../../utils/apiError.util.js";
import { OTP_PURPOSE,PURPOSES_TO_PRESERVE_AFTER_VERIFY } from "../../../constants/otp.constant.js";

import { findUserByEmailWithoutPassword } from "../repositories/auth.repository.js";

import {
  getOtp,
  incrementOtpAttempts,
  markOtpVerified,
  deleteOtp,
} from "../../../utils/otpRedis.util.js";

export const verifyOtpService = async ({ email, phone, otp, purpose }) => {
  // Match sendOtp's identifier selection so a phone-only request uses the
  // same Redis key and existing email requests retain their current behavior.
  const isPhoneOtp = !email && Boolean(phone);
  const identifier = isPhoneOtp
    ? phone.trim()
    : email.toLowerCase().trim();

  // Get OTP from Redis
  const otpRecord = await getOtp(identifier, purpose);

  if (!otpRecord) {
    throw new ApiError(404, "OTP not found or expired");
  }

  // Check if already verified
  if (otpRecord.isVerified) {
    throw new ApiError(400, "OTP already verified");
  }

  // Check max attempts
  if (otpRecord.attempts >= 5) {
    throw new ApiError(
      400,
      "Too many attempts. Request new OTP",
    );
  }

  // Verify OTP hash
  const isMatch = await bcrypt.compare(
    otp,
    otpRecord.otpHash,
  );

  if (!isMatch) {
    await incrementOtpAttempts(identifier, purpose);

    throw new ApiError(400, "Invalid OTP");
  }

  // Mark OTP as verified
  const response = await markOtpVerified(identifier, purpose);

  // Update user email verification after registration OTP
  if (purpose === OTP_PURPOSE.REGISTER && !isPhoneOtp) {
    const user = await findUserByEmailWithoutPassword(identifier);

    if (user) {
      user.isEmailVerified = true;
      await user.save();
    }
  }

  // Keep a verified change-email OTP until the email update consumes it.
  if (!PURPOSES_TO_PRESERVE_AFTER_VERIFY.includes(purpose)) {
    await deleteOtp(identifier, purpose);
  }

  return {
    message: "OTP verified successfully",
  };
};
