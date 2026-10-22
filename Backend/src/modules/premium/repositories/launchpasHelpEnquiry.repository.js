import LaunchpadHelpEnquiry from "../models/launchpadHelpEnquiry.model.js";

export const createHelpEnquiry = async (enquiryData) => {
  return await LaunchpadHelpEnquiry.create(enquiryData);
};

export const findHelpEnquiryById = async (enquiryId) => {
  return await LaunchpadHelpEnquiry.findById(enquiryId);
};