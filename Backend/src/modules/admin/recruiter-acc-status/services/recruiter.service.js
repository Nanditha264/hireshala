 import {
  getRecruiterStats,
  findRecruiters
} from "../repositories/recruiter.repository.js";

export const getRecruiterStatsService = async () => {
  return await getRecruiterStats();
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

  const formattedRecruiters = recruiters.map((recruiter) => ({
    id: recruiter._id,

    recruiterName: `${recruiter.firstName} ${recruiter.lastName}`,

    companyName: recruiter.companyName,

    joiningDate: recruiter.joiningDate,

    companyEmail: recruiter.userId?.email || null,

    personalEmail: recruiter.personalEmail || null,

    contactNumber: recruiter.contactNumber || null,

    lastLogin: recruiter.userId?.lastLogin || null,

    accountStatus: recruiter.accountStatus || "under_review",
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