import asyncHandler from "../../../../utils/asyncHandler.util.js";
import { getSubAdminSessions, revokeSubAdminSession } from "../services/security.service.js";
import ApiResponse from "../../../../utils/apiResponse.util.js";

export const getSubAdminSessionsController = asyncHandler(async (req, res) => {

    const result = await getSubAdminSessions();

    return res.status(200).json(
        new ApiResponse(200, result, "Sub-admin sessions fetched successfully")
    );

});

export const revokeSubAdminSessionController = asyncHandler(async (req, res) => {

    const { sessionId } = req.params;

    const result = await revokeSubAdminSession(sessionId);

    return res.status(200).json(
        new ApiResponse(200, result, "Sub-admin session revoked successfully")
    );

});
