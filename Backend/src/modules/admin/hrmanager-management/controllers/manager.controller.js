
import managerService from "../services/manager.service.js";

import ApiResponse from "../../../../utils/apiResponse.util.js";
import asyncHandler from "../../../../utils/asyncHandler.util.js";

export const createManager = asyncHandler(
  async (req, res) => {
    const manager = await managerService.createManager(
      req.body,
    );

    return res.status(201).json(
      new ApiResponse(
        201,
        manager,
        "Manager account created successfully"
      )
    );
  }
);
