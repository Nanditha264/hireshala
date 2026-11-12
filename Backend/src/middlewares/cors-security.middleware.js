import env from "../config/env.config.js";
import ApiError from "../utils/apiError.util.js";

const toOrigin = (value) => {
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
};

const configuredFrontendUrl =
  process.env.FRONTEND_URL ||
  (env.NODE_ENV === "production" ? "" : env.FRONTEND_URL);
const configuredApiUrl =
  process.env.API_BASE_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  (env.NODE_ENV === "production" ? "" : env.API_BASE_URL);

const allowedOrigins = new Set(
  [
    ...configuredFrontendUrl.split(",").map(toOrigin),
    toOrigin(configuredApiUrl),
    ...(env.NODE_ENV === "development"
      ? [
          "http://localhost:5000",
          "http://127.0.0.1:5000",
          "http://localhost:5173",
          "http://127.0.0.1:5173",
        ]
      : []),
  ].filter(Boolean),
);

export const isTrustedOrigin = (origin) => allowedOrigins.has(origin);

export const corsSecurityOptions = {
  origin(origin, callback) {
    if (!origin) return callback(null, false);
    return callback(null, isTrustedOrigin(origin) ? origin : false);
  },
  credentials: true,
};

const safeMethods = new Set(["GET", "HEAD", "OPTIONS"]);

// Require a trusted browser origin when a state-changing request uses auth cookies.
export const protectCookieAuthenticatedRequests = (req, _res, next) => {
  const usesAuthCookie = Boolean(req.cookies?.accessToken || req.cookies?.refreshToken);
  if (safeMethods.has(req.method) || !usesAuthCookie) return next();

  if (!isTrustedOrigin(req.get("origin"))) {
    return next(
      new ApiError(403, "Untrusted request origin.", "CSRF_ORIGIN_NOT_ALLOWED"),
    );
  }

  next();
};
