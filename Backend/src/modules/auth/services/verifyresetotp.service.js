 import bcrypt from "bcrypt";

import ApiError from "../../../utils/apiError.util.js";
import { OTP_PURPOSE } from "../../../constants/otp.constant.js";

import {
  getOtp,
  incrementOtpAttempts,
  markOtpVerified,
} from "../../../utils/otpRedis.util.js";

export const verifyResetOtpService = async (email, otp) => {
  email = email.toLowerCase().trim();

  // Get reset OTP from Redis
  const otpRecord = await getOtp(
    email,
    OTP_PURPOSE.FORGOT_PASSWORD,
  );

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
  const isValidOTP = await bcrypt.compare(
    otp,
    otpRecord.otpHash,
  );

  if (!isValidOTP) {
    await incrementOtpAttempts(
      email,
      OTP_PURPOSE.FORGOT_PASSWORD,
    );

    throw new ApiError(400, "Invalid OTP");
  }

  // Mark OTP as verified in Redis
  await markOtpVerified(
    email,
    OTP_PURPOSE.FORGOT_PASSWORD,
  );

  return true;
};