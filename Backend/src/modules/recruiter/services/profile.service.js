import {
  findRecruiterByUserId,
  updateRecruiterByUserId,
} from "../repositories/recruiter.repository.js";

import ApiError from "../../../utils/apiError.util.js";


/**
 * Get recruiter profile
 */
export const getRecruiterProfile = async (userId) => {
  const recruiter = await findRecruiterByUserId(userId);

  if (!recruiter) {
    throw new ApiError(
      404,
      "Recruiter profile not found"
    );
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


  // Update existing recruiter
  const updatedRecruiter =
    await updateRecruiterByUserId(
      userId,
      {
        ...profileData,
        profileCompleted: true,
      }
    );


  if (!updatedRecruiter) {
    throw new ApiError(
      500,
      "Failed to update recruiter profile"
    );
  }


  return updatedRecruiter;
};