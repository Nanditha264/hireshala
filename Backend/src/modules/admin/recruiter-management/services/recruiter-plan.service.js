import ApiError from "../../../../utils/apiError.util.js";
import {
  findRecruitersForPlanManagement,
  findRecruiterPlanById,
  updateRecruiterPlanById,
} from "../repositories/recruiter-plan.repository.js";

export const getRecruiterPlansService = async (query = {}) => {
  const { search = "", filter = "All", page = 1, limit = 10 } = query;
  return findRecruitersForPlanManagement({ search, filter, page, limit });
};

export const getRecruiterPlanDetailsService = async (recruiterId) => {
  const recruiter = await findRecruiterPlanById(recruiterId);
  if (!recruiter) {
    throw new ApiError(404, "Recruiter not found");
  }
  return recruiter;
};

export const updateRecruiterPlanService = async (recruiterId, payload) => {
  const updated = await updateRecruiterPlanById(recruiterId, payload);
  if (!updated) {
    throw new ApiError(404, "Recruiter not found");
  }
  return updated;
};
