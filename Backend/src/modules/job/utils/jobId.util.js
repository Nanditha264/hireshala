import ApiError from "../../../utils/apiError.util.js";
import logger from "../../../config/logger.config.js";
import JobCounter from "../models/jobCounter.model.js";

const COUNTER_KEY = "JOB_ID";
const JOB_ID_PATTERN = /^HSPJ(\d+)$/;

let initializationPromise = null;
let backfillPromise = null;

export const formatJobId = (sequence) =>
  `HSPJ${String(sequence).padStart(2, "0")}`;

const getMaxAssignedSequence = async () => {
  const { default: Job } = await import("../models/job.model.js");
  const jobs = await Job.find({ jobId: { $exists: true } })
    .select("jobId")
    .lean();

  return jobs.reduce((max, job) => {
    const match = JOB_ID_PATTERN.exec(job.jobId || "");
    return match ? Math.max(max, Number(match[1])) : max;
  }, 0);
};

const ensureCounterInitialized = () => {
  if (!initializationPromise) {
    initializationPromise = (async () => {
      const maxSequence = await getMaxAssignedSequence();

      await JobCounter.updateOne(
        { key: COUNTER_KEY },
        { $max: { sequence: maxSequence } },
        { upsert: true, setDefaultsOnInsert: true },
      );
    })().catch((error) => {
      initializationPromise = null;
      throw error;
    });
  }

  return initializationPromise;
};

export const generateJobId = async () => {
  await ensureCounterInitialized();

  const counter = await JobCounter.findOneAndUpdate(
    { key: COUNTER_KEY },
    { $inc: { sequence: 1 } },
    { new: true, upsert: true, setDefaultsOnInsert: true },
  );

  if (!counter) {
    throw new ApiError(500, "Unable to generate job ID.");
  }

  return formatJobId(counter.sequence);
};

const runLegacyJobBackfill = async () => {
  const { default: Job } = await import("../models/job.model.js");

  await ensureCounterInitialized();

  const legacyJobs = await Job.find({ jobId: { $exists: false } })
    .select("_id")
    .sort({ createdAt: 1, _id: 1 })
    .lean();

  for (const legacyJob of legacyJobs) {
    const jobId = await generateJobId();

    await Job.updateOne(
      { _id: legacyJob._id, jobId: { $exists: false } },
      { $set: { jobId } },
    );
  }
};

export const backfillLegacyJobIds = () => {
  if (!backfillPromise) {
    backfillPromise = runLegacyJobBackfill().catch((error) => {
      backfillPromise = null;
      logger.warn("Legacy job ID backfill failed", {
        message: error.message,
      });
    });
  }

  return backfillPromise;
};
