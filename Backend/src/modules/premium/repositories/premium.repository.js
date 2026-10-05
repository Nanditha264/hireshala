// 

import PremiumApplication from "../models/premiumApplication.model.js";

const findByCandidateId = async (candidateId) => {
  return PremiumApplication.findOne({ candidateId }).lean();
};

const updateApplication = async (candidateId, data) => {
  return PremiumApplication.findOneAndUpdate(
    { candidateId },
    {
      $set: data,
    },
    {
      returnDocument: "after",
      runValidators: true,
      upsert: true,
    }
  );
};

export default {
  findByCandidateId,
  updateApplication,
};