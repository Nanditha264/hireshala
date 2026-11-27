 import {
  findUserByEmail,
} from "../repositories/auth.repository.js";

import {
  generateAccessToken,
  generateRefreshToken,
} from "../../../utils/jwt.util.js";

import ApiError from "../../../utils/apiError.util.js";
import geoip from "geoip-lite";
import { UAParser } from "ua-parser-js";
import Session from "../../admin/settings/models/session.model.js";
import crypto from "node:crypto";
import ROLES from "../../../constants/roles.constant.js";
import Recruiter from "../../recruiter/models/recruiter.model.js";
import { isManagedHiringRecruiter } from "../../recruiter/services/managedHiringLimits.service.js";

import { storeRefreshToken } from "../../../utils/refreshTokenRedis.util.js";
import User from "../models/user.model.js";
import { getAccessBlockMessage } from "../../admin/recruiter-management/services/recruiter-access.service.js";

export const loginUser = async (data, requestMeta = {}) => {
  const { email, password } = data;

  const { ipAddress, userAgent } = requestMeta;

  let session = null;

  // ==========================================
  // Normalize Email
  // ==========================================

  const normalizedEmail = email.toLowerCase().trim();

  // ==========================================
  // Find User
  // ==========================================

  const user = await findUserByEmail(normalizedEmail);

  if (!user) {
    throw new ApiError(
      401,
      "Invalid email or password",
    );
  }

  // ==========================================
  // Check Account Active
  // ==========================================

  if (!user.isActive) {
    // A recruiter closed by an admin is told why; anyone else gets the plain message.
    throw new ApiError(
      403,
      (await getAccessBlockMessage(user._id)) || "Account is disabled",
    );
  }

  // ==========================================
  // Check Email Verification
  // ==========================================

  if (!user.isEmailVerified) {
    throw new ApiError(
      403,
      "Please verify your email first",
    );
  }

  // ==========================================
  // Check Login Provider
  // ==========================================

  if (user.provider !== "LOCAL") {
    throw new ApiError(
      400,
      "Please login using Google",
    );
  }

  // ==========================================
  // Compare Password
  // ==========================================

  const isPasswordMatch =
    await user.comparePassword(password);

  if (!isPasswordMatch) {
    throw new ApiError(
      401,
      "Invalid email or password",
    );
  }

  // ==========================================
  // ADMIN / SUB-ADMIN SESSION
  // ==========================================
  //
  // Admin and Sub-admin continue using
  // MongoDB Session model.
  //
  // DO NOT move this part to Redis.
  // ==========================================

  if (
    user.role === ROLES.ADMIN ||
    user.role === ROLES.SUB_ADMIN
  ) {
    // ------------------------------------------
    // Get IP / Location information
    // ------------------------------------------

    const geo = ipAddress
      ? geoip.lookup(ipAddress)
      : null;

    // ------------------------------------------
    // Get device/browser information
    // ------------------------------------------

    const ua = new UAParser(
      userAgent || "",
    ).getResult();

    // ------------------------------------------
    // Create MongoDB Session
    // ------------------------------------------

    session = await Session.create({
      userId: user._id,

      userType: user.role,

      deviceName:
        ua.device.model ||
        `${ua.os.name || "Unknown"} Device`,

      browser:
        `${ua.browser.name || "Unknown"} ${
          ua.browser.version || ""
        }`.trim(),

      os:
        `${ua.os.name || "Unknown"} ${
          ua.os.version || ""
        }`.trim(),

      ipAddress:
        ipAddress || "Unknown",

      location: {
        city:
          geo?.city || "Unknown",

        country:
          geo?.country || "Unknown",
      },

      isActive: true,

      lastActivityAt: new Date(),

      expiresAt: new Date(
        Date.now() +
          7 * 24 * 60 * 60 * 1000,
      ),
    });
  }

  // ==========================================
  // Generate JWT Tokens
  // ==========================================

  const accessToken =
    generateAccessToken(
      user,
      session?._id,
    );

  const refreshToken =
    generateRefreshToken(
      user,
      session?._id,
    );

  // ==========================================
  // STORE REFRESH TOKEN
  // ==========================================
  //
  // Admin/Sub-admin:
  //     MongoDB Session
  //
  // Recruiter/Candidate/Student:
  //     Redis
  // ==========================================

  if (session) {
    // ------------------------------------------
    // ADMIN / SUB-ADMIN
    // ------------------------------------------
    // Keep existing MongoDB behavior.
    // Store HASH, not raw refresh token.
    // ------------------------------------------

    session.refreshTokenHash =
      crypto
        .createHash("sha256")
        .update(refreshToken)
        .digest("hex");

    await session.save();

    console.log(
      "Refresh token stored in MongoDB Session for:",
      user._id.toString(),
    );
  } else {
    // ------------------------------------------
    // RECRUITER / CANDIDATE / STUDENT
    // ------------------------------------------
    // Store refresh token in Redis.
    // ------------------------------------------

    await storeRefreshToken(
      user._id.toString(),
      refreshToken,
    );

    console.log(
      "Refresh token stored in Redis for:",
      user._id.toString(),
    );
  }

  await User.updateOne({ _id: user._id }, { $set: { lastLogin: new Date() } });

  // ==========================================
  // Return Login Response
  // ==========================================

  const userResponse = {
    id: user._id,
    email: user.email,
    role: user.role,
    isEmailVerified: user.isEmailVerified,
    isActive: user.isActive,
  };

  if (user.role === ROLES.RECRUITER) {
    const recruiter = await Recruiter.findOne({
      $or: [{ userId: user._id }, { personalEmail: normalizedEmail }],
    }).lean();

    const isManaged = isManagedHiringRecruiter(recruiter, normalizedEmail);

    if (isManaged) {
      if (recruiter?.accountStatus === "rejected") {
        throw new ApiError(403, "Account is disabled. Please contact the administrator.");
      }
      if (recruiter?.portalExpiry) {
        const expiryDate = new Date(recruiter.portalExpiry);
        if (!Number.isNaN(expiryDate.getTime()) && expiryDate <= new Date()) {
          throw new ApiError(
            403,
            "Managed Hiring portal access has expired. Please contact the administrator."
          );
        }
      }

      userResponse.isManagedHiring = true;
      userResponse.isAdminManaged = true;
      userResponse.portalMode = "managed_hiring";
      userResponse.managedHiringHrId = recruiter?.managedHiringHrId;
      userResponse.jobPostingLimit = recruiter?.jobPostingLimit ?? 25;
    }
  }

  return {
    user: userResponse,
    accessToken,
    refreshToken,
  };
};