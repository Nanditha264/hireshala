// middlewares/visitorId.middleware.js
import { randomUUID } from "crypto";
import env from "../config/env.config.js";

const isProd = env.NODE_ENV === "production";

const visitorId = (req, res, next) => {
  let vid = req.cookies?.vid;

  if (!vid) {
    vid = randomUUID();
    res.cookie("vid", vid, {
      httpOnly: true,
      sameSite: isProd ? "none" : "lax", // "none" needed when frontend and backend are on different domains in prod
      secure: isProd,                    // required whenever sameSite is "none"
      maxAge: 1000 * 60 * 60 * 24 * 365, // 1 year
    });
    req.cookies = req.cookies || {};
    req.cookies.vid = vid; // make it available on this same request, not just the next one
  }

  next();
};

export default visitorId;