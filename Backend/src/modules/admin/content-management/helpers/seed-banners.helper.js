import Banner, { PORTALS, BANNER_TYPES, BANNER_STATUS } from "../models/banner.model.js";
import logger from "../../../../config/logger.config.js";

const defaultBanners = [
  // Student Portal Placements
  {
    title: "Dashboard Top Banner",
    portal: PORTALS.STUDENT_PORTAL,
    type: BANNER_TYPES.SINGLE_BANNER,
    status: BANNER_STATUS.ACTIVE,
    description: "Welcome Back! Complete Your Technical Skill Assessment",
    heading: "Welcome Back! Complete Your Technical Skill Assessment",
    subHeading: "Let's practice and prepare for your target tech roles.",
    ctaText: "Start Assessment",
    ctaUrl: "https://hireshala.com/student/assessment",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto",
    order: 1,
  },
  {
    title: "Internship Program Banner",
    portal: PORTALS.STUDENT_PORTAL,
    type: BANNER_TYPES.SINGLE_BANNER,
    status: BANNER_STATUS.ACTIVE,
    description: "Guaranteed 8-Week Industry Internship Batch",
    heading: "Guaranteed 8-Week Industry Internship Batch",
    subHeading: "Work on live projects and get certified.",
    ctaText: "Join Program",
    ctaUrl: "https://hireshala.com/student/internship",
    imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto",
    order: 2,
  },
  {
    title: "Career Launchpad Banner",
    portal: PORTALS.STUDENT_PORTAL,
    type: BANNER_TYPES.SINGLE_BANNER,
    status: BANNER_STATUS.ACTIVE,
    description: "16-Week Intensive Fullstack Engineering Bootcamp",
    heading: "16-Week Intensive Fullstack Engineering Bootcamp",
    subHeading: "Learn from industry experts and land a job.",
    ctaText: "Apply Now",
    ctaUrl: "https://hireshala.com/student/launchpad",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto",
    order: 3,
  },
  {
    title: "Career Guidance Banner",
    portal: PORTALS.STUDENT_PORTAL,
    type: BANNER_TYPES.SINGLE_BANNER,
    status: BANNER_STATUS.ACTIVE,
    description: "Book 1-on-1 Resume Teardown with Staff Engineers",
    heading: "Book 1-on-1 Resume Teardown with Staff Engineers",
    subHeading: "Get personalized feedback and ATS resume optimization.",
    ctaText: "Book Session",
    ctaUrl: "https://hireshala.com/student/guidance",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto",
    order: 4,
  },

  // Public Website Placements
  {
    title: "Hero Main Banner",
    portal: PORTALS.PUBLIC_WEBSITE,
    type: BANNER_TYPES.SINGLE_BANNER,
    status: BANNER_STATUS.ACTIVE,
    description: "Launch Your Career in Tech with Top Companies",
    heading: "Launch Your Career in Tech with Top Companies",
    subHeading: "Find the best jobs and internships tailored for you.",
    ctaText: "Explore Jobs",
    ctaUrl: "https://hireshala.com/jobs",
    imageUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto",
    order: 1,
  },
  {
    title: "Featured Companies Banner",
    portal: PORTALS.PUBLIC_WEBSITE,
    type: BANNER_TYPES.SINGLE_BANNER,
    status: BANNER_STATUS.ACTIVE,
    description: "200+ Hiring Partners Hiring Active Talent",
    heading: "200+ Hiring Partners Hiring Active Talent",
    subHeading: "Get your profile viewed by top recruiters directly.",
    ctaText: "View Companies",
    ctaUrl: "https://hireshala.com/companies",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto",
    order: 2,
  },

  // Recruiter Portal Placements
  {
    title: "Employer Welcome Banner",
    portal: PORTALS.RECRUITER_PORTAL,
    type: BANNER_TYPES.SINGLE_BANNER,
    status: BANNER_STATUS.ACTIVE,
    description: "Hire Pre-Vetted Fullstack & Data Engineers in 7 Days",
    heading: "Hire Pre-Vetted Fullstack & Data Engineers in 7 Days",
    subHeading: "Get instant access to top 1% tech talent.",
    ctaText: "Hire Now",
    ctaUrl: "https://hireshala.com/recruiter/hire",
    imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto",
    order: 1,
  },
  {
    title: "Hiring Drive Banner",
    portal: PORTALS.RECRUITER_PORTAL,
    type: BANNER_TYPES.SINGLE_BANNER,
    status: BANNER_STATUS.ACTIVE,
    description: "Schedule Exclusive Campus Placement Drives for Q3",
    heading: "Schedule Exclusive Campus Placement Drives for Q3",
    subHeading: "Connect with premium colleges and hire in bulk.",
    ctaText: "Schedule Drive",
    ctaUrl: "https://hireshala.com/recruiter/drives",
    imageUrl: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto",
    order: 2,
  },
];

export const seedBanners = async () => {
  try {
    const count = await Banner.countDocuments();
    if (count === 0) {
      logger.info("No banners found. Seeding default banners...");
      await Banner.insertMany(defaultBanners);
      logger.info("Default banners seeded successfully.");
    } else {
      logger.info(`Banners already exist in the database (count: ${count}). Skipping seeding.`);
    }
  } catch (error) {
    logger.error("Error seeding default banners:", error);
  }
};
