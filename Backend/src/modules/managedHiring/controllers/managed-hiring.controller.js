import ApiResponse from "../../../utils/apiResponse.util.js";
import asyncHandler from "../../../utils/asyncHandler.util.js";
import { submitManagedHiringRequestService } from "../services/managed-hiring.service.js";

export const submitManagedHiringRequestController = asyncHandler(async (req, res) => {
  const managedHiringRequest = await submitManagedHiringRequestService(req.body);

  const data = {
    id: managedHiringRequest._id,
    status: managedHiringRequest.status,
    createdAt: managedHiringRequest.createdAt
  };

  return res
    .status(201)
    .json(
      new ApiResponse(
        201,
        data,
        "Managed hiring request submitted successfully.",
      ),
    );
});
