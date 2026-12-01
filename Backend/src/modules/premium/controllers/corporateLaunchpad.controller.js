import asyncHandler from "../../../utils/asyncHandler.util.js";
import ApiResponse from "../../../utils/apiResponse.util.js";
import corporateLaunchpadService from "../services/corporateLaunchpad.service.js";

const getCorporateLaunchpadApplication = asyncHandler(
  async (req, res) => {
    const application =
      await corporateLaunchpadService.getCorporateLaunchpadApplication(
        req.user.id,
      );

    return res.status(200).json(
      new ApiResponse(
        200,
        application,
        "Corporate Launchpad application fetched successfully.",
      ),
    );
  },
);

const getCorporateLaunchpadStatus = asyncHandler(async (req, res) => {
  const status = await corporateLaunchpadService.getCorporateLaunchpadStatus(
    req.user.id,
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      status,
      "Corporate Launchpad status fetched successfully.",
    ),
  );
});

const updateCorporateLaunchpadApplication = asyncHandler(
  async (req, res) => {
    const userId = req.user.id;

    const { action, ...data } = req.body;

    const application =
      await corporateLaunchpadService.updateCorporateLaunchpadApplication(
        userId,
        action,
        data,
      );

    const message =
      action === "SUBMIT"
        ? "Corporate Launchpad application submitted successfully."
        : "Corporate Launchpad application saved as draft successfully.";

    return res.status(200).json(
      new ApiResponse(
        200,
        application,
        message,
      ),
    );
  },
);

const updatePersonalInformation = asyncHandler(
  async (req, res) => {
    const userId = req.user.id;

    const result =
      await corporateLaunchpadService.updatePersonalInformation(
        userId,
        req.body,
      );

    return res.status(200).json(
      new ApiResponse(
        200,
        result,
        "Personal information updated successfully.",
      ),
    );
  },
);

export default {
  getCorporateLaunchpadApplication,
  getCorporateLaunchpadStatus,
  updateCorporateLaunchpadApplication,
  updatePersonalInformation,
};