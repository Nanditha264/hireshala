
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
        sessions: 2,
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
        sessions: 5,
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
        sessions: 10,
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
        sessions: 20,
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

// The profiles candidates could pick before they became editable. Used to fill an
// existing Corporate Launchpad record that has never had profiles, so nothing
// disappears from the candidate form. Admin edits are never overwritten.
export const DEFAULT_LAUNCHPAD_CANDIDATE_TYPE = "Student / Fresher / Experienced";
export const DEFAULT_LAUNCHPAD_PROFILES = [
  {
    profileName: "Full-Stack Software Engineer",
    locationAndWorkmode: "Hybrid, On-site | Bengaluru, Pune, Hyderabad",
    description:
      "Hybrid and on-site deployment across Bengaluru, Pune, and Hyderabad partner engineering teams. Includes intensive full-stack training followed by guaranteed 60-day deployment.",
  },
  {
    profileName: "Backend & Cloud Engineer",
    locationAndWorkmode: "On-site | Bengaluru, Hyderabad, Delhi NCR",
    description:
      "On-site placement across Bengaluru, Hyderabad, and Delhi NCR technology hubs. Covers scalable APIs, databases, cloud deployment, and production system architecture.",
  },
  {
    profileName: "Data Analytics & AI Engineer",
    locationAndWorkmode: "Hybrid, Remote | Pan India, Mumbai",
    description:
      "Hybrid roles in Mumbai and Bengaluru alongside select Pan India remote cohorts. Focuses on SQL, Python analytics, BI dashboards, and applied ML pipelines.",
  },
  {
    profileName: "Product & Business Analyst",
    locationAndWorkmode: "Hybrid, On-site | Bengaluru, Mumbai, Pune",
    description:
      "Hybrid and on-site deployment across Bengaluru, Mumbai, and Pune product teams. Covers requirement gathering, agile sprint execution, user metrics, and stakeholder delivery.",
  },
  {
    profileName: "Human Resources & Talent Partner",
    locationAndWorkmode: "On-site, Hybrid | Bhopal, Indore, Delhi NCR",
    description:
      "On-site and hybrid roles based out of Bhopal, Indore, and Delhi NCR corporate offices. Covers end-to-end tech recruitment, HR operations, onboarding, and employee engagement.",
  },
];

const backfillLaunchpadProfiles = async () => {
  await PricingModel.updateOne(
    { key: PRICING_KEYS.CAREER_LAUNCHPAD, profiles: { $exists: false } },
    { $set: { profiles: DEFAULT_LAUNCHPAD_PROFILES } }
  );
  // Profiles saved before descriptions existed get the text candidates used to see.
  // A profile that already has a description (even an empty one) is never touched.
  for (const profile of DEFAULT_LAUNCHPAD_PROFILES) {
    await PricingModel.updateOne(
      { key: PRICING_KEYS.CAREER_LAUNCHPAD, "profiles.profileName": profile.profileName },
      { $set: { "profiles.$[p].description": profile.description } },
      { arrayFilters: [{ "p.profileName": profile.profileName, "p.description": { $exists: false } }] }
    );
  }
  await PricingModel.updateOne(
    {
      key: PRICING_KEYS.CAREER_LAUNCHPAD,
      $or: [{ candidateType: { $exists: false } }, { candidateType: null }],
    },
    { $set: { candidateType: DEFAULT_LAUNCHPAD_CANDIDATE_TYPE } }
  );
};

export const seedPricingModels = async () => {
  try {
    const count = await PricingModel.countDocuments();

    if (count === 0) {
      logger.info(
        "No pricing models found. Seeding default pricing models..."
      );

      await PricingModel.insertMany(defaultPricingModels);
      await backfillLaunchpadProfiles();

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

    await backfillLaunchpadProfiles();
  } catch (error) {
    logger.error("Error seeding default pricing models:", error);
  }
};
