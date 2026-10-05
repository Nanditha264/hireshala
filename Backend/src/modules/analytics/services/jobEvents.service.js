import { StatusCodes, ReasonPhrases } from "http-status-codes";
import Job from "../../job/models/job.model.js";
import Application from "../../application/models/application.model.js";
import JobEvent from "../models/jobEvents.model.js";
import ApiError from "../../../utils/apiError.util.js";

const BOT_REGEX = /bot|crawler|spider|crawling|headless/i;

export const recordEventsService = async ({ type, jobIds, userAgent, userId, visitorKey }) => {
  if (BOT_REGEX.test(userAgent || "")) {
    return; // silently drop, no error, nothing recorded
  }

  if (!visitorKey) {
    throw new ApiError(StatusCodes.BAD_REQUEST, "Missing visitor identifier", ReasonPhrases.BAD_REQUEST);
  }

  const jobs = await Job.find({ _id: { $in: jobIds } }).select("_id recruiterId").lean();

  const docs = jobs
    .filter((job) => !userId || String(job.recruiterId) !== String(userId)) // skip the recruiter's own views
    .map((job) => ({
      jobId: job._id,
      type,
      user: userId,
      visitorKey,
    }));
  try {
    if (docs.length) {
      await JobEvent.insertMany(docs, {
        ordered: false,
        throwOnValidationError: true
      });
    }
  } catch (err) {
    console.error("Captured bulk operation error:", err);
    const validationErrors = err?.mongoose?.validationErrors || err?.validationErrors;

    if (validationErrors) {
      let message = "Validation failed";
      if (Array.isArray(validationErrors) && validationErrors.length > 0) {
        message = validationErrors[0].message || message;
      }
      else if (typeof validationErrors === "object") {
        const keys = Object.keys(validationErrors);
        if (keys.length > 0) {
          message = validationErrors[keys[0]]?.message || validationErrors[keys[0]]?._message || message;
        }
      }

      throw new ApiError(StatusCodes.BAD_REQUEST, `Validation Failed: ${message}`, ReasonPhrases.BAD_REQUEST);
    }
    if (err.name === "ValidationError" || err.errors) {
      throw new ApiError(StatusCodes.BAD_REQUEST, `Validation Failed: ${err.message}`, ReasonPhrases.BAD_REQUEST);
    }

    if (err.code === 11000 || err.name?.includes("BulkWriteError") || err.writeErrors) {
      throw new ApiError(StatusCodes.BAD_REQUEST, "Database constraint or batch insertion error.", ReasonPhrases.BAD_REQUEST);
    }
    throw new ApiError(
      StatusCodes.BAD_REQUEST,
      `Operation failed: ${err.message || "Invalid input data"}`,
      ReasonPhrases.BAD_REQUEST
    );
  }

};

export const getJobPerformanceService = async ({ jobId, requesterId }) => {
  const job = await Job.findById(jobId).select("recruiterId");

  if (!job) {
    throw new ApiError(StatusCodes.NOT_FOUND, "Job not found", ReasonPhrases.NOT_FOUND);
  }

  if (String(job.recruiterId) !== String(requesterId)) {
    throw new ApiError(StatusCodes.FORBIDDEN, "Not authorized to view this job's performance", ReasonPhrases.FORBIDDEN);
  }

  const [events, finishedApps] = await Promise.all([
    JobEvent.aggregate([
      { $match: { jobId: job._id } },
      { $group: { _id: { type: "$type", visitor: "$visitorKey" } } },
      { $group: { _id: "$_id.type", total: { $sum: 1 } } },
    ]),
    Application.countDocuments({ jobId: job._id, status: { $ne: "draft" } }),
  ]);

  const counts = Object.fromEntries(events.map((e) => [e._id, e.total]));

  return {
    impressions: counts.impression ?? 0,
    clicks: counts.click ?? 0,
    startedApps: counts.apply_started ?? 0,
    finishedApps,
  };
};