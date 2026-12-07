import ApiError from "./apiError.util.js";
import logger from "../config/logger.config.js";

/**
 * Creates an atomic, concurrency-safe sequence ID generator and legacy backfill
 * helper backed by a Mongoose counter model.
 */
export const createSequenceIdGenerator = ({
  counterModel,
  counterKey,
  prefix,
  padLength = 2,
  getModel,
  idField,
  entityLabel = "record",
  buildMissingFilter = (field) => ({ [field]: { $exists: false } }),
}) => {
  const escapedPrefix = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const idPattern = new RegExp(`^${escapedPrefix}(\\d+)$`);

  let initializationPromise = null;
  let backfillPromise = null;

  const formatId = (sequence) =>
    `${prefix}${String(sequence).padStart(padLength, "0")}`;

  const getMaxAssignedSequence = async () => {
    const Model = await getModel();
    const docs = await Model.find({ [idField]: { $exists: true } })
      .select(idField)
      .lean();

    return docs.reduce((max, doc) => {
      const match = idPattern.exec(doc?.[idField] || "");
      return match ? Math.max(max, Number(match[1])) : max;
    }, 0);
  };

  const ensureCounterInitialized = () => {
    if (!initializationPromise) {
      initializationPromise = (async () => {
        const maxSequence = await getMaxAssignedSequence();

        await counterModel.updateOne(
          { key: counterKey },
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

  const generateId = async () => {
    await ensureCounterInitialized();

    const counter = await counterModel.findOneAndUpdate(
      { key: counterKey },
      { $inc: { sequence: 1 } },
      { new: true, upsert: true, setDefaultsOnInsert: true },
    );

    if (!counter) {
      throw new ApiError(500, `Unable to generate ${entityLabel} ID.`);
    }

    return formatId(counter.sequence);
  };

  const runLegacyBackfill = async () => {
    const Model = await getModel();

    await ensureCounterInitialized();

    const missingFilter = buildMissingFilter(idField);
    const legacyDocs = await Model.find(missingFilter)
      .select("_id")
      .sort({ createdAt: 1, _id: 1 })
      .lean();

    for (const legacyDoc of legacyDocs) {
      const generatedId = await generateId();

      await Model.updateOne(
        { _id: legacyDoc._id, ...missingFilter },
        { $set: { [idField]: generatedId } },
      );
    }
  };

  const backfillLegacyIds = () => {
    if (!backfillPromise) {
      backfillPromise = runLegacyBackfill().catch((error) => {
        backfillPromise = null;
        logger.warn(`Legacy ${entityLabel} ID backfill failed`, {
          message: error.message,
        });
      });
    }

    return backfillPromise;
  };

  return {
    formatId,
    generateId,
    backfillLegacyIds,
  };
};
