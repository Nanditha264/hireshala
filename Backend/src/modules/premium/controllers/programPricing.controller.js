
import PricingModel, {
  PRICING_KEYS,
} from "../../admin/content-management/models/pricing-model.model.js";

import ApiResponse from "../../../utils/apiResponse.util.js";
import asyncHandler from "../../../utils/asyncHandler.util.js";

export const getProgramPricingController = asyncHandler(
  async (req, res) => {
    const programs = await PricingModel.find({
      key: {
        $in: [
          PRICING_KEYS.INTERNSHIP_PROGRAM,
          PRICING_KEYS.CAREER_LAUNCHPAD,
        ],
      },
    })
      .select(
        "key name description price currency selectionTimeline programDuration registrationCharge candidateWaitlist deploymentCommitment features isActive disabledDescription"
      )
      .lean();

    const programOrder = {
      [PRICING_KEYS.INTERNSHIP_PROGRAM]: 1,
      [PRICING_KEYS.CAREER_LAUNCHPAD]: 2,
    };

    programs.sort(
      (a, b) => programOrder[a.key] - programOrder[b.key]
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        programs,
        "Program pricing fetched successfully."
      )
    );
  }
);

export default {
  getProgramPricingController,
};
