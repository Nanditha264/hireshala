import API from "../../utils/api";
import { tokenStorage } from "../../utils/helper/tokenStorage";

const getHeaders = () => {
  const token = tokenStorage.getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

/**
 * Fetch all managers with live performance aggregates.
 */
export async function getManagers(params = {}) {
  try {
    const response = await API.get("/admin/managers", {
      headers: getHeaders(),
      params,
    });
    return response.data?.data ?? response.data ?? [];
  } catch (err) {
    console.error("Failed to fetch managers:", err);
    throw err;
  }
}

/**
 * Fetch dynamic KPI stats for Manager Control Center.
 */
export async function getManagerStats() {
  try {
    const response = await API.get("/admin/managers/stats", {
      headers: getHeaders(),
    });
    return response.data?.data ?? response.data ?? null;
  } catch (err) {
    console.error("Failed to fetch manager stats:", err);
    throw err;
  }
}

/**
 * Create a new manager account.
 */
export async function createManager(payload) {
  try {
    const response = await API.post("/admin/managers", payload, {
      headers: getHeaders(),
    });
    return response.data?.data ?? response.data;
  } catch (err) {
    console.error("Failed to create manager:", err);
    throw err;
  }
}

/**
 * Update an existing manager account.
 */
export async function updateManager(id, payload) {
  try {
    const response = await API.put(`/admin/managers/${id}`, payload, {
      headers: getHeaders(),
    });
    return response.data?.data ?? response.data;
  } catch (err) {
    console.error("Failed to update manager:", err);
    throw err;
  }
}

/**
 * Toggle active/inactive status of a manager.
 */
export async function toggleManagerStatus(id, status) {
  try {
    const response = await API.patch(
      `/admin/managers/${id}/status`,
      { status },
      { headers: getHeaders() }
    );
    return response.data?.data ?? response.data;
  } catch (err) {
    console.error("Failed to toggle manager status:", err);
    throw err;
  }
}

/**
 * Delete a manager account (and unassign all their assigned HR recruiters).
 */
export async function deleteManager(id) {
  try {
    const response = await API.delete(`/admin/managers/${id}`, {
      headers: getHeaders(),
    });
    return response.data?.data ?? response.data;
  } catch (err) {
    console.error("Failed to delete manager:", err);
    throw err;
  }
}

/**
 * Assign or reassign an HR recruiter to a manager.
 */
export async function assignManagerToHr(recruiterId, managerId) {
  try {
    const response = await API.put(
      "/admin/managers/assign-hr",
      { recruiterId, managerId },
      { headers: getHeaders() }
    );
    return response.data?.data ?? response.data;
  } catch (err) {
    console.error("Failed to assign manager to HR:", err);
    throw err;
  }
}

/**
 * Remove an HR recruiter from their assigned manager.
 */
export async function unassignManagerFromHr(recruiterId) {
  try {
    const response = await API.put(
      "/admin/managers/unassign-hr",
      { recruiterId },
      { headers: getHeaders() }
    );
    return response.data?.data ?? response.data;
  } catch (err) {
    console.error("Failed to unassign manager from HR:", err);
    throw err;
  }
}

/**
 * Fetch all Managed HR accounts.
 */
export async function getManagedHrAccounts(params = {}) {
  try {
    const response = await API.get("/admin/recruiter-management/managed-hr/accounts", {
      headers: getHeaders(),
      params,
    });
    return response.data?.data ?? response.data ?? [];
  } catch (err) {
    console.error("Failed to fetch managed HR accounts:", err);
    throw err;
  }
}

export default {
  getManagers,
  getManagerStats,
  createManager,
  updateManager,
  toggleManagerStatus,
  deleteManager,
  assignManagerToHr,
  unassignManagerFromHr,
  getManagedHrAccounts,
};
