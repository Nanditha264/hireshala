import candidateManagementService from "../services/candidate-management.service.js";

/* -------------------------------------------------------------------------- */
/*                         ACCOUNT STATISTICS                                 */
/* -------------------------------------------------------------------------- */

const getAccountStats = async (req, res, next) => {
  try {
    const {
      period,
      startDate,
      endDate,
    } = req.query;

    const stats =
      await candidateManagementService.getAccountStats({
        period,
        startDate,
        endDate,
      });

    return res.status(200).json({
      success: true,
      message: "Account statistics fetched successfully",
      data: stats,
    });
  } catch (error) {
    return next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                          STUDENT LIST                                      */
/* -------------------------------------------------------------------------- */

const getStudents = async (req, res, next) => {
  try {
    const {
      period,
      startDate,
      endDate,
      search,
      gender,
      passingYear,
      lookingFor,
      profileStatus,
      program,
      page,
      limit,
    } = req.query;

    const result =
      await candidateManagementService.getStudents({
        period,
        startDate,
        endDate,
        search,
        gender,
        passingYear,
        lookingFor,
        profileStatus,
        program,
        page,
        limit,
      });

    return res.status(200).json({
      success: true,
      message: "Students fetched successfully",
      data: result.students,
      pagination: result.pagination,
    });
  } catch (error) {
    return next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                       STUDENT EXPORT DATA                                  */
/* -------------------------------------------------------------------------- */

const getStudentsForExport = async (
  req,
  res,
  next,
) => {
  try {
    const {
      period,
      startDate,
      endDate,
      search,
      gender,
      passingYear,
      lookingFor,
      profileStatus,
      program,
    } = req.query;

    const students =
      await candidateManagementService.getStudentsForExport({
        period,
        startDate,
        endDate,
        search,
        gender,
        passingYear,
        lookingFor,
        profileStatus,
        program,
      });

    return res.status(200).json({
      success: true,
      message: "Students export data fetched successfully",
      data: students,
    });
  } catch (error) {
    return next(error);
  }
};

/* -------------------------------------------------------------------------- */
/*                                EXPORT                                      */
/* -------------------------------------------------------------------------- */

export default {
  getAccountStats,
  getStudents,
  getStudentsForExport,
};