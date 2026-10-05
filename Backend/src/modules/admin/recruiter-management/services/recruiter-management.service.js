import {
  updateRecruiterStatus,
  findRecruiterById,
  getRecruiterManagementStats,
  exportRecruiters,
} from "../repositories/recruiter-management.repository.js";

export const updateRecruiterStatusService = async (
  recruiterId,
  status
) => {
  return await updateRecruiterStatus(
    recruiterId,
    status
  );
};

export const getRecruiterDetailsService = async (
  recruiterId
) => {
  return await findRecruiterById(recruiterId);
};

export const getRecruiterManagementStatsService = async () => {
  return await getRecruiterManagementStats();
};

export const exportRecruitersService = async ({
  search,
  status,
  dateRange,
}) => {
  return await exportRecruiters({
    search,
    status,
    dateRange,
  });
};
