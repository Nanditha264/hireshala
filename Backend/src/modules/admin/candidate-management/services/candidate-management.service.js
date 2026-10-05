import candidateManagementRepository from "../repositories/candidate-management.repository.js";
import getDateRange from "../../../../utils/dateRange.util.js";

/* DATE FILTER */
const buildDateFilter = ({
  period = "today",
  startDate,
  endDate,
} = {}) => {
  if (period === "all") {
    return {};
  }

  const {
    startDate: from,
    endDate: to,
  } = getDateRange(startDate, endDate, period);

  return {
    createdAt: {
      $gte: from,
      $lte: to,
    },
  };
};

/* PAGINATION */
const getPagination = (page = 1, limit = 10) => {
  const parsedPage = Number(page);
  const parsedLimit = Number(limit);

  if (!Number.isInteger(parsedPage) || parsedPage < 1) {
    throw new TypeError("Page must be a positive integer");
  }

  if (
    !Number.isInteger(parsedLimit) ||
    parsedLimit < 1 ||
    parsedLimit > 100
  ) {
    throw new TypeError("Limit must be between 1 and 100");
  }

  return {
    page: parsedPage,
    limit: parsedLimit,
  };
};

/* SEARCH */
const escapeRegex = (value) =>
  value.replace(
    /[.*+?^${}()|[\]\\]/g,
    String.raw`\$&`,
  );

/* STUDENT FILTER VALIDATION */
const buildStudentFilter = ({
  search,
  gender,
  passingYear,
  lookingFor,
  profileStatus,
} = {}) => {
  const result = {};

  if (search?.trim()) {
    result.search = escapeRegex(search.trim());
  }

  if (gender) {
    result.gender = gender;
  }

  if (passingYear !== undefined) {
    const year = Number(passingYear);

    if (!Number.isInteger(year)) {
      throw new TypeError(
        "passingYear must be a valid integer",
      );
    }

    result.passingYear = year;
  }

  if (lookingFor) {
    result.lookingFor = lookingFor;
  }

  if (profileStatus) {
    const status = profileStatus.toLowerCase();

    if (status === "complete") {
      result.profileStatus = true;
    } else if (status === "incomplete") {
      result.profileStatus = false;
    } else {
      throw new TypeError(
        "profileStatus must be complete or incomplete",
      );
    }
  }

  return result;
};

/* ACCOUNT STATS */
const getAccountStats = async ({
  period = "today",
  startDate,
  endDate,
} = {}) => {
  const dateFilter = buildDateFilter({
    period,
    startDate,
    endDate,
  });

  return candidateManagementRepository.getAccountStats(
    dateFilter,
  );
};

/* STUDENT LIST */
const getStudents = async ({
  period = "today",
  startDate,
  endDate,
  search,
  gender,
  passingYear,
  lookingFor,
  profileStatus,
  program,
  page = 1,
  limit = 10,
} = {}) => {
  const pagination = getPagination(page, limit);

  const dateFilter = buildDateFilter({
    period,
    startDate,
    endDate,
  });

  const studentFilter = buildStudentFilter({
    search,
    gender,
    passingYear,
    lookingFor,
    profileStatus,
  });

  const result =
    await candidateManagementRepository.getStudents({
      dateFilter,
      ...studentFilter,
      program,
      page: pagination.page,
      limit: pagination.limit,
    });

  const total = result.total ?? 0;

  const totalPages = Math.ceil(
    total / pagination.limit,
  );

  return {
    students: result.students ?? [],
    pagination: {
      page: pagination.page,
      limit: pagination.limit,
      total,
      totalPages,
      hasNextPage:
        pagination.page < totalPages,
      hasPreviousPage:
        pagination.page > 1,
    },
  };
};

/* EXPORT */
const getStudentsForExport = async ({
  period = "today",
  startDate,
  endDate,
  search,
  gender,
  passingYear,
  lookingFor,
  profileStatus,
  program,
} = {}) => {
  const dateFilter = buildDateFilter({
    period,
    startDate,
    endDate,
  });

  const studentFilter = buildStudentFilter({
    search,
    gender,
    passingYear,
    lookingFor,
    profileStatus,
  });

  return candidateManagementRepository.getStudentsForExport({
    dateFilter,
    ...studentFilter,
    program,
  });
};

export default {
  getAccountStats,
  getStudents,
  getStudentsForExport,
};