import env from "../config/env.config.js";
import ApiError from "../utils/apiError.util.js";

const toOrigin = (value) => {
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
};

const configuredFrontendUrl =
  process.env.FRONTEND_URL ||
  (env.NODE_ENV === "production" ? "" : env.FRONTEND_URL || "http://localhost:5173");
const productionFrontendOrigins = [
  "https://hireshala.com",
  "https://www.hireshala.com",
];
const configuredApiUrl =
  process.env.API_BASE_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  (env.NODE_ENV === "production" ? "" : env.API_BASE_URL || "http://localhost:5001");

const defaultDevOrigins = [
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:5000",
  "http://127.0.0.1:5000",
  "http://localhost:5001",
  "http://127.0.0.1:5001",
  "http://localhost:5002",
  "http://127.0.0.1:5002",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174",
  "http://localhost:5175",
  "http://127.0.0.1:5175",
];

const allowedOrigins = new Set(
  [
    ...(configuredFrontendUrl ? configuredFrontendUrl.split(",").map(toOrigin) : []),
    ...productionFrontendOrigins.map(toOrigin),
    toOrigin(configuredApiUrl),
    ...defaultDevOrigins,
  ].filter(Boolean),
);

export const isTrustedOrigin = (origin) => {
  if (!origin) return false;
  const parsed = toOrigin(origin) || origin;
  if (allowedOrigins.has(parsed)) return true;

  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(parsed)) {
    return true;
  }

  return false;
};

export const corsSecurityOptions = {
  origin(origin, callback) {
    if (!origin) return callback(null, true);
    return callback(null, isTrustedOrigin(origin) ? origin : false);
  },
  credentials: true,
};

const safeMethods = new Set(["GET", "HEAD", "OPTIONS"]);

// Require a trusted browser origin when a state-changing request uses auth cookies.
export const protectCookieAuthenticatedRequests = (req, _res, next) => {
  // Public auth routes (e.g. /api/v1/auth/google, /login) do not require cookie CSRF validation
  if (req.originalUrl?.includes("/auth/") || req.path?.includes("/auth/")) {
    return next();
  }

  const usesAuthCookie = Boolean(req.cookies?.accessToken || req.cookies?.refreshToken);
  if (safeMethods.has(req.method) || !usesAuthCookie) return next();

  // If explicit Bearer token is provided, bypass CSRF cookie check
  if (req.headers?.authorization) {
    return next();
  }

  const reqOrigin =
    req.get?.("origin") ||
    req.headers?.origin ||
    (req.get?.("referer") || req.headers?.referer ? toOrigin(req.get?.("referer") || req.headers?.referer) : null);

  if (!reqOrigin || !isTrustedOrigin(reqOrigin)) {
    return next(
      new ApiError(403, "Untrusted request origin.", "CSRF_ORIGIN_NOT_ALLOWED"),
    );
  }

  next();
};
