import express from "express";
import { authMiddleware } from "../../../middlewares/auth.middleware.js";
import { adminMiddleware } from "../../../middlewares/admin.middleware.js";
import ApiResponse from "../../../utils/apiResponse.util.js";
import asyncHandler from "../../../utils/asyncHandler.util.js";
import {
  validateCreateInternshipProfile,
  validateUpdateInternshipProfile,
  validateInternshipProfileParams,
  validateInternshipProfileQuery,
} from "./internship-profiles.validation.js";

/** The same four endpoints for any program's profiles. */
export const buildProfilesRouter = ({ list, create, update, remove }, noun) => {
  const router = express.Router();
  router.use(authMiddleware, adminMiddleware);

  router.get(
    "/",
    validateInternshipProfileQuery,
    asyncHandler(async (req, res) =>
      res.status(200).json(new ApiResponse(200, await list(req.validatedQuery), `${noun} profiles fetched successfully.`))
    )
  );

  router.post(
    "/",
    validateCreateInternshipProfile,
    asyncHandler(async (req, res) =>
      res.status(201).json(new ApiResponse(201, await create(req.validatedBody), `${noun} profile created successfully.`))
    )
  );

  router.patch(
    "/:profileId",
    validateInternshipProfileParams,
    validateUpdateInternshipProfile,
    asyncHandler(async (req, res) =>
      res
        .status(200)
        .json(new ApiResponse(200, await update(req.validatedParams.profileId, req.validatedBody), `${noun} profile updated successfully.`))
    )
  );

  router.delete(
    "/:profileId",
    validateInternshipProfileParams,
    asyncHandler(async (req, res) => {
      await remove(req.validatedParams.profileId);
      return res.status(200).json(new ApiResponse(200, null, `${noun} profile deleted successfully.`));
    })
  );

  return router;
};
