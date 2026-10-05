import asyncHandler from "../../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../../utils/apiResponse.util.js"; 
import {
    getAdminProfile,
    updateAdminProfile,
    changeAdminPassword,
    toggleTwoFactor,
} from "../services/profile.service.js";

export const getAdminProfileController = asyncHandler(async (req, res) => {

    const result = await getAdminProfile(req.user.id);

    return res.status(200).json(
        new ApiResponse(200, result, "Admin profile fetched successfully")
    );

});

export const updateAdminProfileController = asyncHandler(async (req, res) => {

    const result = await updateAdminProfile(req.user.id, req.body);

    return res.status(200).json(
        new ApiResponse(200, result, "Admin profile updated successfully")
    );

});

export const changePasswordController = asyncHandler(async (req, res) => {

    const { currentPassword, newPassword } = req.body;

    const result = await changeAdminPassword(req.user.id, currentPassword, newPassword);

    return res.status(200).json(
        new ApiResponse(200, result, "Password changed successfully")
    );

});

export const toggleTwoFactorController = asyncHandler(async (req, res) => {

    const result = await toggleTwoFactor(req.user.id, req.body.enable);

    return res.status(200).json(
        new ApiResponse(200, result, "Two-factor authentication setting updated")
    );

});