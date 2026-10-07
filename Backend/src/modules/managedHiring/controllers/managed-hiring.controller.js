import ApiResponse from "../../../utils/apiResponse.util.js";

import asyncHandler from "../../../utils/asyncHandler.util.js";

import { createManagedHiringService } from "../services/managed-hiring.service.js";

/* -------------------------------------------------------------------------- */
/*                         Create Managed Hiring                              */
/* -------------------------------------------------------------------------- */

export const createManagedHiringController = asyncHandler(async (req, res) => {
  const managedHiring = await createManagedHiringService(req.validatedBody);

  const data = {
    managedHiringId: managedHiring._id,
    status: managedHiring.status,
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
