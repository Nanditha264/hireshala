import PricingModel, { PRICING_KEYS } from "../models/pricing-model.model.js";
import logger from "../../../../config/logger.config.js";

const defaultPricingModels = [
  {
    key: PRICING_KEYS.INTERNSHIP_PROGRAM,
    name: "Internship Program",
    description: "Guaranteed 8-week structured internship with live industry projects.",
    price: 10000,
    currency: "INR",
    isActive: true,
  },
  {
    key: PRICING_KEYS.CAREER_LAUNCHPAD,
    name: "Career Launchpad",
    description: "Complete end-to-end fullstack engineering bootcamp with internship.",
    price: 200000,
    currency: "INR",
    isActive: true,
  },
  {
    key: PRICING_KEYS.CAREER_GUIDANCE,
    name: "Career Guidance",
    description: "1-on-1 personalized mentorship sessions, resume teardowns, and career guidance.",
    price: 199,
    currency: "INR",
    isActive: true,
  },
  {
    key: PRICING_KEYS.JOB_POSTING,
    name: "Job Posting",
    description: "Executive hiring and fast-track candidate pipeline service for premium recruiters.",
    price: 799,
    currency: "INR",
    isActive: true,
  },
];

export const seedPricingModels = async () => {
  try {
    const count = await PricingModel.countDocuments();
    if (count === 0) {
      logger.info("No pricing models found. Seeding default pricing models...");
      await PricingModel.insertMany(defaultPricingModels);
      logger.info("Default pricing models seeded successfully.");
    }
  } catch (error) {
    logger.error("Error seeding default pricing models:", error);
  }
};
