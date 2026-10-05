import ApiError from "../../../utils/apiError.util.js";
import {ROLES} from "../../../constants/roles.constant.js";
import { JOB_STATUS } from "../models/job.model.js";

/**
 * Validates the job status update based on the current status and user role.
 * @param {Object} job - The current job object.
 * @param {Object} updateData - The data containing the new status.
 * @param {Object} user - The user attempting to update the job.
 * @throws {ApiError} Throws an error if the update is not allowed.
 */

export const validateJobStatusUpdate = (job, updateData, user) => {
  const { status: newStatus } = updateData;
  const { status: currentStatus } = job;

  // Only admin can publish a job
  if (
    newStatus === JOB_STATUS.PUBLISHED &&
    user.role !== ROLES.ADMIN
  ) {
    throw new ApiError(403, "Only admin can publish the job");
  }

  // CLOSED and EXPIRED jobs cannot be modified
  if (
    [JOB_STATUS.CLOSED, JOB_STATUS.EXPIRED].includes(currentStatus)
  ) {
    throw new ApiError(
      400,
      `${currentStatus} jobs cannot be modified`
    );
  }

  // PUBLISHED jobs cannot be reverted to DRAFT
  if (
    currentStatus === JOB_STATUS.PUBLISHED &&
    newStatus === JOB_STATUS.DRAFT
  ) {
    throw new ApiError(
      400,
      "Published jobs cannot be reverted to draft"
    );
  }

  // Only UNDER_REVIEW jobs can be published
  if (
    newStatus === JOB_STATUS.PUBLISHED &&
    currentStatus !== JOB_STATUS.UNDER_REVIEW
  ) {
    throw new ApiError(
      400,
      "Only jobs under review can be published"
    );
  }

  // Set publishedAt when publishing
  if (newStatus === JOB_STATUS.PUBLISHED) {
    updateData.publishedAt = new Date();
  }
};