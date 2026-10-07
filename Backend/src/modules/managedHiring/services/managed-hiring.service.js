import { createManagedHiring } from "../repositories/managed-hiring.repository.js";

import logger from "../../../config/logger.config.js";

/* -------------------------------------------------------------------------- */
/*                         Create Managed Hiring                              */
/* -------------------------------------------------------------------------- */

export const createManagedHiringService = async (managedHiringData) => {
  try {
    const managedHiring = await createManagedHiring(managedHiringData);

    return managedHiring;
  } catch (error) {
    logger.error("Failed to create managed hiring request", {
      message: error.message,
    });

    throw error;
  }
};
