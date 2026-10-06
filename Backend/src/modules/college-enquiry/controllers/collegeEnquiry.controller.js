import asyncHandler from "../../../utils/asyncHandler.util.js";
import { createCollegeEnquiryService } from "../services/collegeEnquiry.service.js";

export const createCollegeEnquiryController = asyncHandler(async (req, res) => {
  const enquiry = await createCollegeEnquiryService(req.validatedBody);
  res.status(201).json({
    success: true,
    message: "College enquiry submitted successfully.",
    data: { enquiryId: enquiry._id },
  });
});
