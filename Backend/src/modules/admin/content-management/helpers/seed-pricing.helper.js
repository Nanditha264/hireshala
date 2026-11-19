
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
    name: "Career Support",
    description:
      "1-on-1 personalized mentorship sessions, resume teardowns, and career guidance.",
    price: 199,
    currency: "INR",
    isActive: true,
    disabledDescription: "Career Support plans are currently unavailable for new subscriptions.",
    plans: {
      oneMonth: {
        price: 199,
        isAvailable: true,
        label: "1 month plan",
        description: "Ongoing support for 1 month.",
        features: [
          "Resume & Profile Support",
          "1 on 1 Career Guidance",
          "Direct WhatsApp & Call Support",
          "Opportunity Updates",
        ],
      },
      threeMonths: {
        price: 499,
        isAvailable: true,
        label: "3 months plan",
        description: "Ongoing support for 3 months.",
        features: [
          "Full Resume & ATS Optimization",
          "1 on 1 Career Guidance",
          "Curated Opportunity Updates",
          "Interview Preparation",
          "Direct WhatsApp & Call Support",
        ],
      },
      sixMonths: {
        price: 599,
        isAvailable: true,
        label: "6 months plan",
        description: "Ongoing support for 6 months.",
        features: [
          "Full ATS Resume Rebuild",
          "Regular 1 on 1 Mentorship",
          "Priority Opportunity Updates",
          "Mock Interviews & Feedback",
          "Direct WhatsApp & Call Support",
        ],
      },
      oneYear: {
        price: 999,
        isAvailable: true,
        label: "1 year plan",
        description: "Ongoing support for 12 months.",
        features: [
          "Complete Career Transformation",
          "Unlimited 1 on 1 Guidance Sessions",
          "Priority Placement Assistance",
          "Mock Interviews & Feedback",
          "Dedicated Career Mentor",
        ],
      },
    },
  },
  {
    key: PRICING_KEYS.FREE_JOB_POST,
    name: "Free Job Post",
    description: "Monthly posting and application limits for recruiters.",
    currency: "INR",
    price: 0,
    jobPostsPerMonth: 5,
    applicationsPerJob: 50,
    postLiveDuration: 30,
    isActive: true,
    disabledDescription: "Free job posting is currently disabled. Please contact support or check back later.",
  },
  {
    key: PRICING_KEYS.PAID_JOB_POST,
    name: "Paid Job Post",
    description: "Price, application capacity and visibility for premium recruiter posts.",
    price: 2999,
    currency: "INR",
    applicationCapacity: "Set a limit",
    applicationsPerJob: 1000,
    visibilityDuration: 30,
    isActive: true,
    disabledDescription: "Paid job posts are temporarily disabled while we upgrade our recruiter payment portal.",
  },
  {
    key: PRICING_KEYS.JOB_POSTING,
    name: "Job Posting",
    description:
      "Executive hiring and fast-track candidate pipeline service for premium recruiters.",
    price: 2999,
    currency: "INR",
    isActive: true,
  },
  {
    key: PRICING_KEYS.PREMIUM_OPPORTUNITY,
    name: "Premium Opportunities",
    description:
      "One-time fee to apply to a Managed by Hireshala job or internship.",
    price: 199,
    currency: "INR",
    isActive: true,
    disabledDescription: "Premium Opportunity applications are temporarily disabled. Please check regular listings.",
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
