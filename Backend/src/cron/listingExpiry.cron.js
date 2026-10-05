import cron from "node-cron";

import { expireJobsService } from "../modules/job/services/job.service.js";
import { closeExpiredInternshipsService } from "../modules/internship/services/internship.service.js";

cron.schedule("*/5 * * * *", async () => {
  try {
    console.log("Running listing expiry cron...");

    await expireJobsService();
    await closeExpiredInternshipsService();

    console.log("Listing expiry cron completed.");
  } catch (error) {
    console.error("Listing expiry cron failed:", error.message);
  }
});
