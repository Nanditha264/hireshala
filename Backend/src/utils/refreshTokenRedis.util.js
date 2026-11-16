import ApiError from "./apiError.util.js";
import { getRedisClient } from "../config/redis.config.js";
import env from "../config/env.config.js";

const REFRESH_TOKEN_TTL = 7 * 24 * 60 * 60; // 7 days

/**
 * Generate Redis key for a user's refresh token.
 *
 * Example:
 * auth:refresh-token:64f123abc...
 */
const getRefreshTokenKey = (userId) => {
  return `auth:refresh-token:${userId}`;
};

/**
 * Store refresh token in Redis.
 *
 * The actual refresh token is stored as-is here
 * to preserve the current application's behavior.
 */
export const storeRefreshToken = async (
  userId,
  refreshToken,
) => {
  const redis = getRedisClient();

  if (!redis?.isOpen) {
    if (!env.REDIS_ENABLED) {
      return true;
    }
    throw new ApiError(
      503,
      "Redis service is unavailable",
    );
  }

  const key = getRefreshTokenKey(userId);

  await redis.set(key, refreshToken, {
    EX: REFRESH_TOKEN_TTL,
  });

  return true;
};

/**
 * Get refresh token from Redis.
 */
export const getRefreshToken = async (userId) => {
  const redis = getRedisClient();

  if (!redis?.isOpen) {
    if (!env.REDIS_ENABLED) {
      return null;
    }
    throw new ApiError(
      503,
      "Redis service is unavailable",
    );
  }

  const key = getRefreshTokenKey(userId);

  return await redis.get(key);
};

/**
 * Delete refresh token from Redis.
 */
export const deleteRefreshToken = async (userId) => {
  const redis = getRedisClient();

  if (!redis?.isOpen) {
    if (!env.REDIS_ENABLED) {
      return true;
    }
    throw new ApiError(
      503,
      "Redis service is unavailable",
    );
  }

  const key = getRefreshTokenKey(userId);

  await redis.del(key);

  return true;
};

/**
 * Check whether a refresh token exists
 * and matches the supplied token.
 */
export const isRefreshTokenValid = async (
  userId,
  refreshToken,
) => {
  const storedToken = await getRefreshToken(userId);

  if (!storedToken) {
    return false;
  }

  return storedToken === refreshToken;
};

/**
 * Get remaining refresh-token TTL.
 */
export const getRefreshTokenTtl = async (userId) => {
  const redis = getRedisClient();

  if (!redis?.isOpen) {
    if (!env.REDIS_ENABLED) {
      return true;
    }
    throw new ApiError(
      503,
      "Redis service is unavailable",
    );
  }

  const key = getRefreshTokenKey(userId);

  return await redis.ttl(key);
};

export { REFRESH_TOKEN_TTL };