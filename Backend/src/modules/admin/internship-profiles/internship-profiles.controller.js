import * as service from "./internship-profiles.service.js";
import ApiResponse from "../../../utils/apiResponse.util.js";
import asyncHandler from "../../../utils/asyncHandler.util.js";

export const listController = asyncHandler(async (req, res) => {
  const profiles = await service.listInternshipProfiles(req.validatedQuery);
  return res.status(200).json(new ApiResponse(200, profiles, "Internship profiles fetched successfully."));
});

export const createController = asyncHandler(async (req, res) => {
  const profile = await service.createInternshipProfile(req.validatedBody);
  return res.status(201).json(new ApiResponse(201, profile, "Internship profile created successfully."));
});

export const updateController = asyncHandler(async (req, res) => {
  const profile = await service.updateInternshipProfile(req.validatedParams.profileId, req.validatedBody);
  return res.status(200).json(new ApiResponse(200, profile, "Internship profile updated successfully."));
});

export const deleteController = asyncHandler(async (req, res) => {
  await service.deleteInternshipProfile(req.validatedParams.profileId);
  return res.status(200).json(new ApiResponse(200, null, "Internship profile deleted successfully."));
});
