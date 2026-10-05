import asyncHandler from "../../../../utils/asyncHandler.util.js"; // adjust path to match your project
import ApiResponse from "../../../../utils/apiResponse.util.js"; // adjust path to match your project
import AdminProfile from "../models/adminProfile.model.js"; // adjust path to match your project
import { getGeneralSettings, updateGeneralSettings } from "../services/platformSettingsGeneral.service.js";

export const getGeneralSettingsController = asyncHandler(async (req, res) => {

    const result = await getGeneralSettings();

    return res.status(200).json(
        new ApiResponse(200, result, "General settings fetched successfully")
    );

});

export const updateGeneralSettingsController = asyncHandler(async (req, res) => {

    // AdminProfile lookup — needed since authMiddleware only attaches
    // { id, email, role, sessionId } to req.user, not the AdminProfile._id directly
    const adminProfile = await AdminProfile.findOne({ userId: req.user.id });

    const result = await updateGeneralSettings(req.body, adminProfile?._id || null);

    return res.status(200).json(
        new ApiResponse(200, result, "General settings updated successfully")
    );

});