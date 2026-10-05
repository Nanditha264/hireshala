import ApiResponse from "../../../utils/apiResponse.util.js";
import asyncHandler from "../../../utils/asyncHandler.util.js";
import {
  getEmailPreferencesService,
  updateEmailPreferencesService,
} from "../services/email-preference.service.js";

export const getEmailPreferencesController = asyncHandler(async (req, res) => {
  const preferences = await getEmailPreferencesService(req.user.id);

  return res.status(200).json(
    new ApiResponse(200, preferences, "Email preferences fetched successfully."),
  );
});

export const updateEmailPreferencesController = asyncHandler(async (req, res) => {
  const preferences = await updateEmailPreferencesService(
    req.user.id,
    req.validatedBody,
  );

  return res.status(200).json(
    new ApiResponse(200, preferences, "Email preferences updated successfully."),
  );
});
