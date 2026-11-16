import { 
   createCollegeEnquiry ,
   findAllCollegeEnquiries, 
 } from "../repositories/collegeEnquiry.repository.js";


export const createCollegeEnquiryService = async (data) => {
  return await createCollegeEnquiry(data);
};

export const getAllCollegeEnquiriesService = async () => {
  return await findAllCollegeEnquiries();
};
