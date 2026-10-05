import User from "../../auth/models/user.model.js";
import candidateRepository from "../repositories/candidate.repository.js";
import ApiError from "../../../utils/apiError.util.js";
import { calculateProfileCompletion } from "../helper/profileCompletion.helper.js";
import {
  deleteFromCloudinary,
  normalizeUploadedFile,
} from "../../../services/upload.service.js";
import { createWelcomeNotification } from "../../notification/services/welcome-notification.service.js";

// Register Candidate
const registerCandidate = async (data) => {
  const { firstName, lastName, email, password } = data;

  const existingUser = await User.findOne({
    email,
  });

  if (existingUser) {
    // If user exists but doesn't have a candidate profile, allow registration
    // (they may have started OTP flow but never completed)
    const candidateProfile = await candidateRepository.findCandidateByUserId(
      existingUser._id,
    );

    if (candidateProfile) {
      throw new ApiError(409, "Email already exists");
    }

    // User exists but has no profile - update their details instead of creating new
    existingUser.password = password;
    await existingUser.save();

    const candidate = await candidateRepository.createCandidate({
      userId: existingUser._id,

      firstName,

      lastName,
    });

    await createWelcomeNotification(existingUser, { source: "candidate-signup" });

    return {
      user: {
        id: existingUser._id,
        email: existingUser.email,
        role: existingUser.role,
        isEmailVerified: existingUser.isEmailVerified,
        isActive: existingUser.isActive,
      },

      candidate,
    };
  }

  const createdUser = await User.create({
    email,

    password,

    role: "candidate",

    isEmailVerified: true,
  });

  const candidate = await candidateRepository.createCandidate({
    userId: createdUser._id,

    firstName,

    lastName,
  });

  await createWelcomeNotification(createdUser, { source: "candidate-signup" });

  return {
    user: {
      id: createdUser._id,
      email: createdUser.email,
      role: createdUser.role,
      isEmailVerified: createdUser.isEmailVerified,
      isActive: createdUser.isActive,
    },

    candidate,
  };
};

// Get Profile
const getCandidateProfile = async (userId) => {
  const candidate = await candidateRepository.getProfile(userId);

  if (!candidate) {
    throw new ApiError(404, "Candidate profile not found");
  }

  return candidate;
};

// Update Profile Section

export const updateCandidateSection = async (userId, section, data) => {
  let profile = await candidateRepository.getProfile(userId);
  if (!profile) {
    throw new ApiError(404, "Candidate profile not found");
  }

  // Personal section business logic
 // Experience section business logic
if (section === "experience") {
  if (data.hasInternshipExperience === false) {
    data.internshipExperiences = [];
  }

  if (data.hasFullTimeExperience === false) {
    data.fullTimeExperiences = [];
  }

  // Convert ISO date strings to Date objects for internships
  if (data.internshipExperiences && Array.isArray(data.internshipExperiences)) {
    data.internshipExperiences = data.internshipExperiences.map(exp => ({
      ...exp,
      startDate: exp.startDate ? new Date(exp.startDate) : null,
      endDate: exp.endDate ? new Date(exp.endDate) : null,
    }));
  }

  // Convert ISO date strings to Date objects for full-time experiences
  if (data.fullTimeExperiences && Array.isArray(data.fullTimeExperiences)) {
    data.fullTimeExperiences = data.fullTimeExperiences.map(exp => ({
      ...exp,
      startDate: exp.startDate ? new Date(exp.startDate) : null,
      endDate: exp.endDate ? new Date(exp.endDate) : null,
    }));
  }
}

  // Experience section business logic
  if (section === "experience" && data.hasExperience === false) {
    data.experiences = [];
  }

  // Update profile
  profile = await candidateRepository.updateSection(userId, section, data);

  if (!profile) {
    throw new ApiError(404, "Candidate profile not found");
  }

  // Recalculate profile completion
  const completion = calculateProfileCompletion(profile);

  return await candidateRepository.updateProfileStatus(
    userId,
    completion.percentage,
    completion.incomplete.length === 0,
  );
};

// Upload Resume
const uploadCandidateResume = async (userId, file) => {
  // Enhanced error handling with logging
  if (!file) {
    console.error("[uploadCandidateResume] No file received from request");
    throw new ApiError(400, "Resume file is required");
  }

  console.log("[uploadCandidateResume] File received:", {
    fieldname: file.fieldname,
    originalname: file.originalname,
    encoding: file.encoding,
    mimetype: file.mimetype,
    size: file.size,
    hasBuffer: !!file.buffer,
    hasPath: !!file.path,
    hasSecureUrl: !!file.secure_url,
    hasPublicId: !!file.public_id,
  });

  const profile = await candidateRepository.getProfile(userId);

  if (!profile) {
    throw new ApiError(404, "Candidate profile not found");
  }

  let resume;
  try {
    resume = await normalizeUploadedFile(file);
    console.log("[uploadCandidateResume] File normalized:", resume);
  } catch (error) {
    console.error("[uploadCandidateResume] Error normalizing file:", error);
    throw new ApiError(400, `File upload failed: ${error.message}`);
  }

  if (!resume) {
    throw new ApiError(400, "Failed to process resume file");
  }

  profile.resume = resume;

  const completion = calculateProfileCompletion(profile);

  profile.profileCompletionPercentage = completion.percentage;

  profile.profileCompleted = completion.incomplete.length === 0;

  try {
    await profile.save();
    console.log("[uploadCandidateResume] Profile saved successfully");
  } catch (error) {
    console.error("[uploadCandidateResume] Error saving profile:", error);
    throw new ApiError(500, `Failed to save profile: ${error.message}`);
  }

  return profile;
};

// Delete Resume
const deleteCandidateResume = async (userId) => {
  const profile = await candidateRepository.getProfile(userId);

  if (!profile) {
    throw new ApiError(404, "Candidate profile not found");
  }

  const resume = profile.resume;

  if (!resume) {
    throw new ApiError(404, "No resume found");
  }

  if (resume.publicId) {
    const fileType = resume.fileType || "";
    let resourceType = "raw";

    if (fileType.startsWith("image/")) {
      resourceType = "image";
    } else if (fileType.startsWith("video/")) {
      resourceType = "video";
    }

    await deleteFromCloudinary(resume.publicId, {
      resource_type: resourceType,
    });
  }

  profile.resume = null;

  const completion = calculateProfileCompletion(profile);
  profile.profileCompletionPercentage = completion.percentage;
  profile.profileCompleted = completion.incomplete.length === 0;

  await profile.save();

  return profile;
};

// Candidate Dashboard
const getCandidateDashboard = async (userId) => {
  const profile = await candidateRepository.getDashboardData(userId);

  if (!profile) {
    throw new ApiError(404, "Candidate profile not found");
  }

  const completion = calculateProfileCompletion(profile);

  return {
    profileCompletionPercentage: completion.percentage,

    profileCompleted: completion.incomplete.length === 0,

    sections: {
      completed: completion.completed,

      incomplete: completion.incomplete,
    },
  };
};

export default {
  registerCandidate,

  getCandidateProfile,

  updateCandidateSection,

  uploadCandidateResume,

  deleteCandidateResume,

  getCandidateDashboard,
};
