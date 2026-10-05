// 

import CorporateLaunchpadApplication from "../models/corporateLaunchpadApplication.model.js";

const findByCandidateId = async (candidateId) => {
  return CorporateLaunchpadApplication.findOne({
    candidateId,
  }).lean();
};

const updateApplication = async (candidateId, data) => {
  return CorporateLaunchpadApplication.findOneAndUpdate(
    { candidateId },
    {
      $set: data,
    },
    {
      returnDocument: "after",
      runValidators: true,
      upsert: true,
    },
  );
};

const findByApplicationId = async (applicationId) => {
  return CorporateLaunchpadApplication.findOne({
    applicationId,
  }).select("_id");
};

export default {
  findByCandidateId,
  updateApplication,
  findByApplicationId,
};