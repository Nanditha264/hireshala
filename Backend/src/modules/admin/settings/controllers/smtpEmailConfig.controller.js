import asyncHandler from "../../../../utils/asyncHandler.util.js"; // adjust path
import ApiResponse from "../../../../utils/apiResponse.util.js"; // adjust path
import { getEmailSettings, revealApiKey, sendTestMail } from "../services/smtpEmailConfig.service.js";

export const getEmailSettingsController = asyncHandler(async (req, res) => {

    const result = await getEmailSettings();

    return res.status(200).json(
        new ApiResponse(200, result, "Email settings fetched successfully")
    );

});

export const revealApiKeyController = asyncHandler(async (req, res) => {

    const result = await revealApiKey();

    return res.status(200).json(
        new ApiResponse(200, result, "API key revealed successfully")
    );

});

export const sendTestMailController = asyncHandler(async (req, res) => {
    
    const result = await sendTestMail(req.user.email);

    return res.status(200).json(
        new ApiResponse(200, result, "Test email sent")
    );

});