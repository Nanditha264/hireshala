import connectDB from "../config/db.config.js";
import mongoose from "mongoose";
import logger from "../config/logger.config.js";
import User from "../modules/auth/models/user.model.js";
import Candidate from "../modules/candidate/models/candidate.model.js";
import Company from "../modules/company/models/company.model.js";
import InternshipEnrollment from "../modules/admin/enrollment-management/models/internship-enrollment.model.js";
import Recruiter from "../modules/recruiter/models/recruiter.model.js";

const studentMockData = [
  { firstName: "Rohan", lastName: "Sharma", email: "rohan.sharma@gmail.com", phone: "+91 9876543210", status: "COMPLETED", timeCycle: 32 },
  { firstName: "Anjanay", lastName: "Verma", email: "anjanay.verma@gmail.com", phone: "+91 9123456780", status: "COMPLETED", timeCycle: 21 },
  { firstName: "Vikram", lastName: "Singh", email: "vikram.singh@gmail.com", phone: "+91 9988776655", status: "PENDING", timeCycle: 2 },
  { firstName: "Neha", lastName: "Patel", email: "neha.patel@gmail.com", phone: "+91 9900112233", status: "PENDING", timeCycle: 35 },
  { firstName: "Arjun", lastName: "Mehta", email: "arjun.mehta@gmail.com", phone: "+91 9778899001", status: "ONGOING", timeCycle: 30 },
  { firstName: "Sneha", lastName: "Iyer", email: "sneha.iyer@gmail.com", phone: "+91 9456781230", status: "COMPLETED", timeCycle: 21 },
  { firstName: "Sakshi", lastName: "Mehra", email: "sakshi.mehra@gmail.com", phone: "+91 9426781235", status: "RUNNING", timeCycle: 17 },
  { firstName: "Ananya", lastName: "Kapoor", email: "ananya.kapoor@gmail.com", phone: "+91 9556791230", status: "PENDING", timeCycle: 19 },
  { firstName: "Mohan", lastName: "Verma", email: "mohan.verma@gmail.com", phone: "+91 9356681230", status: "PENDING", timeCycle: 20 },
  { firstName: "Sumanth", lastName: "Reddy", email: "sumanth.reddy@gmail.com", phone: "+91 9246751460", status: "PENDING", timeCycle: 13 },
];

const companyMockData = [
  { organizationName: "Razorpay", officialEmail: "contact@razorpay.com", contactNumber: "9876543210", location: "Bangalore", registrationDate: new Date() },
  { organizationName: "Google", officialEmail: "jobs@google.com", contactNumber: "9876543211", location: "Hyderabad", registrationDate: new Date() },
  { organizationName: "Microsoft", officialEmail: "careers@microsoft.com", contactNumber: "9876543212", location: "Noida", registrationDate: new Date() },
  { organizationName: "Meta", officialEmail: "info@meta.com", contactNumber: "9876543213", location: "Gurugram", registrationDate: new Date() },
  { organizationName: "Amazon", officialEmail: "talent@amazon.com", contactNumber: "9876543214", location: "Chennai", registrationDate: new Date() },
];

const run = async () => {
  let hasFailed = false;
  try {
    logger.info("Connecting to database...");
    await connectDB();

    logger.info("Clearing existing mock data...");
    // Clear previously seeded enrollments for these mock users
    const mockEmails = studentMockData.map((s) => s.email);
    const existingUsers = await User.find({ email: { $in: mockEmails } }).select("_id");
    const existingUserIds = existingUsers.map((u) => u._id);

    const existingCandidates = await Candidate.find({ userId: { $in: existingUserIds } }).select("_id");
    const existingCandidateIds = existingCandidates.map((c) => c._id);

    await InternshipEnrollment.deleteMany({ candidateId: { $in: existingCandidateIds } });
    await Candidate.deleteMany({ _id: { $in: existingCandidateIds } });
    await User.deleteMany({ _id: { $in: existingUserIds } });

    // Seed recruiter & companies if needed
    let recruiter = await Recruiter.findOne();
    if (!recruiter) {
      logger.info("Creating dummy recruiter for company createdBy field...");
      const recruiterUser = await User.create({
        email: "recruiter.seed@hireshala.com",
        password: "Password123",
        role: "recruiter",
        provider: "LOCAL",
      });
      recruiter = await Recruiter.createWithRecruiterUniqueId({
        userId: recruiterUser._id,
        firstName: "Recruiter",
        lastName: "Seeder",
        companyName: "Hireshala",
        contactNumber: "+91 9999999999",
      });
    }

    logger.info("Seeding companies...");
    for (const comp of companyMockData) {
      const exists = await Company.findOne({ officialEmail: comp.officialEmail });
      if (!exists) {
        await Company.create({
          ...comp,
          createdBy: recruiter._id,
        });
      }
    }

    logger.info("Seeding students & enrollments...");
    for (const student of studentMockData) {
      const user = await User.createStudentAccount({
        email: student.email,
        password: "Password123",
        role: "student",
        provider: "LOCAL",
      });

      const candidate = await Candidate.create({
        userId: user._id,
        firstName: student.firstName,
        lastName: student.lastName,
        personal: {
          contactNumber: student.phone,
        },
      });

      await InternshipEnrollment.create({
        candidateId: candidate._id,
        status: student.status,
        timeCycle: student.timeCycle,
      });
    }

    logger.info("✅ Database seeded successfully with premium internship program enrollments.");
  } catch (error) {
    logger.error("❌ Seeding failed:", error);
    hasFailed = true;
  } finally {
    await mongoose.connection.close();
    logger.info("MongoDB connection closed.");
    process.exit(hasFailed ? 1 : 0);
  }
};

void run();
