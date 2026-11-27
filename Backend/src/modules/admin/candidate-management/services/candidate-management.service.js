import mongoose from "mongoose";
import candidateManagementRepository from "../repositories/candidate-management.repository.js";
import getDateRange from "../../../../utils/dateRange.util.js";
import Candidate from "../../../candidate/models/candidate.model.js";
import User from "../../../auth/models/user.model.js";
import ApiError from "../../../../utils/apiError.util.js";

/* DATE FILTER */
const buildDateFilter = ({
  period = "all",
  startDate,
  endDate,
} = {}) => {
  if (!period || period === "all") {
    if (startDate || endDate) {
      const {
        startDate: from,
        endDate: to,
      } = getDateRange(startDate, endDate, "custom");
      return {
        createdAt: {
          $gte: from,
          $lte: to,
        },
      };
    }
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
  currentState,
  birthplaceState,
  collegeState,
  degree,
  tenthPercentage,
  twelfthPercentage,
  totalExp,
  internshipExp,
  fullTimeExp,
  openToWork
} = {}) => {
  const result = {};

  if (search?.trim()) {
    result.search = escapeRegex(search.trim());
  }

  if (gender?.trim() && gender !== "All") {
    result.gender = gender.trim();
  }

  // Sanitize passingYear: ignore "All Years", empty strings, and non-numeric inputs safely
  if (
    passingYear !== undefined &&
    passingYear !== null &&
    passingYear !== "" &&
    passingYear !== "All Years" &&
    passingYear !== "all"
  ) {
    const year = Number(passingYear);
    if (Number.isInteger(year)) {
      result.passingYear = year;
    }
  }

  if (lookingFor?.trim() && lookingFor !== "All") {
    result.lookingFor = lookingFor.trim();
  }

  if (profileStatus?.trim() && profileStatus !== "All") {
    const status = profileStatus.toLowerCase().trim();
    if (status === "complete") {
      result.profileStatus = true;
    } else if (status === "incomplete") {
      result.profileStatus = false;
    }
  }

  // Extended filter parameters
  if (currentState?.trim() && currentState !== "All") result.currentState = currentState.trim();
  if (birthplaceState?.trim() && birthplaceState !== "All") result.birthplaceState = birthplaceState.trim();
  if (collegeState?.trim() && collegeState !== "All") result.collegeState = collegeState.trim();
  if (degree?.trim() && degree !== "All") result.degree = degree.trim();
  if (tenthPercentage?.trim() && tenthPercentage !== "All") result.tenthPercentage = tenthPercentage.trim();
  if (twelfthPercentage?.trim() && twelfthPercentage !== "All") result.twelfthPercentage = twelfthPercentage.trim();
  if (totalExp !== undefined && totalExp !== "" && totalExp !== "All") result.totalExp = totalExp;
  if (internshipExp !== undefined && internshipExp !== "" && internshipExp !== "All") result.internshipExp = internshipExp;
  if (fullTimeExp !== undefined && fullTimeExp !== "" && fullTimeExp !== "All") result.fullTimeExp = fullTimeExp;
  if (openToWork !== undefined && openToWork !== "" && openToWork !== "All") result.openToWork = openToWork;

  return result;
};

/* ACCOUNT STATS */
const getAccountStats = async ({
  period = "all",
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

/* STUDENT ANALYTICS */
const getStudentAnalytics = async ({
  period = "all",
  startDate,
  endDate,
} = {}) => {
  const dateFilter = buildDateFilter({
    period,
    startDate,
    endDate,
  });

  return candidateManagementRepository.getStudentAnalytics(dateFilter);
};

/* STUDENT LIST */
const getStudents = async ({
  period = "all",
  startDate,
  endDate,
  search,
  gender,
  passingYear,
  lookingFor,
  profileStatus,
  program,
  currentState,
  birthplaceState,
  collegeState,
  degree,
  tenthPercentage,
  twelfthPercentage,
  totalExp,
  internshipExp,
  fullTimeExp,
  openToWork,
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
    currentState,
    birthplaceState,
    collegeState,
    degree,
    tenthPercentage,
    twelfthPercentage,
    totalExp,
    internshipExp,
    fullTimeExp,
    openToWork,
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
  period = "all",
  startDate,
  endDate,
  search,
  gender,
  passingYear,
  lookingFor,
  profileStatus,
  program,
  currentState,
  birthplaceState,
  collegeState,
  degree,
  tenthPercentage,
  twelfthPercentage,
  totalExp,
  internshipExp,
  fullTimeExp,
  openToWork,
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
    currentState,
    birthplaceState,
    collegeState,
    degree,
    tenthPercentage,
    twelfthPercentage,
    totalExp,
    internshipExp,
    fullTimeExp,
    openToWork
  });

  return candidateManagementRepository.getStudentsForExport({
    dateFilter,
    ...studentFilter,
    program,
  });
};

/* TOGGLE STUDENT STATUS (BLOCK / UNBLOCK) */
const toggleStudentStatus = async (candidateId, { isBlocked, reason = "" } = {}) => {
  let candidate = null;
  if (mongoose.Types.ObjectId.isValid(candidateId)) {
    candidate = await Candidate.findById(candidateId).select("userId firstName lastName");
  }
  if (!candidate) {
    candidate = await Candidate.findOne({
      $or: [
        { userId: mongoose.Types.ObjectId.isValid(candidateId) ? candidateId : undefined },
        { uniqueId: candidateId },
      ].filter(Boolean),
    }).select("userId firstName lastName");
  }
  if (!candidate) {
    throw new ApiError(404, "Candidate profile not found");
  }

  const user = await User.findById(candidate.userId);
  if (!user) {
    throw new ApiError(404, "Associated user account not found");
  }

  // Toggle isActive: if isBlocked is true -> isActive = false
  if (isBlocked !== undefined) {
    user.isActive = !isBlocked;
  } else {
    user.isActive = !user.isActive;
  }

  await user.save();

  return {
    candidateId: candidate._id,
    userId: user._id,
    uniqueId: `HS${String(user._id).slice(-6).toUpperCase()}`,
    email: user.email,
    firstName: candidate.firstName,
    lastName: candidate.lastName,
    isActive: user.isActive,
    isBlocked: !user.isActive,
    status: user.isActive ? "Active" : "Blocked",
    reason,
  };
};

/* DELETE STUDENT ACCOUNT */
const deleteStudentAccount = async (candidateId) => {
  let candidate = null;
  if (mongoose.Types.ObjectId.isValid(candidateId)) {
    candidate = await Candidate.findById(candidateId).select("userId");
  }
  if (!candidate) {
    candidate = await Candidate.findOne({
      $or: [
        { userId: mongoose.Types.ObjectId.isValid(candidateId) ? candidateId : undefined },
        { uniqueId: candidateId },
      ].filter(Boolean),
    }).select("userId");
  }
  if (!candidate) {
    throw new ApiError(404, "Candidate profile not found");
  }

  await Promise.all([
    Candidate.findByIdAndDelete(candidate._id),
    User.findByIdAndDelete(candidate.userId),
  ]);

  return {
    candidateId: candidate._id,
    deleted: true,
  };
};

/* GET FULL CANDIDATE PROFILE */
const getStudentFullProfile = async (candidateId) => {
  const candidate = await Candidate.findById(candidateId).populate(
    "userId",
    "email role isActive isEmailVerified createdAt lastLogin"
  );
  if (!candidate) {
    throw new ApiError(404, "Candidate profile not found");
  }

  const plain = typeof candidate.toObject === "function" ? candidate.toObject() : { ...candidate };
  if (!plain.uniqueId) {
    const rawUserId = plain.userId && typeof plain.userId === "object" ? plain.userId._id : plain.userId;
    const refId = rawUserId || plain._id;
    if (refId) {
      plain.uniqueId = `HS${String(refId).slice(-6).toUpperCase()}`;
    }
  }

  return plain;
};

/* MANUAL STUDENT CREATION BY ADMIN */
const createStudentManually = async ({
  email,
  password = "Password@123",
  firstName,
  lastName,
  contactNumber,
  gender,
}) => {
  if (!email || !firstName || !lastName) {
    throw new ApiError(400, "Email, firstName, and lastName are required");
  }

  const cleanEmail = email.toLowerCase().trim();
  const existingUser = await User.findOne({ email: cleanEmail });
  if (existingUser) {
    throw new ApiError(409, "User with this email already exists");
  }

  const user = await User.create({
    email: cleanEmail,
    password,
    role: "student",
    isEmailVerified: true,
    isActive: true,
  });

  const candidate = await Candidate.create({
    userId: user._id,
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    personal: {
      contactNumber: contactNumber?.trim() || "",
      gender: gender?.trim() || "",
    },
  });

  return {
    candidateId: candidate._id,
    userId: user._id,
    email: user.email,
    firstName: candidate.firstName,
    lastName: candidate.lastName,
    status: "Active",
    isBlocked: false,
  };
};

export default {
  getAccountStats,
  getStudentAnalytics,
  getStudents,
  getStudentsForExport,
  toggleStudentStatus,
  deleteStudentAccount,
  getStudentFullProfile,
  createStudentManually,
};