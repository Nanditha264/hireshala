import Employer, { EMPLOYER_STATUS } from "../models/employer.model.js";

/**
 * Create a new Employer document
 */
export const createEmployerRepository = async (employerData) => {
  return await Employer.create(employerData);
};

/**
 * Find an Employer by ID
 */
export const findEmployerByIdRepository = async (id) => {
  return await Employer.findById(id);
};

/**
 * Find an Employer by Company Email
 */
export const findEmployerByEmailRepository = async (email) => {
  return await Employer.findOne({ companyEmail: email.toLowerCase() });
};

/**
 * Get paginated list of Employers with filters and search
 */
export const getEmployersRepository = async ({
  filter = {},
  page = 1,
  limit = 10,
  sortBy = "createdAt",
  sortOrder = "desc",
}) => {
  const skip = (page - 1) * limit;
  const sort = { [sortBy]: sortOrder === "asc" ? 1 : -1 };

  const [employers, total] = await Promise.all([
    Employer.find(filter).sort(sort).skip(skip).limit(limit).lean(),
    Employer.countDocuments(filter),
  ]);

  return {
    employers,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
      hasPrevPage: page > 1,
      hasNextPage: page * limit < total,
    },
  };
};

/**
 * Update Employer details by ID
 */
export const updateEmployerRepository = async (id, updateData) => {
  return await Employer.findByIdAndUpdate(id, { $set: updateData }, { new: true, runValidators: true });
};

/**
 * Delete Employer by ID
 */
export const deleteEmployerRepository = async (id) => {
  return await Employer.findByIdAndDelete(id);
};

/**
 * Count Employers matching filter
 */
export const countEmployersRepository = async (filter = {}) => {
  return await Employer.countDocuments(filter);
};

/**
 * Aggregate summary statistics for Employer Management Dashboard
 */
export const getEmployerStatsRepository = async () => {
  const [total, active, inactive, pending, underReview] = await Promise.all([
    Employer.countDocuments({}),
    Employer.countDocuments({ status: EMPLOYER_STATUS.ACTIVE }),
    Employer.countDocuments({ status: EMPLOYER_STATUS.INACTIVE }),
    Employer.countDocuments({ status: EMPLOYER_STATUS.PENDING }),
    Employer.countDocuments({ status: EMPLOYER_STATUS.UNDER_REVIEW }),
  ]);

  return {
    total,
    active,
    inactive,
    pending,
    underReview,
  };
};