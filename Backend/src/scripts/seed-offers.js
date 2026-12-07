//import dns from "dns";
//dns.setServers(["8.8.8.8", "8.8.4.4"]);

import mongoose from "mongoose";

import connectDB from "../config/db.config.js";
import { ROLES } from "../constants/roles.constant.js";
import Application, { Status as ApplicationStatus } from "../modules/application/models/application.model.js";
import Candidate from "../modules/candidate/models/candidate.model.js";
import Company from "../modules/company/models/company.model.js";
import Job from "../modules/job/models/job.model.js";
import Internship, { INTERNSHIP_STATUS, INTERNSHIP_WORK_MODES } from "../modules/internship/models/internship.model.js";
import { Interview, Status as InterviewStatus } from "../modules/interview/models/interview.model.js";
import Offer, {
  COMPENSATION_TYPES,
  OFFER_STATUSES,
  OFFER_TYPES,
} from "../modules/offer/models/offer.model.js";
import Recruiter from "../modules/recruiter/models/recruiter.model.js";
import User from "../modules/auth/models/user.model.js";

const DEMO = Object.freeze({
  recruiterEmail: "offers-demo-recruiter@hireshala.com",
  recruiterPassword: "OffersDemo@123", // NOSONAR - intentional disposable demo credential
  shortlistEmail: "offers-demo-shortlisted@hireshala.test",
  frontendCandidateEmail: "jainmdcl@gmail.com",
  acceptedEmail: "abhisharma01126@gmail.com",
  acceptedPassword: "Candidate@123", // NOSONAR - intentional disposable demo credential
});

const LEGACY_STATUS_EMAILS = Object.freeze([
  "offers-demo-sent@hireshala.test",
  "offers-demo-cancelled@hireshala.test",
]);

const STATUS_DEMO_RECORDS = Object.freeze([
  {
    email: "offers-demo-under-review@hireshala.test",
    firstName: "Aarav",
    lastName: "Sharma",
    offerStatus: OFFER_STATUSES.UNDER_REVIEW,
  },
  {
    email: "offers-demo-rejected@hireshala.test",
    firstName: "Rohan",
    lastName: "Mehta",
    offerStatus: OFFER_STATUSES.REJECTED,
  },
  {
    email: "offers-demo-on-hold@hireshala.test",
    firstName: "Ananya",
    lastName: "Iyer",
    offerStatus: OFFER_STATUSES.ON_HOLD,
  },
]);

const ensureUser = async (email, role, password = null) => {
  let user = await User.findOne({ email });
  if (!user) {
    const createUser = [ROLES.STUDENT, ROLES.CANDIDATE].includes(role)
      ? User.createStudentAccount.bind(User)
      : User.create.bind(User);
    user = await createUser({
      email,
      role,
      ...(password ? { password, provider: "LOCAL" } : { provider: "GOOGLE" }),
      isEmailVerified: true,
      isActive: true,
    });
  } else if (password) {
    user.role = role;
    user.provider = "LOCAL";
    user.password = password;
    user.isEmailVerified = true;
    user.isActive = true;
    await user.save();
  }
  return user;
};

const ensureCandidate = async ({ user, firstName, lastName, whatsAppNumber }) =>
  Candidate.findOneAndUpdate(
    { userId: user._id },
    {
      $set: {
        firstName,
        lastName,
        personal: { whatsappNumber: whatsAppNumber, contactNumber: whatsAppNumber },
      },
    },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );

const run = async () => {
  try {
    await connectDB();

    const recruiterUser = await ensureUser(
      DEMO.recruiterEmail,
      ROLES.RECRUITER,
      DEMO.recruiterPassword
    );
    const recruiter = await Recruiter.findOneAndUpdateWithRecruiterUniqueId(
      { userId: recruiterUser._id },
      {
        $set: {
          firstName: "Demo",
          lastName: "Recruiter",
          companyName: "HireShala Demo Company",
          personalEmail: DEMO.recruiterEmail,
          accountStatus: "approved",
          isCompanyVerified: true,
        },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    // Remove data created by the previous offer/onboarding demo seed.
    // The cleanup is scoped to this demo recruiter only.
    await Promise.all([
      mongoose.connection.collection("onboardings").deleteMany({ recruiterId: recruiterUser._id }),
      Offer.deleteMany({
        recruiterId: recruiterUser._id,
        candidateEmail: { $in: LEGACY_STATUS_EMAILS },
      }),
    ]);

    const company = await Company.findOneAndUpdate(
      { officialEmail: "offers-demo-company@hireshala.test" },
      {
        $set: {
          organizationName: "HireShala Demo Company",
          officialEmail: "offers-demo-company@hireshala.test",
          contactNumber: "9876543210",
          location: "Bengaluru",
          registrationDate: new Date("2025-01-01"),
          createdBy: recruiter._id,
          verificationStatus: "VERIFIED",
        },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    const job = await Job.findOneAndUpdate(
      { companyId: company._id, title: "Demo Frontend Developer" },
      {
        $set: {
          companyId: company._id,
          recruiterId: recruiterUser._id,
          title: "Demo Frontend Developer",
          employmentType: "FULL_TIME",
          numberOfOpenings: 2,
          experience: "1-3 years",
          category: "Engineering",
          department: "Engineering",
          location: { city: "Bengaluru", state: "Karnataka", country: "India" },
          workMode: "HYBRID",
          aboutTheRole: "Demo job used only for offer API testing.",
          package: { minCTC: 800000, maxCTC: 1200000 },
          status: "PUBLISHED",
          publishedAt: new Date(),
        },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    const internship = await Internship.findOneAndUpdate(
      { companyId: company._id, title: "Demo React Developer Internship" },
      {
        $set: {
          title: "Demo React Developer Internship",
          companyId: company._id,
          recruiterId: recruiterUser._id,
          postedByType: "POSTED_DIRECTLY_BY_COMPANY",
          workMode: INTERNSHIP_WORK_MODES.REMOTE,
          numberOfOpenings: 2,
          internshipDuration: "6 months",
          department: "Engineering",
          category: "Software Development",
          location: "Remote",
          applicationDeadline: new Date("2026-12-31"),
          aboutRole: "Demo internship used for API flow testing.",
          rolesAndResponsibilities: "Build and test React features with the engineering team.",
          requirements: "JavaScript, React, Git, and basic API knowledge.",
          preferredQualification: "Computer science student or equivalent practical experience.",
          eligibility: "Students and recent graduates.",
          additionalInfo: "Demo data only.",
          skills: ["JavaScript", "React", "Git"],
          internshipType: "TECHNICAL",
          stipend: { min: 20000, max: 25000 },
          status: INTERNSHIP_STATUS.PUBLISHED,
          isActive: true,
        },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    const shortlistedUser = await ensureUser(DEMO.shortlistEmail, ROLES.CANDIDATE);
    const frontendCandidateUser = await ensureUser(
      DEMO.frontendCandidateEmail,
      ROLES.CANDIDATE
    );
    const acceptedUser = await ensureUser(
      DEMO.acceptedEmail,
      ROLES.CANDIDATE,
      DEMO.acceptedPassword
    );
    await Promise.all([
      ensureCandidate({ user: shortlistedUser, firstName: "Shortlisted", lastName: "Student", whatsAppNumber: "9876543211" }),
      ensureCandidate({ user: frontendCandidateUser, firstName: "Abhi", lastName: "Sharma", whatsAppNumber: "9876543213" }),
      ensureCandidate({ user: acceptedUser, firstName: "Accepted", lastName: "Student", whatsAppNumber: "9876543212" }),
    ]);

    // Keep Abhi Sharma in the recruiter offer queue without an existing offer.
    // This lets the frontend display the candidate and test sending a frontend offer.
    await Offer.deleteMany({
      candidateId: frontendCandidateUser._id,
      recruiterId: recruiterUser._id,
      jobId: job._id,
    });

    const frontendCandidateApplication = await Application.findOneAndUpdate(
      { candidateId: frontendCandidateUser._id, jobId: job._id },
      {
        $set: {
          candidateId: frontendCandidateUser._id,
          applicationType: "JOB",
          jobId: job._id,
          status: ApplicationStatus.SHORTLISTED,
          statusHistory: [{ status: ApplicationStatus.SHORTLISTED, changedAt: new Date() }],
        },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    await Application.findOneAndUpdate(
      { candidateId: shortlistedUser._id, jobId: job._id },
      {
        $set: {
          candidateId: shortlistedUser._id,
          applicationType: "JOB",
          jobId: job._id,
          status: ApplicationStatus.SHORTLISTED,
          statusHistory: [{ status: ApplicationStatus.SHORTLISTED, changedAt: new Date() }],
        },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    const acceptedApplication = await Application.findOneAndUpdate(
      { candidateId: acceptedUser._id, jobId: job._id },
      {
        $set: {
          candidateId: acceptedUser._id,
          applicationType: "JOB",
          jobId: job._id,
          status: ApplicationStatus.INTERVIEW_SCHEDULED,
          statusHistory: [{ status: ApplicationStatus.INTERVIEW_SCHEDULED, changedAt: new Date() }],
        },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    const internshipApplication = await Application.findOneAndUpdate(
      { candidateId: shortlistedUser._id, internshipId: internship._id },
      {
        $set: {
          candidateId: shortlistedUser._id,
          applicationType: "INTERNSHIP",
          internshipId: internship._id,
          status: ApplicationStatus.SHORTLISTED,
          statusHistory: [{ status: ApplicationStatus.SHORTLISTED, changedAt: new Date() }],
        },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    const interview = await Interview.findOneAndUpdate(
      { applicationId: acceptedApplication._id },
      {
        $set: {
          applicationId: acceptedApplication._id,
          jobId: job._id,
          internshipId: null,
          recruiterId: recruiterUser._id,
          scheduledAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
          status: InterviewStatus.UPCOMING,
        },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    const offer = await Offer.findOneAndUpdate(
      { candidateId: acceptedUser._id, recruiterId: recruiterUser._id, jobId: job._id },
      {
        $set: {
          offerType: OFFER_TYPES.JOB,
          candidateId: acceptedUser._id,
          recruiterId: recruiterUser._id,
          jobId: job._id,
          candidateName: "Accepted Student",
          candidateEmail: DEMO.acceptedEmail,
          candidateWhatsAppNumber: "9876543212",
          role: job.title,
          department: job.department,
          compensation: 1200000,
          compensationType: COMPENSATION_TYPES.LPA,
          targetDoj: new Date("2026-10-01"),
          companyName: "HireShala Demo Company",
          status: OFFER_STATUSES.ACCEPTED,
          emailSentAt: new Date(),
          acceptedAt: new Date(),
        },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    const statusDemoResults = [];
    for (const record of STATUS_DEMO_RECORDS) {
      const statusUser = await ensureUser(record.email, ROLES.CANDIDATE);
      await ensureCandidate({
        user: statusUser,
        firstName: record.firstName,
        lastName: record.lastName,
        whatsAppNumber: "9876543200",
      });

      const statusOffer = await Offer.findOneAndUpdate(
        { candidateId: statusUser._id, recruiterId: recruiterUser._id, jobId: job._id },
        {
          $set: {
            offerType: OFFER_TYPES.JOB,
            candidateId: statusUser._id,
            recruiterId: recruiterUser._id,
            jobId: job._id,
            candidateName: `${record.firstName} ${record.lastName}`,
            candidateEmail: record.email,
            candidateWhatsAppNumber: "9876543200",
            role: job.title,
            department: job.department,
            compensation: 1000000,
            compensationType: COMPENSATION_TYPES.LPA,
            targetDoj: new Date("2026-11-01"),
            companyName: "HireShala Demo Company",
            status: record.offerStatus,
            emailSentAt: null,
          },
        },
        { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
      );

      statusDemoResults.push(statusOffer);
    }

    console.log("Demo test data stored successfully.");
    console.log(`Recruiter email: ${DEMO.recruiterEmail}`);
    console.log(`Recruiter password: ${DEMO.recruiterPassword}`);
    console.log(`Candidate email: ${DEMO.acceptedEmail}`);
    console.log(`Frontend candidate email: ${DEMO.frontendCandidateEmail}`);
    console.log(`Candidate password: ${DEMO.acceptedPassword}`);
    console.log(`Recruiter user ID: ${recruiterUser._id}`);
    console.log(`Candidate ID: ${acceptedUser._id}`);
    console.log(`Second candidate ID: ${shortlistedUser._id}`);
    console.log(`Frontend candidate ID: ${frontendCandidateUser._id}`);
    console.log(`Job ID: ${job._id}`);
    console.log(`Internship ID: ${internship._id}`);
    console.log(`Job application ID: ${acceptedApplication._id}`);
    console.log(`Frontend candidate application ID: ${frontendCandidateApplication._id}`);
    console.log(`Internship application ID: ${internshipApplication._id}`);
    console.log(`Interview ID: ${interview._id}`);
    console.log(`Offer ID: ${offer._id}`);
    console.log(`Additional status records created: ${statusDemoResults.length}`);
    console.log("Offer API: POST /api/v1/offers/candidates/" + acceptedUser._id + "/send");
    console.log("Interview API: POST /api/v1/interviews with applicationId " + acceptedApplication._id);
  } finally {
    await mongoose.connection.close();
  }
};

await run();
