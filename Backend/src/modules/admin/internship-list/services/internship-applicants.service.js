import ApiError from "../../../../utils/apiError.util.js";
import {
  findInternshipTitleById,
  findApplicationsByInternshipId,
} from "../repositories/internship-applicants.repository.js";
import { buildApplicantsPayload } from "../../job-management/services/job-applicants.service.js";

export const getInternshipApplicantsService = async (internshipId) => {
  const internship = await findInternshipTitleById(internshipId);

  if (!internship) {
    throw new ApiError(404, "Internship not found");
  }

  const applications = await findApplicationsByInternshipId(internshipId);

  return buildApplicantsPayload(applications, internship.title);
};
