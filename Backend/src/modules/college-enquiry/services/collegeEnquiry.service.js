import { 
   createCollegeEnquiry ,
   findAllCollegeEnquiries, 
   updateCollegeEnquiry
 } from "../repositories/collegeEnquiry.repository.js";

 import ApiError from "../../../utils/apiError.util.js"

export const createCollegeEnquiryService = async (data) => {
  return await createCollegeEnquiry(data);
};

export const getAllCollegeEnquiriesService = async () => {
  return await findAllCollegeEnquiries();
};

export const updateCollegeEnquiryService = async (id , data)=>{
  const enquiry = await updateCollegeEnquiry(id,data);

  if(!enquiry){
    throw new ApiError(404, "College enquiry not found");
  }

  return enquiry;
}
