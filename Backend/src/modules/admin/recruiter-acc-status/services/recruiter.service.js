 import {
  getRecruiterStats,
  findRecruiters
} from "../repositories/recruiter.repository.js";
import { getAccessSummaries } from "../../recruiter-management/services/recruiter-access.service.js";

export const getRecruiterStatsService = async () => {
  return await getRecruiterStats();
};  
 

const text = (value) => (value === undefined || value === null ? "" : String(value).trim());

/**
 * The extra columns of the admin recruiter table. The recruiter's own details
 * win; the linked company record fills the gaps. Empty means "not provided".
 */
export const toListProfile = (recruiter) => {
  const company = recruiter.companyId && typeof recruiter.companyId === "object" ? recruiter.companyId : {};

  return {
    designation: text(recruiter.designation) || null,
    location: text(recruiter.workLocation || recruiter.location || company.location) || null,
    companySize: text(recruiter.companySize || company.companySize) || null,
    website: text(recruiter.website || company.website) || null,
    headquarters: text(company.headquartersLocation || company.location || recruiter.location) || null,
    industry: text(recruiter.industry || company.industry) || null,
  };
};

export const getRecruiters = async ({
  search,
  status,
  dateRange,
  page,
  limit,
}) => {
  const { recruiters, totalRecords } = await findRecruiters({
    search,
    status,
    dateRange,
    page,
    limit,
  });

  const totalPages = Math.ceil(totalRecords / limit);
  const accessOf = await getAccessSummaries(recruiters.map((recruiter) => recruiter._id));

  const formattedRecruiters = recruiters.map((recruiter) => ({
    id: recruiter._id,

    recruiterName: `${recruiter.firstName} ${recruiter.lastName}`,

    companyName: recruiter.companyName,

    joiningDate: recruiter.joiningDate,

    accountCreated: recruiter.createdAt || null,

    ...toListProfile(recruiter),

    companyEmail: recruiter.userId?.email || null,

    personalEmail: recruiter.personalEmail || null,

    contactNumber: recruiter.contactNumber || null,

    lastLogin: recruiter.userId?.lastLogin || null,

    accountStatus: recruiter.accountStatus || "under_review",

    profileCompleted: Boolean(recruiter.profileCompleted),

    accessStatus: accessOf(recruiter._id).status,

    accessReason: accessOf(recruiter._id).reason,
  }));

  return {
    recruiters: formattedRecruiters,

    pagination: {
      currentPage: page,
      limit,
      totalRecords,
      totalPages,
    },
  };
};