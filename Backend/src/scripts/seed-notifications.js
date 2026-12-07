import mongoose from "mongoose";

import connectDB from "../config/db.config.js";
import { ROLES } from "../constants/roles.constant.js";
import User from "../modules/auth/models/user.model.js";
import Notification, { NOTIFICATION_TYPES } from "../modules/notification/models/notification.model.js";

//import dns from "dns";
//dns.setServers(["8.8.8.8", "8.8.4.4"]);

const DEMO_EMAIL = "notifications-demo@hireshala.test";
const RAVI_EMAIL = "ravi.gupta@hireshala.com";
const SEED_KEY = "notification-ui-demo-v1";

const getDemoPassword = () => {
  const password = process.env.NOTIFICATION_SEED_PASSWORD;

  if (!password) {
    throw new Error(
      "NOTIFICATION_SEED_PASSWORD must be set before creating the demo user."
    );
  }

  return password;
};

const ensureDemoUser = async () => {
  let user = await User.findOne({ email: DEMO_EMAIL });

  if (!user) {
    user = await User.createStudentAccount({
      email: DEMO_EMAIL,
      password: getDemoPassword(),
      role: ROLES.CANDIDATE,
      provider: "LOCAL",
      isEmailVerified: true,
      isActive: true,
    });
  }

  return user;
};

const ensureRaviUser = async () => {
  let user = await User.findOne({ email: RAVI_EMAIL });

  if (!user) {
    user = await User.createStudentAccount({
      email: RAVI_EMAIL,
      password: getDemoPassword(),
      role: ROLES.CANDIDATE,
      provider: "LOCAL",
      isEmailVerified: true,
      isActive: true,
    });
  }

  return user;
};

const minutesAgo = (minutes) => new Date(Date.now() - minutes * 60 * 1000);

const buildNotifications = (recipient) => [
  {
    recipient,
    title: "Welcome to HireShala!",
    message: "Welcome to HireShala! Your account has been created successfully. We’re excited to have you with us.",
    type: NOTIFICATION_TYPES.WELCOME,
    isRead: false,
    metadata: { seedKey: SEED_KEY, entityType: "account", action: "VIEW_PROFILE" },
    createdAt: minutesAgo(1),
    updatedAt: minutesAgo(1),
  },
  {
    recipient,
    title: "New Opportunity Match",
    message: "A new internship matching your profile has been posted. Explore and apply now.",
    type: NOTIFICATION_TYPES.OPPORTUNITY_MATCH_FOUND,
    isRead: false,
    metadata: { seedKey: SEED_KEY, entityType: "internship", entityId: "demo-internship-id", action: "VIEW_OPPORTUNITY" },
    createdAt: minutesAgo(2),
    updatedAt: minutesAgo(2),
  },
  {
    recipient,
    title: "New Job Match",
    message: "We found a new job opportunity that aligns with your profile and interests.",
    type: NOTIFICATION_TYPES.JOB_MATCH_FOUND,
    isRead: false,
    metadata: { seedKey: SEED_KEY, entityType: "job", entityId: "demo-job-id", action: "VIEW_JOB" },
    createdAt: minutesAgo(60),
    updatedAt: minutesAgo(60),
  },
  {
    recipient,
    title: "Congratulations!",
    message: "You have received an offer for Web Developer at Google. Review the details in your Applications section.",
    type: NOTIFICATION_TYPES.OFFER_RECEIVED,
    isRead: true,
    metadata: { seedKey: SEED_KEY, entityType: "offer", entityId: "demo-offer-id", action: "VIEW_OFFER", companyName: "Google", role: "Web Developer" },
    createdAt: minutesAgo(180),
    updatedAt: minutesAgo(180),
  },
  {
    recipient,
    title: "Recruiter Viewed Your Profile",
    message: "A recruiter from Amazon recently viewed your profile.",
    type: NOTIFICATION_TYPES.PROFILE_VIEWED,
    isRead: false,
    metadata: { seedKey: SEED_KEY, entityType: "profile", action: "VIEW_PROFILE", companyName: "Amazon" },
    createdAt: minutesAgo(300),
    updatedAt: minutesAgo(300),
  },
  {
    recipient,
    title: "Password Updated",
    message: "Your account password was changed successfully.",
    type: NOTIFICATION_TYPES.PASSWORD_UPDATED,
    isRead: true,
    metadata: { seedKey: SEED_KEY, entityType: "account", action: "VIEW_SECURITY_SETTINGS" },
    createdAt: minutesAgo(480),
    updatedAt: minutesAgo(480),
  },
  {
    recipient,
    title: "Additional Information Requested",
    message: "A recruiter has requested additional details regarding your application.",
    type: NOTIFICATION_TYPES.ADDITIONAL_INFORMATION_REQUESTED,
    isRead: true,
    metadata: { seedKey: SEED_KEY, entityType: "application", entityId: "demo-application-id", action: "VIEW_APPLICATION" },
    createdAt: minutesAgo(24 * 60),
    updatedAt: minutesAgo(24 * 60),
  },
  {
    recipient,
    title: "Profile Viewed",
    message: "A company has viewed and explored your qualifications.",
    type: NOTIFICATION_TYPES.PROFILE_VIEWED,
    isRead: false,
    metadata: { seedKey: SEED_KEY, entityType: "profile", action: "VIEW_PROFILE" },
    createdAt: minutesAgo(2 * 24 * 60),
    updatedAt: minutesAgo(2 * 24 * 60),
  },
];

const buildRaviWelcomeNotification = (recipient) => ({
  recipient,
  title: "Welcome to HireShala, Ravi Gupta!",
  message: "Welcome to HireShala, Ravi Gupta! Your account has been created successfully. We’re excited to have you with us.",
  type: NOTIFICATION_TYPES.WELCOME,
  isRead: false,
  metadata: { seedKey: SEED_KEY, entityType: "account", action: "VIEW_PROFILE", displayName: "Ravi Gupta" },
});

const run = async () => {
  try {
    await connectDB();
    const user = await ensureDemoUser();
    const ravi = await ensureRaviUser();

    await Notification.deleteMany({ "metadata.seedKey": SEED_KEY });
    const notifications = await Notification.insertMany([
      ...buildNotifications(user._id),
      buildRaviWelcomeNotification(ravi._id),
    ]);

    console.log(`Seeded ${notifications.length} notifications.`);
    console.log(`Demo email: ${DEMO_EMAIL}`);
    console.log(`Recipient ID: ${user._id}`);
    console.log(`Ravi Gupta email: ${RAVI_EMAIL}`);
    console.log(`Ravi Gupta ID: ${ravi._id}`);
    console.log("Notification IDs:");
    notifications.forEach((notification) => console.log(`- ${notification._id} (${notification.type})`));
  } finally {
    await mongoose.disconnect();
  }
};

try {
  await run();
} catch (error) {
  console.error("Failed to seed notifications:", error.message);
  process.exitCode = 1;
}
