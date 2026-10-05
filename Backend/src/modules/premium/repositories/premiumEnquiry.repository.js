import premiumEnquiry from "../models/premiumEnquiry.model.js";

const createNeedHelpRequest = async (needHelpData) => {
  return premiumEnquiry.create(needHelpData);
};

const findExistingRequest = async (
  email,
  whatsappNumber,
  program
) => {
  return premiumEnquiry.findOne({
    program,
    status: {
      $in: ["PENDING", "IN_PROGRESS"],
    },
    $or: [
      { email },
      { whatsappNumber },
    ],
  });
};

export default {
  createNeedHelpRequest,
  findExistingRequest,
};
