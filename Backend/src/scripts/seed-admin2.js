import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/db.config.js";
import logger from "../config/logger.config.js";
import { saveAdmin } from "../modules/admin/settings/helpers/seed-admin.helper.js";

const getArgValue = (flag) => {
  const prefix = `${flag}=`;
  const match = process.argv.find((arg) => arg.startsWith(prefix));
  return match ? match.slice(prefix.length) : undefined;
};

const run = async () => {
  let hasFailed = false;
  try {
    logger.info("Starting admin account seed...");
    await connectDB();

    const result = await saveAdmin({
      email: getArgValue("--email"),
      password: getArgValue("--password"),
      name: getArgValue("--name"),
      phone: getArgValue("--phone"),
    });

    if (!result.created) {
      logger.info(`Admin seed skipped: ${result.reason}`);
    }
  } catch (error) {
    logger.error("Admin seed failed:", error);
    hasFailed = true;
  } finally {
    await mongoose.connection.close();
    logger.info("MongoDB connection closed.");
    process.exit(hasFailed ? 1 : 0);
  }
};

await run();

