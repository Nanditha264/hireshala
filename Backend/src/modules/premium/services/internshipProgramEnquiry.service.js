
import * as internshipProgramEnquiry from "../repositories/internshipProgramEnquiry.repository.js";

export const createInternshipProgramQueryService = async (payload) => {
  const internshipProgramQuery = await internshipProgramEnquiry.createInternshipProgramQuery({
    name: payload.name,
    email: payload.email,
    phoneNumber: payload.phoneNumber,
    whatsappNumber: payload?.whatsappNumber || null,
    profile: payload.profile,
    question: payload?.question || null,
  });

  return internshipProgramQuery;
};