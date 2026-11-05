import Internship, { INTERNSHIP_STATUS } from "../models/internship.model.js";
import Company from "../../company/models/company.model.js";
import Recruiter from "../../recruiter/models/recruiter.model.js";
import mongoose from "mongoose";

/* -------------------------------------------------------------------------- */
/*                               Select Fields                                */
/* -------------------------------------------------------------------------- */

const publicInternshipBaseSelect =
  "title companyId recruiterId department category postedByType workMode location internshipType stipend numberOfOpenings applicationDeadline status createdAt";

const publicInternshipDetailSelect = `${publicInternshipBaseSelect}
  internshipDuration
  aboutRole
  rolesAndResponsibilities
  requirements
  preferredQualification
  eligibility
  additionalInfo
  skills
  perks
  additionalPerks
  views
  applicationCount
  updatedAt`;

/* -------------------------------------------------------------------------- */
/*                           Build Public Query                               */
/* -------------------------------------------------------------------------- */

const buildPublicInternshipQuery = ({
  search,
  workMode,
  department,
  category,
} = {}) => {
  const query = {
    isActive: true,
    status: INTERNSHIP_STATUS.PUBLISHED,
  };

  if (search) {
    query.$text = { $search: search };
  }

  if (workMode) {
    query.workMode = workMode;
  }

  if (department) {
    query.department = department;
  }

  if (category) {
    query.category = category;
  }

  return query;
};

const buildRecruiterInternshipQuery = ({
  recruiterId,
  status,
  search,
  workMode,
} = {}) => {
  const query = {
    recruiterId,
    isActive: { $ne: false },
  };

  if (status) {
    query.status = status;
  } else {
    query.status = {
      $in: [
        INTERNSHIP_STATUS.DRAFT,
        INTERNSHIP_STATUS.UNDER_REVIEW,
        INTERNSHIP_STATUS.PUBLISHED,
        INTERNSHIP_STATUS.REJECTED,
        INTERNSHIP_STATUS.CLOSED,
        INTERNSHIP_STATUS.ON_HOLD,
      ],
    };
  }

  if (workMode) {
    query.workMode = workMode;
  }

  if (search) {
    query.$text = { $search: search };
  }

  return query;
};

/* -------------------------------------------------------------------------- */
/*                           Populate Relations                               */
/* -------------------------------------------------------------------------- */

const populateInternshipRelations = (query) =>
  query
    .populate({
      path: "companyId",
      select: "organizationName logo location website",
    })
    .populate({
      path: "recruiterId",
      select: "firstName lastName userId companyName",
    });

/* -------------------------------------------------------------------------- */
/*                          Public Internship List                            */
/* -------------------------------------------------------------------------- */

export const getAllPublicInternships = async ({
  page = 1,
  limit = 10,
  search,
  workMode,
  department,
  category,
} = {}) => {
  const query = buildPublicInternshipQuery({
    search,
    workMode,
    department,
    category,
  });

  return await populateInternshipRelations(
    Internship.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select(publicInternshipBaseSelect),
  ).lean();
};

/* -------------------------------------------------------------------------- */
/*                          Public Internship Count                           */
/* -------------------------------------------------------------------------- */

export const getPublicInternshipsCount = async ({
  search,
  workMode,
  department,
  category,
} = {}) => {
  const query = buildPublicInternshipQuery({
    search,
    workMode,
    department,
    category,
  });

  return await Internship.countDocuments(query);
};

/* -------------------------------------------------------------------------- */
/*                        Public Internship Details                           */
/* -------------------------------------------------------------------------- */

export const getPublicInternshipById = async (id) => {
  return await populateInternshipRelations(
    Internship.findOne({
      _id: id,
      status: INTERNSHIP_STATUS.PUBLISHED,
      isActive: true,
    }).select(publicInternshipDetailSelect),
  ).lean();
};

/* -------------------------------------------------------------------------- */
/*                           Create Internship                                */
/* -------------------------------------------------------------------------- */

export const createInternship = async (internshipData) => {
  return await Internship.create(internshipData);
};
/* -------------------------------------------------------------------------- */
/*                        Recruiter Internships                               */
/* -------------------------------------------------------------------------- */

export const getRecruiterInternships = async (
  recruiterId,
  { page = 1, limit = 10, status, search, workMode } = {},
) => {
  const query = buildRecruiterInternshipQuery({
    recruiterId,
    status,
    search,
    workMode,
  });

  return await populateInternshipRelations(
    Internship.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select(publicInternshipBaseSelect),
  ).lean();
};

/* -------------------------------------------------------------------------- */
/*                     Recruiter Internship Count                             */
/* -------------------------------------------------------------------------- */

export const countRecruiterInternships = async (
  recruiterId,
  { status, search } = {},
) => {
  const query = buildRecruiterInternshipQuery({
    recruiterId,
    status,
    search,
  });

  return await Internship.countDocuments(query);
};

/* -------------------------------------------------------------------------- */
/*                         Internship Dashboard Stats                         */
/* -------------------------------------------------------------------------- */

export const getInternshipStats = async (recruiterId) => {
  const pipeline = [
    {
      $match: {
        recruiterId: new mongoose.Types.ObjectId(recruiterId),
        isActive: true,
      },
    },
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 },
      },
    },
  ];

  return await Internship.aggregate(pipeline);
};

/* -------------------------------------------------------------------------- */
/*                     Recruiter Internship Details                           */
/* -------------------------------------------------------------------------- */

export const getRecruiterInternshipById = async (recruiterId, internshipId) => {
  return await populateInternshipRelations(
    Internship.findOne({
      _id: internshipId,
      recruiterId,
      isActive: true,
    }).select(publicInternshipDetailSelect),
  ).lean();
};

/* -------------------------------------------------------------------------- */
/*                         Find Internship By Id                              */
/* -------------------------------------------------------------------------- */

export const findInternshipById = async (id) => {
  return await Internship.findById(id);
};
/* -------------------------------------------------------------------------- */
/*                           Update Internship                                */
/* -------------------------------------------------------------------------- */

export const updateInternship = async (id, internshipData) => {
  return await Internship.findByIdAndUpdate(id, internshipData, {
    new: true,
    runValidators: true,
  });
};

/* -------------------------------------------------------------------------- */
/*                           Delete Internship                                */
/* -------------------------------------------------------------------------- */

export const deleteInternship = async (id) => {
  return await Internship.findByIdAndDelete(id);
};

export const closeExpiredInternships = async () => {
  return await Internship.updateMany(
    {
      status: INTERNSHIP_STATUS.PUBLISHED,
      applicationDeadline: { $lt: new Date() },
    },
    {
      $set: {
        status: INTERNSHIP_STATUS.CLOSED,
        isActive: false,
      },
    }
  );
};