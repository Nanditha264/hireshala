import premiumEnquiry from "../repositories/premiumEnquiry.repository.js";
import ApiError from "../../../utils/apiError.util.js";
import EnquiryCounter from "../models/enquiryCounter.model.js";

const generateEnquiryId = async (program) => {
  const year = new Date().getFullYear();

  const prefixMap = {
    PREMIUM_INTERNSHIP: "PIP",
    CORPORATE_LAUNCHPAD: "CLP",
    GENERAL: "GEN",
  };

  const prefix = prefixMap[program];

  if (!prefix) {
    throw new ApiError(400, "Invalid enquiry program");
  }

  const counter = await EnquiryCounter.findOneAndUpdate(
    {
      program,
      year,
    },
    {
      $inc: {
        sequence: 1,
      },
    },
    {
      returnDocument: "after",
      upsert: true,
      setDefaultsOnInsert: true,
    }
  );

  if (counter.sequence > 9999) {
    throw new ApiError(
      400,
      `Enquiry limit reached for ${prefix}-${year}`
    );
  }

  const sequence = String(counter.sequence).padStart(4, "0");

  return `${prefix}-${year}-${sequence}`;
};

const createNeedHelpRequest = async (needHelpData) => {
  const normalizedData = {
    ...needHelpData,
    email: needHelpData.email.trim().toLowerCase(),
    whatsappNumber: needHelpData.whatsappNumber.trim(),
    program: needHelpData.program || "GENERAL",
  };

  const existingRequest =
    await premiumEnquiry.findExistingRequest(
      normalizedData.email,
      normalizedData.whatsappNumber,
      normalizedData.program
    );

  if (existingRequest) {
    throw new ApiError(
      409,
      "An active enquiry already exists for this program."
    );
  }

  const enquiryId = await generateEnquiryId(
    normalizedData.program
  );

  const enquiry = await premiumEnquiry.createNeedHelpRequest({
    ...normalizedData,
    enquiryId,
  });

  return enquiry;
};

export default {
  createNeedHelpRequest,
};
