
import PricingModel, { PRICING_KEYS } from "../models/pricing-model.model.js";
import logger from "../../../../config/logger.config.js";

const defaultPricingModels = [
  {
    key: PRICING_KEYS.INTERNSHIP_PROGRAM,
    name: "Internship Program",
    description:
      "Guaranteed 8-week structured internship with live industry projects.",
    currency: "INR",
    isActive: true,
    disabledDescription: "Internship program applications are currently closed. New batches will open soon.",
  },
  {
    key: PRICING_KEYS.CAREER_LAUNCHPAD,
    name: "Career Launchpad",
    description:
      "Complete end-to-end fullstack engineering bootcamp with internship.",
    currency: "INR",
    isActive: true,
    disabledDescription: "Corporate Launchpad registrations are currently paused for this cohort.",
  },
  {
    key: PRICING_KEYS.CAREER_GUIDANCE,
    name: "Career Guidance",
    description:
      "1-on-1 personalized mentorship sessions, resume teardowns, and career guidance.",
    price: 199,
    currency: "INR",
    isActive: true,
  },
  {
    key: PRICING_KEYS.JOB_POSTING,
    name: "Job Posting",
    description:
      "Executive hiring and fast-track candidate pipeline service for premium recruiters.",
    price: 799,
    currency: "INR",
    isActive: true,
  },
  {
    key: PRICING_KEYS.PREMIUM_OPPORTUNITY,
    name: "Premium Opportunity Application",
    description:
      "One-time fee to apply to a Managed by Hireshala job or internship.",
    price: 199,
    currency: "INR",
    isActive: true,
  },
];

export const seedPricingModels = async () => {
  try {
    const count = await PricingModel.countDocuments();

    if (count === 0) {
      logger.info(
        "No pricing models found. Seeding default pricing models..."
      );

      await PricingModel.insertMany(defaultPricingModels);

      logger.info("Default pricing models seeded successfully.");
      return;
    }

    // Add only missing pricing records.
    // Never overwrite existing admin-managed records.
    const existingKeys = new Set(
      (await PricingModel.find().select("key").lean()).map(
        (pricing) => pricing.key
      )
    );

    const missing = defaultPricingModels.filter(
      (pricing) => !existingKeys.has(pricing.key)
    );

    if (missing.length > 0) {
      await PricingModel.insertMany(missing);

      logger.info(
        `Added missing pricing models: ${missing
          .map((pricing) => pricing.key)
          .join(", ")}`
      );
    }
  } catch (error) {
    logger.error("Error seeding default pricing models:", error);
  }
};
