import ApiError from "./apiError.util.js";
import { getRedisClient } from "../config/redis.config.js";
import { OTP_PURPOSE } from "../constants/otp.constant.js";

const OTP_TTL = 5 * 60; // 5 minutes for other OTP purposes
const REGISTER_OTP_TTL = 10 * 60; // 10 minutes for registration
const MAX_OTP_ATTEMPTS = 5;

/**
 * Generate a unique Redis key for an OTP.
 *
 * Example:
 * otp:REGISTER:user@gmail.com
 */
const getOtpKey = (email, purpose) => {
  return `otp:${purpose}:${email.toLowerCase().trim()}`;
};

/**
 * Store OTP data in Redis with a purpose-specific TTL.
 */
export const storeOtp = async ({
  email,
  purpose,
  otpHash,
  attempts = 0,
  isVerified = false,
}) => {
  const redis = getRedisClient();

  if (!redis?.isOpen) {
    throw new ApiError(503, "Redis service is unavailable");
  }

  const key = getOtpKey(email, purpose);

  const otpData = {
    otpHash,
    attempts,
    isVerified,
  };

  await redis.set(key, JSON.stringify(otpData), {
    EX: purpose === OTP_PURPOSE.REGISTER ? REGISTER_OTP_TTL : OTP_TTL,
  });

  return true;
};

/**
 * Get OTP data from Redis.
 *
 * Returns null if OTP does not exist
 * or has already expired.
 */
export const getOtp = async (email, purpose) => {
  const redis = getRedisClient();

  if (!redis?.isOpen) {
    throw new ApiError(503, "Redis service is unavailable");
  }

  const key = getOtpKey(email, purpose);

  const otpData = await redis.get(key);

  if (!otpData) {
    return null;
  }

  return JSON.parse(otpData);
};

/**
 * Update OTP data while preserving
 * the remaining Redis TTL.
 */
export const updateOtp = async (
  email,
  purpose,
  data,
) => {
  const redis = getRedisClient();

  if (!redis?.isOpen) {
    throw new ApiError(503, "Redis service is unavailable");
  }

  const key = getOtpKey(email, purpose);

  const existingData = await redis.get(key);

  if (!existingData) {
    return null;
  }

  const otpData = {
    ...JSON.parse(existingData),
    ...data,
  };

  const ttl = await redis.ttl(key);

  if (ttl <= 0) {
    return null;
  }

  await redis.set(key, JSON.stringify(otpData), {
    EX: ttl,
  });

  return otpData;
};

/**
 * Increment OTP failed-attempt counter.
 */
export const incrementOtpAttempts = async (
  email,
  purpose,
) => {
  const otpData = await getOtp(email, purpose);

  if (!otpData) {
    return null;
  }

  const attempts = otpData.attempts + 1;

  return await updateOtp(
    email,
    purpose,
    {
      attempts,
    },
  );
};

/**
 * Check whether maximum OTP attempts
 * have been reached.
 */
export const hasExceededOtpAttempts = async (
  email,
  purpose,
) => {
  const otpData = await getOtp(email, purpose);

  if (!otpData) {
    return false;
  }

  return otpData.attempts >= MAX_OTP_ATTEMPTS;
};

/**
 * Mark OTP as verified.
 */
export const markOtpVerified = async (
  email,
  purpose,
) => {
  return await updateOtp(
    email,
    purpose,
    {
      isVerified: true,
    },
  );
};

/**
 * Delete OTP from Redis.
 */
export const deleteOtp = async (
  email,
  purpose,
) => {
  const redis = getRedisClient();

  if (!redis?.isOpen) {
    throw new ApiError(503, "Redis service is unavailable");
  }

  const key = getOtpKey(email, purpose);

  await redis.del(key);

  return true;
};

export const consumeVerifiedOtps = async (emailPurposePairs) => {
  const redis = getRedisClient();

  if (!redis?.isOpen) {
    throw new ApiError(503, "Redis service is unavailable");
  }

  const keys = emailPurposePairs.map(({ email, purpose }) =>
    getOtpKey(email, purpose)
  );
  const result = await redis.eval(
    `
      for _, key in ipairs(KEYS) do
        local value = redis.call("GET", key)
        if not value then
          return 0
        end
        local ok, otpData = pcall(cjson.decode, value)
        if not ok or not otpData.isVerified then
          return 0
        end
      end
      redis.call("DEL", unpack(KEYS))
      return 1
    `,
    { keys, arguments: [] }
  );

  return result === 1;
};

/**
 * Get remaining OTP TTL in seconds.
 */
export const getOtpTtl = async (
  email,
  purpose,
) => {
  const redis = getRedisClient();

  if (!redis?.isOpen) {
    throw new ApiError(503, "Redis service is unavailable");
  }

  const key = getOtpKey(email, purpose);

  return await redis.ttl(key);
};

export { OTP_TTL, MAX_OTP_ATTEMPTS };
