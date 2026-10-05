import ApiResponse from "../../../utils/apiResponse.util.js";
import asyncHandler from "../../../utils/asyncHandler.util.js";

import { createRecruiterEnquiryService } from "../services/recruiterEnquiry.service.js";

/* -------------------------------------------------------------------------- */
/*                             Temporary Mock Data                            */
/* -------------------------------------------------------------------------- */

// Remove after authentication middleware integration.

const recruiter = {
  id: "6a5e033b0b13db80e4a9c27f",
};

export const createRecruiterEnquiryController = asyncHandler(
  async (req, res) => {
    const enquiry = await createRecruiterEnquiryService(
      req.validatedBody,
      // req.user.id - auth middleware ke baad recruiter id yahan milegi
      recruiter.id,
    );

    return res.status(201).json(
      new ApiResponse(
        201,
        enquiry,
        "Recruiter enquiry submitted successfully.",
      ),
    );
  },
);