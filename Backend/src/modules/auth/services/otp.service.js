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
  deleteOtp,
} from "../../../utils/otpRedis.util.js";

const throwIfChangeEmailAlreadyRegistered = (purpose, user) => {
  if (purpose === OTP_PURPOSE.CHANGE_EMAIL && user) {
    throw new ApiError(409, "Email already registered.");
  }
};

const isUserRequiredPurpose = (purpose) =>
  [
    OTP_PURPOSE.LOGIN,
    OTP_PURPOSE.FORGOT_PASSWORD,
    OTP_PURPOSE.CHANGE_EMAIL_CURRENT,
  ].includes(purpose);

const isEmailChangePurpose = (purpose) =>
  [
    OTP_PURPOSE.CHANGE_EMAIL_CURRENT,
    OTP_PURPOSE.CHANGE_EMAIL,
  ].includes(purpose);

const logRegistrationOtpRequest = (purpose, user, identifier) => {
  if (purpose !== OTP_PURPOSE.REGISTER) return;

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
};

const validateOtpRequest = (purpose, user, identifier) => {
  logRegistrationOtpRequest(purpose, user, identifier);

  if (isUserRequiredPurpose(purpose) && !user) {
    throw new ApiError(404, "User not found.");
  }

  throwIfChangeEmailAlreadyRegistered(purpose, user);
};

const logPhoneOtp = (otp, identifier, purpose) => {
  logger.info(
    `[SMS MOCK] Phone OTP generated successfully: ${otp} for ${identifier}`,
  );

  // Development mode only
  console.log("==============================");
  console.log("Generated Phone OTP:", otp);
  console.log("Phone:", identifier);
  console.log("Purpose:", purpose);
  console.log("==============================");
};

const sendEmailChangeOtp = async (identifier, otp, purpose) => {
  try {
    await sendOtpEmail(identifier, otp);
  } catch (error) {
    try {
      await deleteOtp(identifier, purpose);
    } catch (cleanupError) {
      logger.error("Failed to clear OTP after email delivery failure", {
        purpose,
        error: cleanupError.message,
      });
    }
    logger.error("Failed to send OTP email", {
      purpose,
      error: error.message,
    });
    throw new ApiError(503, "Failed to send OTP email. Please try again.");
  }

  logger.info("OTP sent successfully", { purpose });
};

const deliverOtp = async ({ identifier, isPhoneOtp, otp, purpose }) => {
  if (isPhoneOtp) {
    logPhoneOtp(otp, identifier, purpose);
    return;
  }

  if (isEmailChangePurpose(purpose)) {
    await sendEmailChangeOtp(identifier, otp, purpose);
    return;
  }

  sendOtpEmail(identifier, otp).catch((error) => {
    logger.error("Failed to send OTP email in background", {
      purpose,
      error: error.message,
    });
  });

  logger.info("OTP generated successfully", { purpose });
};

export const sendOtp = async ({ email, phone, purpose }) => {
  try {
    // Preserve the existing email flow when email is supplied. Phone is used
    // only for phone-only requests, which keeps existing clients compatible.
    const isPhoneOtp = !email && Boolean(phone);
    const identifier = isPhoneOtp
      ? phone.trim()
      : email.toLowerCase().trim();

    const user = isPhoneOtp
      ? null
      : await findUserByEmailWithoutPassword(identifier);
    validateOtpRequest(purpose, user, identifier);

    const otp = generateOTP();
    const otpHash = await bcrypt.hash(otp, 10);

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
