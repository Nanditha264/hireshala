import * as helpEnquiryRepository from "../repositories/launchpasHelpEnquiry.repository.js";

export const submitHelpEnquiry = async (enquiryData) => {
  const enquiry = await helpEnquiryRepository.createHelpEnquiry({
    fullName: enquiryData.fullName,
    mobileNumber: enquiryData.mobileNumber,
    email: enquiryData.email,
    topic: enquiryData.topic,
    question: enquiryData.question,
  });

  return {
    id: enquiry._id,
    fullName: enquiry.fullName,
    email: enquiry.email,
    topic: enquiry.topic,
    status: enquiry.status,
    createdAt: enquiry.createdAt,
    question: enquiry.question,
  };
};