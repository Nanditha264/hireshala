 
  import Recruiter from "../models/recruiter.model.js";

// Create recruiter profile
// Used during recruiter signup
export const createRecruiter = async (data) => {
  return await Recruiter.createWithRecruiterUniqueId(data);
};


// Find recruiter using authenticated User ID
export const findRecruiterByUserId = async (userId) => {
  return await Recruiter.findOne({
    userId,
  });
};

export const findRecruiterProfileByUserId = async (userId) => {
  return await Recruiter.findOne({ userId }).select("+recruiterUniqueId");
};


// Find recruiter using Recruiter document ID
export const findRecruiterById = async (id) => {
  return await Recruiter.findById(id);
};


// Update recruiter profile using User ID
export const updateRecruiterByUserId = async (userId, updateData) => {
  return await Recruiter.findOneAndUpdate(
    { userId },
    { $set: updateData },
    {
      new: true,
      runValidators: true,
    }
  );
};