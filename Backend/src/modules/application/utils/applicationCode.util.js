import ApiError from "../../../utils/apiError.util.js";
import Application from "../models/application.model.js";
import ApplicationCounter from "../models/applicationCounter.model.js";

const BACKFILL_KEY = "application_code_backfill_v2";
const LEGACY_APPLICATION_CODE_PATTERN = /^APP-(\d{4})-(\d{5})$/;
const APPLICATION_CODE_PATTERN = /^APP-(\d{2})-(\d{2,})$/;
const counterKeyForYear = (year) =>
  `application_code_${String(year).slice(-2)}`;
let backfillPromise = null;

export const formatApplicationCode = (year, sequence) => {
  const numericYear = Number(year);
  const numericSequence = Number(sequence);
  if (!Number.isInteger(numericYear) || numericYear < 1000 || numericYear > 9999) {
    throw new RangeError("Application code year must be a four-digit year.");
  }
  if (
    !Number.isSafeInteger(numericSequence) ||
    numericSequence < 1
  ) {
    throw new RangeError("Application code sequence must be a positive safe integer.");
  }

  return `APP-${String(numericYear).slice(-2)}-${String(numericSequence).padStart(2, "0")}`;
};

const resolveApplicationDate = (application) => {
  for (const value of [application?.appliedAt, application?.createdAt]) {
    if (!value) continue;
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) return date;
  }

  const objectId = String(application?._id || "");
  if (/^[\da-f]{24}$/i.test(objectId)) {
    return new Date(Number.parseInt(objectId.slice(0, 8), 16) * 1000);
  }

  throw new TypeError(
    `Cannot determine application year for ${objectId || "application"}.`,
  );
};

export const resolveApplicationYear = (application) =>
  resolveApplicationDate(application).getUTCFullYear();

const incrementYearSequence = async (year) => {
  const filter = { key: counterKeyForYear(year) };
  const update = { $inc: { sequence: 1 } };
  let counter;

  try {
    counter = await ApplicationCounter.findOneAndUpdate(filter, update, {
      new: true,
      upsert: true,
      setDefaultsOnInsert: true,
    });
  } catch (error) {
    if (error?.code !== 11000) throw error;
    counter = await ApplicationCounter.findOneAndUpdate(filter, update, {
      new: true,
    });
  }

  const sequence = Number(counter?.sequence);
  if (!Number.isSafeInteger(sequence) || sequence < 1) {
    throw new ApiError(500, "Unable to generate application code.");
  }

  return sequence;
};

const generateNextApplicationCode = async (year) => {
  const sequence = await incrementYearSequence(year);
  return formatApplicationCode(year, sequence);
};

export const backfillLegacyApplicationCodes = async () => {
  const marker = await ApplicationCounter.findOne({ key: BACKFILL_KEY }).lean();
  if (marker?.sequence >= 1) {
    return { skipped: true, updatedCount: 0 };
  }

  const applications = await Application.find({})
    .select("_id applicationCode appliedAt createdAt")
    .sort({ appliedAt: 1, createdAt: 1, _id: 1 })
    .lean();
  const maxSequenceByCounterKey = new Map();
  const applicationsToBackfill = [];
  const existingCodesToUpdate = [];
  const yearsWithLegacyCounters = new Set();
  const normalizedCodes = new Map();

  for (const application of applications) {
    const existingCode = application.applicationCode;
    if (existingCode) {
      const legacyMatch = LEGACY_APPLICATION_CODE_PATTERN.exec(existingCode);
      const currentMatch = APPLICATION_CODE_PATTERN.exec(existingCode);
      let year;
      let sequence;
      let normalizedCode;

      if (legacyMatch) {
        year = Number(legacyMatch[1]);
        sequence = Number(legacyMatch[2]);
        normalizedCode = formatApplicationCode(year, sequence);
        yearsWithLegacyCounters.add(year);
        existingCodesToUpdate.push({
          application,
          existingCode,
          normalizedCode,
        });
      } else if (currentMatch) {
        year = resolveApplicationYear(application);
        sequence = Number(currentMatch[2]);
        if (String(year).slice(-2) !== currentMatch[1] || sequence < 1) {
          throw new Error(
            `Invalid application code "${existingCode}" on application ${application._id}.`,
          );
        }
        normalizedCode = existingCode;
      } else {
        throw new Error(
          `Invalid application code "${existingCode}" on application ${application._id}.`,
        );
      }

      if (normalizedCodes.has(normalizedCode)) {
        throw new Error(
          `Duplicate application code "${normalizedCode}" would result from backfill.`,
        );
      }
      normalizedCodes.set(normalizedCode, application._id);

      const counterKey = counterKeyForYear(year);
      maxSequenceByCounterKey.set(
        counterKey,
        Math.max(maxSequenceByCounterKey.get(counterKey) || 0, sequence),
      );
      continue;
    }

    applicationsToBackfill.push({
      application,
      year: resolveApplicationYear(application),
    });
  }

  for (const year of yearsWithLegacyCounters) {
    const legacyCounter = await ApplicationCounter.findOne({
      key: `application_code_${year}`,
    }).lean();
    const counterKey = counterKeyForYear(year);
    maxSequenceByCounterKey.set(
      counterKey,
      Math.max(
        maxSequenceByCounterKey.get(counterKey) || 0,
        Number(legacyCounter?.sequence) || 0,
      ),
    );
  }

  for (const [key, sequence] of maxSequenceByCounterKey.entries()) {
    await ApplicationCounter.updateOne(
      { key },
      { $max: { sequence } },
      { upsert: true, setDefaultsOnInsert: true },
    );
  }

  let updatedCount = 0;
  for (const { application, existingCode, normalizedCode } of existingCodesToUpdate) {
    const result = await Application.updateOne(
      { _id: application._id, applicationCode: existingCode },
      { $set: { applicationCode: normalizedCode } },
    );
    updatedCount += Number(result?.modifiedCount ?? result?.nModified ?? 0);
  }

  const missingCodeFilter = {
    $or: [
      { applicationCode: { $exists: false } },
      { applicationCode: null },
      { applicationCode: "" },
    ],
  };
  for (const { application, year } of applicationsToBackfill) {
    const applicationCode = await generateNextApplicationCode(year);
    const result = await Application.updateOne(
      { _id: application._id, ...missingCodeFilter },
      { $set: { applicationCode } },
    );
    updatedCount += Number(result?.modifiedCount ?? result?.nModified ?? 0);
  }

  await ApplicationCounter.updateOne(
    { key: BACKFILL_KEY },
    { $set: { sequence: 1 } },
    { upsert: true, setDefaultsOnInsert: true },
  );

  return { skipped: false, updatedCount };
};

export const ensureLegacyApplicationCodesBackfilled = () => {
  if (!backfillPromise) {
    backfillPromise = backfillLegacyApplicationCodes().catch((error) => {
      backfillPromise = null;
      throw error;
    });
  }

  return backfillPromise;
};

export const generateApplicationCode = async (appliedAt = new Date()) => {
  await ensureLegacyApplicationCodesBackfilled();
  const date = new Date(appliedAt);
  if (Number.isNaN(date.getTime())) {
    throw new TypeError("A valid application date is required to generate an application code.");
  }
  return generateNextApplicationCode(date.getUTCFullYear());
};

export const resetApplicationCodeBackfillForTests = () => {
  backfillPromise = null;
};
