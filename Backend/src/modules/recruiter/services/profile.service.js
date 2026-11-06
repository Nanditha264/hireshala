import {
  createRecruiter,
  findRecruiterByUserId,
  updateRecruiterByUserId,
} from "../repositories/recruiter.repository.js";

import ApiError from "../../../utils/apiError.util.js";
import User from "../../auth/models/user.model.js";


/**
 * Get recruiter profile
 */
export const getRecruiterProfile = async (userId) => {
  let recruiter = await findRecruiterByUserId(userId);

  if (!recruiter) {
    const user = await User.findById(userId);
    if (user) {
      recruiter = await createRecruiter({
        userId: user._id,
        firstName: "Recruiter",
        lastName: "User",
        companyName: "Company",
        personalEmail: user.email,
      });
    } else {
      throw new ApiError(
        404,
        "Recruiter profile not found"
      );
    }
  }

  return recruiter;
};


/**
 * Update recruiter profile
 */
export const updateRecruiterProfile = async (
  userId,
  profileData
) => {

  // Find existing recruiter
  const recruiter = await findRecruiterByUserId(userId);

  if (!recruiter) {
    throw new ApiError(
      404,
      "Recruiter profile not found"
    );
  }


  const normalizedData = {
    ...profileData,
    contactNumber: profileData.contactNumber || profileData.contactNo,
    whatsappNumber: profileData.whatsappNumber || profileData.whatsappNo,
    linkedinUrl: profileData.linkedinUrl || profileData.linkedInUrl,
    governmentIdType: profileData.governmentIdType || profileData.idProofType,
    idProofType: profileData.idProofType || profileData.governmentIdType,
    profileCompleted: true,
  };

  const mergedProfile = {
  ...recruiter.toObject(),
  ...normalizedData,
};

const requiredProfileFields = [
  mergedProfile.firstName,
  mergedProfile.lastName,
  mergedProfile.companyName,
];

normalizedData.profileCompleted = requiredProfileFields.every(
  (value) => typeof value === "string" && value.trim().length > 0
);

  // Update existing recruiter
  const updatedRecruiter =
    await updateRecruiterByUserId(
      userId,
      normalizedData
    );

  if (!updatedRecruiter) {
    throw new ApiError(
      500,
      "Failed to update recruiter profile"
    );
  }


  return updatedRecruiter;
};