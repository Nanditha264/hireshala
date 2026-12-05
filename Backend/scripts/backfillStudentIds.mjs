import mongoose from "mongoose";
import connectDB from "../src/config/db.config.js";
import { ROLES } from "../src/constants/roles.constant.js";
import User from "../src/modules/auth/models/user.model.js";
import {
  buildStudentId,
  generateStudentId,
  isStudentIdDuplicateError,
} from "../src/modules/auth/utils/student-id.util.js";

const missingStudentIdFilter = {
  role: { $in: [ROLES.STUDENT, ROLES.CANDIDATE] },
  $or: [
    { studentId: { $exists: false } },
    { studentId: null },
    { studentId: "" },
  ],
};

const backfillUser = async (UserModel, user) => {
  const filter = {
    _id: user._id,
    $or: [
      { studentId: { $exists: false } },
      { studentId: null },
      { studentId: "" },
    ],
  };
  let studentId = buildStudentId(user._id);

  for (let attempt = 0; attempt < 5; attempt += 1) {
    try {
      const result = await UserModel.updateOne(filter, { $set: { studentId } });
      return result.matchedCount > 0;
    } catch (error) {
      if (!isStudentIdDuplicateError(error) || attempt === 4) {
        throw error;
      }
      studentId = generateStudentId();
    }
  }
};

export const backfillStudentIds = async ({
  dryRun = !process.argv.includes("--apply"),
  connect = connectDB,
  UserModel = User,
  close = () => mongoose.connection.close(),
  log = console.log,
} = {}) => {
  await connect();

  try {
    if (!dryRun) {
      await UserModel.createIndexes();
    }

    const cursor = UserModel.find(missingStudentIdFilter).select("_id").lean().cursor();
    let count = 0;

    for await (const user of cursor) {
      if (dryRun || (await backfillUser(UserModel, user))) {
        count += 1;
      }
    }

    log(
      dryRun
        ? `Dry run: ${count} student IDs would be backfilled. Use --apply to persist them.`
        : `Backfilled ${count} student IDs.`
    );
    return count;
  } finally {
    await close();
  }
};

try {
  await backfillStudentIds();
} catch (error) {
  console.error("Student ID backfill failed:", error);
  process.exitCode = 1;
}
