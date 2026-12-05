import { getRedisClient } from "../../../config/redis.config.js";
import logger from "../../../config/logger.config.js";

/**
 * Small Redis helpers for the internship module.
 * Everything here is optional: if Redis is off or fails, the caller just does
 * the work without a cache / without a lock.
 */

const PREFIX = "internship:";
const PUBLIC_LIST_VERSION_KEY = `${PREFIX}public-list-version`;
export const PUBLIC_CACHE_TTL_SECONDS = 60;

let testClient = null;
/** Tests only: use a fake Redis. */
export const setCacheClientForTests = (fake) => {
  testClient = fake;
};

const client = () => {
  const redis = testClient || getRedisClient();
  return redis?.isOpen ? redis : null;
};

export const cacheKey = (name, params = {}) => {
  const sorted = Object.keys(params)
    .sort((a, b) => a.localeCompare(b))
    .map((key) => [key, params[key]]);

  return `${PREFIX}${name}:${JSON.stringify(sorted)}`;
};

export const publicListCacheKey = async (params = {}) => {
  const redis = client();
  if (!redis) return null;

  try {
    const version = (await redis.get(PUBLIC_LIST_VERSION_KEY)) || "0";
    return cacheKey("public-list", { ...params, cacheVersion: version });
  } catch (error) {
    logger.warn("Internship public-list cache version read failed", {
      message: error.message,
    });
    return null;
  }
};

export const invalidatePublicListCache = async () => {
  const redis = client();
  if (!redis) return;

  try {
    await redis.incr(PUBLIC_LIST_VERSION_KEY);
  } catch (error) {
    logger.warn("Internship public-list cache invalidation failed", {
      message: error.message,
    });
  }
};

/** Return the cached value, or run `load`, cache it briefly and return it. */
export const cached = async (key, load, ttl = PUBLIC_CACHE_TTL_SECONDS) => {
  const redis = client();

  if (redis) {
    try {
      const hit = await redis.get(key);
      if (hit) return JSON.parse(hit);
    } catch (error) {
      logger.warn("Internship cache read failed", { message: error.message });
    }
  }

  const value = await load();

  if (redis) {
    try {
      await redis.set(key, JSON.stringify(value), { EX: ttl });
    } catch (error) {
      logger.warn("Internship cache write failed", { message: error.message });
    }
  }

  return value;
};

/**
 * Run `task` only if no other server copy is running it right now.
 * Without Redis there is nothing to coordinate, so it just runs.
 * Returns { ran: boolean, result }.
 */
export const withLock = async (name, ttlSeconds, task) => {
  const redis = client();

  if (!redis) return { ran: true, result: await task() };

  const key = `${PREFIX}lock:${name}`;
  let acquired;

  try {
    acquired = await redis.set(key, String(process.pid), { NX: true, EX: ttlSeconds });
  } catch (error) {
    logger.warn("Internship lock failed, running without it", { message: error.message });
    return { ran: true, result: await task() };
  }

  if (!acquired) return { ran: false, result: null };

  // The lock expires by itself, so a crashed copy cannot block the others for long.
  return { ran: true, result: await task() };
};
