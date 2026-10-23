import InternshipProgramQuery from "../models/internshipProgramQuery.model.js";

export const createInternshipProgramQuery = async (enquiryData) => {
  const internshipProgramQuery = await InternshipProgramQuery.create(enquiryData);
  return internshipProgramQuery;
};