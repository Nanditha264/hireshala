import PrivateApi from "../../utils/privateApi";

/**
 * Fetch all managers with live performance aggregates.
 */
export async function getManagers(params = {}) {
  try {
    const response = await PrivateApi.get("/admin/managers", {
      params,
      skipToast: true,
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
    const response = await PrivateApi.get("/admin/managers/stats", {
      skipToast: true,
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
    const response = await PrivateApi.post("/admin/managers", payload, {
      skipToast: true,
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
    const response = await PrivateApi.put(`/admin/managers/${id}`, payload, {
      skipToast: true,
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
    const response = await PrivateApi.patch(
      `/admin/managers/${id}/status`,
      { status },
      { skipToast: true }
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
    const response = await PrivateApi.delete(`/admin/managers/${id}`, {
      skipToast: true,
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
    const response = await PrivateApi.put(
      "/admin/managers/assign-hr",
      { recruiterId, managerId },
      { skipToast: true }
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
    const response = await PrivateApi.put(
      "/admin/managers/unassign-hr",
      { recruiterId },
      { skipToast: true }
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
    const response = await PrivateApi.get("/admin/recruiter-management/managed-hr/accounts", {
      params,
      skipToast: true,
    });
    return response.data?.data ?? response.data ?? [];
  } catch (err) {
    console.error("Failed to fetch managed HR accounts:", err);
    throw err;
  }
}


/**
 * Fetch HR Manager Portal Dashboard data in real-time.
 */
export async function getManagerPortalDashboard({ managerId, period = "This month", from, to } = {}) {
  try {
    const response = await PrivateApi.get("/admin/managers/portal-dashboard", {
      params: { managerId, period, from, to },
      skipToast: true,
    });
    return response.data?.data ?? response.data;
  } catch (err) {
    console.error("Failed to fetch manager portal dashboard:", err);
    throw err;
  }
}

/**
 * Set or update monthly application target for an HR recruiter.
 */
export async function setHrTarget(payload) {
  try {
    const response = await PrivateApi.post("/admin/managers/targets", payload, {
      skipToast: true,
    });
    return response.data?.data ?? response.data;
  } catch (err) {
    console.error("Failed to set HR target:", err);
    throw err;
  }
}

/**
 * Retrieve audit history logs of target updates.
 */
export async function getTargetHistory(params = {}) {
  try {
    const response = await PrivateApi.get("/admin/managers/targets/history", {
      params,
      skipToast: true,
    });
    return response.data?.data ?? response.data ?? [];
  } catch (err) {
    console.error("Failed to fetch target history:", err);
    throw err;
  }
}

/**
 * Fetch real-time job and internship postings for an HR recruiter.
 */
export async function getHrJobPosts(hrId) {
  try {
    const response = await PrivateApi.get(`/admin/managers/hr-accounts/${hrId}/jobs`, {
      skipToast: true,
    });
    return response.data?.data ?? response.data ?? [];
  } catch (err) {
    console.error("Failed to fetch HR job posts:", err);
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
  getManagerPortalDashboard,
  setHrTarget,
  getTargetHistory,
  getHrJobPosts,
};
