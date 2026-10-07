import ManagedHiring from "../models/managed-hiring.model.js";

/* -------------------------------------------------------------------------- */
/*                         Create Managed Hiring                              */
/* -------------------------------------------------------------------------- */

export const createManagedHiring = async (managedHiringData) => {
  return await ManagedHiring.create(managedHiringData);
};
