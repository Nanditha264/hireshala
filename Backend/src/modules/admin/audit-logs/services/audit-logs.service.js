import {
  createAuditLog,
  findAuditLogs,
  findAuditLogById,
  getAuditLogStats,
} from "../repositories/audit-logs.repository.js";
import ApiError from "../../../../utils/apiError.util.js";

export const getAuditLogsService = async (params) => {
  const { page = 1, limit = 10 } = params;
  const { logs, totalRecords } = await findAuditLogs(params);
  const totalPages = Math.ceil(totalRecords / Number(limit)) || 1;

  return {
    logs,
    pagination: {
      currentPage: Number(page),
      limit: Number(limit),
      totalRecords,
      totalPages,
    },
  };
};

export const getAuditLogByIdService = async (id) => {
  const log = await findAuditLogById(id);
  if (!log) {
    throw new ApiError(404, "Audit log record not found.");
  }
  return log;
};

export const createAuditLogService = async (data) => {
  return await createAuditLog(data);
};

export const getAuditLogStatsService = async () => {
  return await getAuditLogStats();
};
