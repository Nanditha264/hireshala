import { createCollegeEnquiry } from "../repositories/collegeEnquiry.repository.js";

export const createCollegeEnquiryService = async (data) => {
  return await createCollegeEnquiry(data);
};
