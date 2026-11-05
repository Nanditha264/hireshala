import { createInternshipProgramQueryService } from "../services/internshipProgramEnquiry.service.js";

export const createInternshipProgramQuery = async (req, res, next) => {
  try {
    const internshipProgramQuery =
      await createInternshipProgramQueryService(req.body);

    return res.status(201).json({
      success: true,
      message: "Query submitted successfully",
      data: internshipProgramQuery,
    });
  } catch (error) {
    next(error);
  }
};