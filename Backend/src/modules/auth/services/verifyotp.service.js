import bcrypt from "bcrypt";

import ApiError from "../../../utils/apiError.util.js";
import { OTP_PURPOSE, PURPOSES_TO_PRESERVE_AFTER_VERIFY } from "../../../constants/otp.constant.js";
import { ROLES } from "../../../constants/roles.constant.js";

import { findUserByEmailWithoutPassword } from "../repositories/auth.repository.js";
import User from "../models/user.model.js";

import {
  getOtp,
  incrementOtpAttempts,
  markOtpVerified,
  deleteOtp,
} from "../../../utils/otpRedis.util.js";

const resolveIdentifier = ({ email, phone }) => {
  const isPhoneOtp = !email && Boolean(phone);
  return {
    isPhoneOtp,
    identifier: isPhoneOtp ? phone.trim() : email.toLowerCase().trim(),
  };
};

const validateOtpRecord = (otpRecord) => {
  if (!otpRecord) {
    throw new ApiError(404, "OTP not found or expired");
  }
  if (otpRecord.isVerified) {
    throw new ApiError(400, "OTP already verified");
  }
  if (otpRecord.attempts >= 5) {
    throw new ApiError(400, "Too many attempts. Request new OTP");
  }
};

const verifyOtpCode = async (otp, otpRecord, identifier, purpose) => {
  const isMatch = await bcrypt.compare(otp, otpRecord.otpHash);
  if (isMatch) return;

  await incrementOtpAttempts(identifier, purpose);
  throw new ApiError(400, "Invalid OTP");
};

const updateRegistrationUser = async (identifier, purpose, isPhoneOtp) => {
  if (purpose !== OTP_PURPOSE.REGISTER || isPhoneOtp) return;

  const user = await findUserByEmailWithoutPassword(identifier);
  if (!user) return;

  user.isEmailVerified = true;
  if ([ROLES.STUDENT, ROLES.CANDIDATE].includes(user.role) && !user.studentId) {
    await User.saveStudentAccount(user);
    return;
  }
  await user.save();
};

const cleanupOtp = async (identifier, purpose) => {
  if (!PURPOSES_TO_PRESERVE_AFTER_VERIFY.includes(purpose)) {
    await deleteOtp(identifier, purpose);
  }
};

export const verifyOtpService = async ({ email, phone, otp, purpose }) => {
  const { isPhoneOtp, identifier } = resolveIdentifier({ email, phone });
  const otpRecord = await getOtp(identifier, purpose);

  validateOtpRecord(otpRecord);
  await verifyOtpCode(otp, otpRecord, identifier, purpose);
  await markOtpVerified(identifier, purpose);
  await updateRegistrationUser(identifier, purpose, isPhoneOtp);
  await cleanupOtp(identifier, purpose);

  return {
    message: "OTP verified successfully",
  };
};
