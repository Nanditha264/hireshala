import RecruiterEnquiry from "../models/recruiterEnquiry.model.js";

/* -------------------------------------------------------------------------- */
/*                        Create Recruiter Enquiry                            */
/* -------------------------------------------------------------------------- */

export const createRecruiterEnquiry = async (enquiryData) => {
  return await RecruiterEnquiry.create(enquiryData);
};