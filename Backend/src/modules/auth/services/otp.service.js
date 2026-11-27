 import bcrypt from "bcrypt";

import ApiError from "../../../utils/apiError.util.js";
import logger from "../../../config/logger.config.js";

import { generateOTP } from "../../../utils/generateOtp.js";
import { OTP_PURPOSE } from "../../../constants/otp.constant.js";
import { sendOtpEmail } from "../../../services/email.service.js";

import {
  findUserByEmailWithoutPassword,
} from "../repositories/auth.repository.js";

import {
  storeOtp,
} from "../../../utils/otpRedis.util.js";

const throwIfChangeEmailAlreadyRegistered = (purpose, user) => {
  if (purpose === OTP_PURPOSE.CHANGE_EMAIL && user) {
    throw new ApiError(409, "Email already registered.");
  }
};

export const sendOtp = async ({ email, phone, purpose }) => {
  try {
    // Preserve the existing email flow when email is supplied. Phone is used
    // only for phone-only requests, which keeps existing clients compatible.
    const isPhoneOtp = !email && Boolean(phone);
    const identifier = isPhoneOtp
      ? phone.trim()
      : email.toLowerCase().trim();

    // Check user based on OTP purpose
    const user =
      isPhoneOtp
        ? null
        : await findUserByEmailWithoutPassword(identifier);

    // Registration OTP
    if (purpose === OTP_PURPOSE.REGISTER) {
      if (user?.isEmailVerified) {
        logger.info(
          "User with verified email requesting registration OTP - allowing re-registration attempt",
          { email: identifier },
        );
      }

      if (user && !user.isEmailVerified) {
        logger.info(
          "User exists with unverified email, allowing OTP resend",
          { email: identifier },
        );
      }
    }

    // Login / forgot password / change email
    if (
      [
        OTP_PURPOSE.LOGIN,
        OTP_PURPOSE.FORGOT_PASSWORD,
        
      ].includes(purpose) &&
      !user
    ) {
      throw new ApiError(404, "User not found.");
    }
    throwIfChangeEmailAlreadyRegistered(purpose, user);
    // Generate OTP
    const otp = generateOTP();

    // Hash OTP
    const otpHash = await bcrypt.hash(otp, 10);

    // Store OTP in Redis
    await storeOtp({
      email: identifier,
      purpose,
      otpHash,
      attempts: 0,
      isVerified: false,
    });

    // Phone OTP
    if (isPhoneOtp) {
      logger.info(
        `[SMS MOCK] Phone OTP generated successfully: ${otp} for ${identifier}`,
      );

      // Development mode only
      console.log("==============================");
      console.log("Generated Phone OTP:", otp);
      console.log("Phone:", identifier);
      console.log("Purpose:", purpose);
      console.log("==============================");
    } else {
      const expiryMinutes = purpose === OTP_PURPOSE.REGISTER ? 10 : 5;

      // Run email sending in background
      sendOtpEmail(identifier, otp, expiryMinutes).catch((err) => {
        logger.error("Failed to send OTP email in background", {
          email: identifier,
          error: err.message,
        });
      });

      // Development mode only
      console.log("==============================");
      console.log("Generated OTP:", otp);
      console.log("Email:", identifier);
      console.log("Purpose:", purpose);
      console.log("==============================");

      logger.info("OTP generated successfully", {
        email: identifier,
        purpose,
      });
    }

    return true;
  } catch (error) {
    logger.error("Failed to generate OTP", {
      purpose,
      message: error.message,
    });

    throw error;
  }
};
