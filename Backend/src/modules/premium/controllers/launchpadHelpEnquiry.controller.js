import STATUS_CODES from "http-status-codes";

import { submitHelpEnquiry } from "../services/launchpadHelpEnquiry.service.js";
import asyncHandler from "../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../utils/apiResponse.util.js";

export const createHelpEnquiryController = asyncHandler(async (req, res) => {
    const enquiry = await submitHelpEnquiry(req.body);

    return res.status(STATUS_CODES.CREATED).json(
        new ApiResponse(
            STATUS_CODES.CREATED,
            enquiry,
            "Help enquiry submitted successfully."
        )
    );
});