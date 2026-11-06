import ApiError from "../../../utils/apiError.util.js";

/**
 * Per-IP limiter for the PUBLIC internship routes only (fixed window, kept in
 * memory of this server copy). The shared rate-limiter file is still empty; when
 * it is implemented the team can swap this out for it.
 */
export const internshipRateLimit = ({ windowMs = 60_000, max = 120 } = {}) => {
  const hits = new Map();

  const timer = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits) if (entry.resetAt <= now) hits.delete(key);
  }, windowMs);
  timer.unref?.();

  return (req, res, next) => {
    const now = Date.now();
    const key = req.ip || req.socket?.remoteAddress || "unknown";
    let entry = hits.get(key);

    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      hits.set(key, entry);
    }

    entry.count += 1;
    res.setHeader("X-RateLimit-Limit", String(max));
    res.setHeader("X-RateLimit-Remaining", String(Math.max(0, max - entry.count)));

    if (entry.count > max) {
      res.setHeader("Retry-After", String(Math.ceil((entry.resetAt - now) / 1000)));
      return next(
        new ApiError(429, "Too many requests. Please try again shortly.", "RATE_LIMITED"),
      );
    }

    next();
  };
};
