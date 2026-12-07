import mongoose from "mongoose";
import { pathToFileURL } from "node:url";
import connectDB from "../src/config/db.config.js";
import Recruiter from "../src/modules/recruiter/models/recruiter.model.js";
import {
  buildPrefixedId,
  generatePrefixedId,
  isDuplicateErrorForField,
} from "../src/modules/auth/utils/student-id.util.js";

const RECRUITER_UNIQUE_ID_PREFIX = "HSR";
const missingRecruiterUniqueIdFilter = {
  $or: [
    { recruiterUniqueId: { $exists: false } },
    { recruiterUniqueId: null },
    { recruiterUniqueId: "" },
  ],
};

const backfillRecruiter = async (RecruiterModel, recruiter) => {
  const filter = {
    _id: recruiter._id,
    ...missingRecruiterUniqueIdFilter,
  };
  let recruiterUniqueId = buildPrefixedId(
    recruiter._id,
    RECRUITER_UNIQUE_ID_PREFIX
  );

  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      const result = await RecruiterModel.updateOne(filter, {
        $set: { recruiterUniqueId },
      });
      return result.matchedCount > 0;
    } catch (error) {
      if (
        !isDuplicateErrorForField(error, "recruiterUniqueId") ||
        attempt === 4
      ) {
        throw error;
      }
      recruiterUniqueId = generatePrefixedId(RECRUITER_UNIQUE_ID_PREFIX);
    }
  }
};

export const backfillRecruiterIds = async ({
  dryRun = !process.argv.includes("--apply"),
  connect = connectDB,
  RecruiterModel = Recruiter,
  close = () => mongoose.connection.close(),
  log = console.log,
} = {}) => {
  await connect();

  try {
    if (!dryRun) {
      await RecruiterModel.createIndexes();
    }

    const cursor = RecruiterModel.find(missingRecruiterUniqueIdFilter)
      .select("_id")
      .lean()
      .cursor();
    let count = 0;

    for await (const recruiter of cursor) {
      if (dryRun || (await backfillRecruiter(RecruiterModel, recruiter))) {
        count += 1;
      }
    }

    log(
      dryRun
        ? `Dry run: ${count} recruiter IDs would be backfilled. Use --apply to persist them.`
        : `Backfilled ${count} recruiter IDs.`
    );
    return count;
  } finally {
    await close();
  }
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    await backfillRecruiterIds();
  } catch (error) {
    console.error("Recruiter ID backfill failed:", error);
    process.exitCode = 1;
  }
}
