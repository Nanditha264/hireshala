import connectDB from "../config/db.config.js";
import { seedPricingModels } from "../modules/admin/content-management/helpers/seed-pricing.helper.js";
import { seedBanners } from "../modules/admin/content-management/helpers/seed-banners.helper.js";
import mongoose from "mongoose";
import logger from "../config/logger.config.js";

const run = async () => {
  let hasFailed = false;
  try {
    logger.info("Starting database seeding process...");
    await connectDB();
    await seedPricingModels();
    await seedBanners();
    logger.info("✅ Database seeding completed successfully.");
  } catch (error) {
    logger.error("❌ Database seeding failed:", error);
    hasFailed = true;
  } finally {
    await mongoose.connection.close();
    logger.info("MongoDB connection closed.");
    process.exit(hasFailed ? 1 : 0);
  }
};

await run();