import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";
process.env.REDIS_ENABLED = "false";
process.env.REDIS_URL = "redis://localhost:6379";

const redisConfig = await import("../src/config/redis.config.js");
const { default: env } = await import("../src/config/env.config.js");

test("Redis env config is disabled by default in tests", () => {
  assert.equal(env.REDIS_ENABLED, false);
  assert.equal(env.REDIS_URL, "redis://localhost:6379");
  assert.equal(redisConfig.isRedisEnabled, false);
});

test("Redis connection is skipped when disabled", async () => {
  const client = await redisConfig.connectRedis({ serviceLogger: { warn: () => {} } });

  assert.equal(client, null);
  assert.equal(redisConfig.getRedisClient(), null);
});

test("Redis client factory is available", () => {
  assert.equal(typeof redisConfig.createRedisClient, "function");
});

