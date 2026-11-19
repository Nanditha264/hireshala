import {
  findManagedHrAccounts,
  findManagedHrAccountById,
  createManagedHrAccount,
  updateManagedHrAccount,
  deleteManagedHrAccount,
  disableManagedHrAccount,
  resetManagedHrPassword,
  findManagedHrActivity,
} from "../repositories/managed-hr-management.repository.js";
import ApiError from "../../../../utils/apiError.util.js";

export const getManagedHrAccountsService = async (query = {}) => {
  return await findManagedHrAccounts(query);
};

export const getManagedHrAccountByIdService = async (recruiterId) => {
  const account = await findManagedHrAccountById(recruiterId);
  if (!account) {
    throw new ApiError(404, "Managed HR Account not found");
  }
  return account;
};

export const createManagedHrAccountService = async (data) => {
  return await createManagedHrAccount(data);
};

export const updateManagedHrAccountService = async (recruiterId, data) => {
  const updated = await updateManagedHrAccount(recruiterId, data);
  if (!updated) {
    throw new ApiError(404, "Managed HR Account not found");
  }
  return updated;
};

export const deleteManagedHrAccountService = async (recruiterId) => {
  const deleted = await deleteManagedHrAccount(recruiterId);
  if (!deleted) {
    throw new ApiError(404, "Managed HR Account not found");
  }
  return deleted;
};

export const disableManagedHrAccountService = deleteManagedHrAccountService;

export const resetManagedHrPasswordService = async (recruiterId, newPassword) => {
  const result = await resetManagedHrPassword(recruiterId, newPassword);
  if (!result) {
    throw new ApiError(404, "Managed HR Account not found");
  }
  return result;
};

export const getManagedHrActivityService = async () => {
  return await findManagedHrActivity();
};

export const getManagedHrOverviewService = async () => {
  const accounts = await findManagedHrAccounts({});
  const totalHr = accounts.length;
  const activeHr = accounts.filter((h) => h.status === "Active").length;
  const paidApplicationsToday = accounts.reduce((acc, h) => acc + (h.today || 0), 0);
  const paidApplicationsMonth = accounts.reduce((acc, h) => acc + (h.thisMonth || 0), 0);
  const paidApplicationsYear = accounts.reduce((acc, h) => acc + (h.thisYear || 0), 0);
  const monthCollected = `₹${(paidApplicationsMonth * 299).toLocaleString("en-IN")}`;
  const yearCollected = `₹${(paidApplicationsYear * 299).toLocaleString("en-IN")}`;

  return {
    totalHr,
    activeHr,
    paidApplicationsToday,
    paidApplicationsMonth,
    paidApplicationsYear,
    monthCollected,
    yearCollected,
  };
};

export default {
  getManagedHrAccountsService,
  getManagedHrAccountByIdService,
  createManagedHrAccountService,
  updateManagedHrAccountService,
  disableManagedHrAccountService,
  getManagedHrOverviewService,
  resetManagedHrPasswordService,
  getManagedHrActivityService,
};
