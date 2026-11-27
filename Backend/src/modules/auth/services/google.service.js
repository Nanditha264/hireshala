import { OAuth2Client } from "google-auth-library";

import {
  findUserByGoogleId,
  findUserByEmail,
  createGoogleUser,
} from "../repositories/auth.repository.js";

import candidateRepository from "../../candidate/repositories/candidate.repository.js";

import {
  generateAccessToken,
  generateRefreshToken,
} from "../../../utils/jwt.util.js";

import ApiError from "../../../utils/apiError.util.js";

import { storeRefreshToken } from "../../../utils/refreshTokenRedis.util.js";
import User from "../models/user.model.js";

import { ROLES } from "../../../constants/roles.constant.js";
import { createWelcomeNotification } from "../../notification/services/welcome-notification.service.js";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleLoginService = async (token) => {
  // Verify Google token

  let ticket;
  try {
    ticket = await client.verifyIdToken({
      idToken: token,

      audience: process.env.GOOGLE_CLIENT_ID,
    });
  } catch (error) {
    throw new ApiError(400, "Invalid Google token");
  }

  const payload = ticket.getPayload();

  const { sub, email, given_name, family_name, name } = payload;

  // Check existing google user

  let user = await findUserByGoogleId(sub);

  // If not found check email

  if (!user) {
    user = await findUserByEmail(email);

    if (user?.provider === "LOCAL") {
      user.googleId = sub;

      await user.save();
    }
  }

  // Create new user
  let isNewUser = false;

  if (!user) {
    isNewUser = true;
    user = await createGoogleUser({
      email,

      googleId: sub,

      provider: "GOOGLE",

      role: ROLES.STUDENT,

      isEmailVerified: true,
    });
  }

  // Create candidate profile if user is new
  let firstName = "";
  let lastName = "";
  
  if (isNewUser) {
    try {
      // Extract firstName and lastName from Google payload
      firstName = given_name || name?.split(" ")[0] || "User";
      lastName = family_name || name?.split(" ").slice(1).join(" ") || firstName;
      
      // Ensure minimum length for validation (minlength: 2)
      if (firstName.length < 2) {
        firstName = firstName + " ";
      }
      if (lastName.length < 2) {
        lastName = firstName;
      }

      // Create candidate profile
      await candidateRepository.createCandidate({
        userId: user._id,
        firstName: firstName,
        lastName: lastName,
        personal: {},
        academics: {
          higherEducation: {},
        },
        experience: {
          hasInternshipExperience: false,
          internshipExperiences: [],
          hasFullTimeExperience: false,
          fullTimeExperiences: [],
        },
        preferences: {},
      });

      await createWelcomeNotification(user, { source: "google-signup", provider: "GOOGLE" });
    } catch (error) {
      // Log the error but don't fail the login
      console.error("Error creating candidate profile:", error);
      throw error; // Re-throw so we know if profile creation really failed
    }
  } else {
    // For existing users, fetch their candidate profile to get firstName/lastName
    try {
      const candidate = await candidateRepository.findCandidateByUserId(user._id);
      if (candidate) {
        firstName = candidate.firstName || "";
        lastName = candidate.lastName || "";
      }
    } catch (error) {
      console.error("Error fetching candidate profile:", error);
    }
  }

  // Generate tokens

  const accessToken = generateAccessToken(user);

  const refreshToken = generateRefreshToken(user);

  await Promise.all([
    storeRefreshToken(user._id.toString(), refreshToken),
    User.updateOne({ _id: user._id }, { $set: { lastLogin: new Date() } }),
  ]);

  return {
    user: {
      id: user._id,

      email: user.email,

      role: user.role,

      provider: user.provider,

      firstName: firstName,

      lastName: lastName,
    },

    accessToken,

    refreshToken,
  };
};
