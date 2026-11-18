import mongoose from "mongoose";
import env from "./env.config.js";
import logger from "./logger.config.js";
import { seedEmailSettingsFromEnv } from "../modules/admin/settings/services/smtpEmailConfig.service.js";

mongoose.set("strictQuery", true);

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 30000,
    });

    logger.info(`✅ MongoDB Connected: ${connection.connection.host}`);
    await seedEmailSettingsFromEnv(); // Seed email settings from environment variables  
  } catch (error) {
     logger.error("❌ MongoDB Connection Error");
     logger.error(error.message);

    process.exit(1);
  }
};

export default connectDB;