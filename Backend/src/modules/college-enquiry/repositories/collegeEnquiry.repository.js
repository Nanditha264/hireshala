import CollegeEnquiry from "../models/collegeEnquiry.model.js";

export const createCollegeEnquiry = async (data) => {
  const enquiry = await CollegeEnquiry.create(data);

  return enquiry;
};


export const findAllCollegeEnquiries = async () => {
  return await CollegeEnquiry.find()
    .sort({ createdAt: -1 })
    .lean();
};

export const updateCollegeEnquiry =async (id , data)=>{
  return await CollegeEnquiry.findByIdAndUpdate(
    id,
    {$set:data},
    {
        returnDocument: "after",
        runValidators:true,
    }
  ).lean();
};
