import { fetchMasterDashboardRawData } from "../repositories/master-dashboard.repository.js";
import { buildMasterDashboardPayload } from "../utils/master-dashboard.utils.js";

export const getMasterDashboardService = async ({
  month = "ALL_MONTHS",
  date = "",
  now = new Date(),
} = {}) => {
  const raw = await fetchMasterDashboardRawData();
  return buildMasterDashboardPayload(raw, { month, date, now });
};
