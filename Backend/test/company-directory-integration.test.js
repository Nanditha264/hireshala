import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

// Models
import Company, { COMPANY_VERIFICATION_STATUS } from "../src/modules/company/models/company.model.js";
import Recruiter from "../src/modules/recruiter/models/recruiter.model.js";
import Job, { JOB_STATUS, JOB_WORK_MODES, EMPLOYMENT_TYPES } from "../src/modules/job/models/job.model.js";
import Internship, { INTERNSHIP_STATUS, INTERNSHIP_WORK_MODES } from "../src/modules/internship/models/internship.model.js";
import Application, { Status as ApplicationStatus } from "../src/modules/application/models/application.model.js";

// Services & Repositories
import {
  createCompanyService,
  deleteCompanyService,
} from "../src/modules/company/services/company.service.js";

import {
  getDirectoryCompanies,
} from "../src/modules/company/repositories/company.repository.js";

const TEST_DB_URI = "mongodb://127.0.0.1:27017/hireshala_local_test_review";

test("PHASE 2B.1 REAL DATABASE INTEGRATION TEST SUITE", async (t) => {
  // Connect strictly to dedicated local test database
  try {
    await mongoose.connect(TEST_DB_URI);
  } catch (err) {
    console.warn("Skipping real database integration tests: local MongoDB is unavailable.", err.message);
    return;
  }

  // Clean test database before running
  await mongoose.connection.db.dropDatabase();

  t.after(async () => {
    try {
      await mongoose.connection.db.dropDatabase();
      await mongoose.disconnect();
    } catch {
      // Ignore cleanup error
    }
  });

  await t.test("AREA 1: Real Database Concurrent Duplicate Submission Test", async () => {
    // Create two separate recruiters in the database
    const user1Id = new mongoose.Types.ObjectId();
    const user2Id = new mongoose.Types.ObjectId();

    const recruiter1 = await Recruiter.create({
      userId: user1Id,
      firstName: "Aarav",
      lastName: "Patel",
      companyName: "Placeholder 1",
    });

    const recruiter2 = await Recruiter.create({
      userId: user2Id,
      firstName: "Diya",
      lastName: "Mehta",
      companyName: "Placeholder 2",
    });

    const companyPayload = {
      organizationName: "Concurrent Innovators Labs",
      industry: "Artificial Intelligence",
      companyType: "Startup",
      officialEmail: "careers@concurrentinnovators.ai",
      contactNumber: "9876543210",
      location: "Bengaluru",
    };

    // Fire two simultaneous requests for the exact same unlisted company name
    const [result1, result2] = await Promise.all([
      createCompanyService(companyPayload, user1Id),
      createCompanyService(companyPayload, user2Id),
    ]);

    assert.ok(result1, "Request 1 must succeed");
    assert.ok(result2, "Request 2 must succeed");
    assert.strictEqual(
      String(result1._id),
      String(result2._id),
      "Both concurrent requests must resolve to the exact same Company _id"
    );

    // Verify in real MongoDB that exactly ONE company document was created
    const allMatchingCompanies = await Company.find({
      organizationName: "Concurrent Innovators Labs",
    });

    assert.strictEqual(
      allMatchingCompanies.length,
      1,
      "Real database must contain exactly ONE pending company record, zero duplicates allowed"
    );

    // Verify both recruiters in real MongoDB are linked to this single company
    const updatedRecruiter1 = await Recruiter.findById(recruiter1._id);
    const updatedRecruiter2 = await Recruiter.findById(recruiter2._id);

    assert.strictEqual(String(updatedRecruiter1.companyId), String(result1._id));
    assert.strictEqual(String(updatedRecruiter2.companyId), String(result1._id));
    assert.strictEqual(updatedRecruiter1.companyName, "Concurrent Innovators Labs");
    assert.strictEqual(updatedRecruiter2.companyName, "Concurrent Innovators Labs");
  });

  await t.test("AREA 2: Real Database Deletion Rollback Consistency Test", async () => {
    // Create a pending company
    const pendingCompany = await Company.create({
      organizationName: "Rollback Candidate Corp",
      industry: "Testing",
      officialEmail: "test@rollbackcandidate.com",
      contactNumber: "9123456780",
      location: "Hyderabad",
      verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
      createdBy: new mongoose.Types.ObjectId(),
      createdByModel: "Recruiter",
    });

    // Create 2 recruiters pointing to this pending company
    const r1 = await Recruiter.create({
      userId: new mongoose.Types.ObjectId(),
      firstName: "R1",
      lastName: "Tester",
      companyName: pendingCompany.organizationName,
      companyId: pendingCompany._id,
    });

    const r2 = await Recruiter.create({
      userId: new mongoose.Types.ObjectId(),
      firstName: "R2",
      lastName: "Tester",
      companyName: pendingCompany.organizationName,
      companyId: pendingCompany._id,
    });

    // Temporarily mock findByIdAndDelete on Company to simulate database error after unlinking
    const originalFindByIdAndDelete = Company.findByIdAndDelete;
    Company.findByIdAndDelete = async () => {
      throw new Error("Simulated Disk/Write Failure during Company deletion");
    };

    try {
      await assert.rejects(
        async () => {
          await deleteCompanyService(pendingCompany._id, { role: "admin", id: "admin-1" });
        },
        (err) => {
          assert.match(err.message, /simulated disk\/write failure/i);
          return true;
        }
      );
    } finally {
      Company.findByIdAndDelete = originalFindByIdAndDelete;
    }

    // Verify compensation rollback in real MongoDB:
    // The company was NOT deleted
    const survivingCompany = await Company.findById(pendingCompany._id);
    assert.ok(survivingCompany, "Company must still exist after failed deletion");

    // Both recruiters must have their companyId restored via compensation rollback
    const restoredR1 = await Recruiter.findById(r1._id);
    const restoredR2 = await Recruiter.findById(r2._id);

    assert.strictEqual(
      String(restoredR1.companyId),
      String(pendingCompany._id),
      "Recruiter 1 companyId must be restored by compensation rollback"
    );
    assert.strictEqual(
      String(restoredR2.companyId),
      String(pendingCompany._id),
      "Recruiter 2 companyId must be restored by compensation rollback"
    );

    // Clean up
    await Company.findByIdAndDelete(pendingCompany._id);
    await Recruiter.deleteMany({ _id: { $in: [r1._id, r2._id] } });
  });

  await t.test("AREA 3: Real Database Directory Statistics Aggregation (Zero records & Active-only filtering)", async () => {
    // 1. Create a verified company with ZERO recruiters, ZERO jobs, ZERO internships, ZERO applications
    const isolatedCompany = await Company.create({
      organizationName: "Zero Records Global",
      industry: "Technology",
      officialEmail: "admin@zerorecords.io",
      contactNumber: "9988776655",
      location: "Delhi",
      verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
      createdBy: new mongoose.Types.ObjectId(),
      createdByModel: "Admin",
    });

    const zeroResult = await getDirectoryCompanies({ page: 1, limit: 10, search: "Zero Records Global" });
    assert.strictEqual(zeroResult.length, 1);
    const zeroCompany = zeroResult[0];

    assert.strictEqual(zeroCompany.totalRecruiters, 0, "Company with zero recruiters must report totalRecruiters: 0");
    assert.strictEqual(zeroCompany.totalPost, 0, "Company with zero posts must report totalPost: 0");
    assert.strictEqual(zeroCompany.totalSelections, 0, "Company with zero applications must report totalSelections: 0");

    // 2. Create another verified company with multiple recruiters, jobs, internships, and applications
    const activeCompany = await Company.create({
      organizationName: "Nexus Active Enterprise",
      industry: "Fintech",
      companyType: "MNC",
      officialEmail: "contact@nexusactive.com",
      contactNumber: "9876543211",
      location: "Mumbai",
      verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
      createdBy: new mongoose.Types.ObjectId(),
      createdByModel: "Admin",
    });

    // Create 3 active recruiters linked to this company
    const rec1 = await Recruiter.create({
      userId: new mongoose.Types.ObjectId(),
      firstName: "Recruiter",
      lastName: "One",
      companyName: "Nexus Active Enterprise",
      companyId: activeCompany._id,
    });
    const rec2 = await Recruiter.create({
      userId: new mongoose.Types.ObjectId(),
      firstName: "Recruiter",
      lastName: "Two",
      companyName: "Nexus Active Enterprise",
      companyId: activeCompany._id,
    });
    const rec3 = await Recruiter.create({
      userId: new mongoose.Types.ObjectId(),
      firstName: "Recruiter",
      lastName: "Three",
      companyName: "Nexus Active Enterprise",
      companyId: activeCompany._id,
    });

    // Create Jobs:
    // 2 Published jobs, 1 Draft job, 1 Rejected job
    const pubJob1 = await Job.create({
      companyId: activeCompany._id,
      recruiterId: rec1._id,
      title: "Senior Backend Engineer",
      employmentType: EMPLOYMENT_TYPES.FULL_TIME,
      experience: "3-5 years",
      category: "Engineering",
      department: "Software",
      location: { city: "Mumbai", state: "Maharashtra" },
      workMode: JOB_WORK_MODES.HYBRID,
      aboutTheRole: "Lead backend development",
      status: JOB_STATUS.PUBLISHED,
    });

    const pubJob2 = await Job.create({
      companyId: activeCompany._id,
      recruiterId: rec2._id,
      title: "Full Stack Engineer",
      employmentType: EMPLOYMENT_TYPES.FULL_TIME,
      experience: "2-4 years",
      category: "Engineering",
      department: "Software",
      location: { city: "Mumbai", state: "Maharashtra" },
      workMode: JOB_WORK_MODES.REMOTE,
      aboutTheRole: "Full stack engineering",
      status: JOB_STATUS.PUBLISHED,
    });

    const draftJob = await Job.create({
      companyId: activeCompany._id,
      recruiterId: rec1._id,
      title: "Draft Job Listing",
      employmentType: EMPLOYMENT_TYPES.FULL_TIME,
      experience: "1-2 years",
      category: "Engineering",
      department: "Software",
      location: { city: "Mumbai", state: "Maharashtra" },
      workMode: JOB_WORK_MODES.REMOTE,
      aboutTheRole: "Unpublished draft job",
      status: JOB_STATUS.DRAFT,
    });

    const rejectedJob = await Job.create({
      companyId: activeCompany._id,
      recruiterId: rec2._id,
      title: "Rejected Job Listing",
      employmentType: EMPLOYMENT_TYPES.FULL_TIME,
      experience: "1-2 years",
      category: "Engineering",
      department: "Software",
      location: { city: "Mumbai", state: "Maharashtra" },
      workMode: JOB_WORK_MODES.REMOTE,
      aboutTheRole: "Rejected job listing",
      status: JOB_STATUS.REJECTED,
    });

    // Create Internships:
    // 2 Published internships, 1 Draft internship
    const baseInternshipPayload = {
      companyId: activeCompany._id,
      recruiterId: rec1._id,
      internshipType: "FULL_TIME",
      eligibility: "Any graduate",
      requirements: "Node.js basics",
      rolesAndResponsibilities: "Assisting team",
      aboutRole: "Great internship",
      applicationDeadline: new Date(Date.now() + 864000000),
      location: "Mumbai",
      category: "Engineering",
      department: "Software",
      internshipDuration: "3 months",
      numberOfOpenings: 2,
      workMode: INTERNSHIP_WORK_MODES.REMOTE,
    };

    const pubIntern1 = await Internship.create({
      ...baseInternshipPayload,
      title: "Backend Engineering Intern",
      status: INTERNSHIP_STATUS.PUBLISHED,
    });

    const pubIntern2 = await Internship.create({
      ...baseInternshipPayload,
      title: "Frontend Engineering Intern",
      status: INTERNSHIP_STATUS.PUBLISHED,
    });

    const draftIntern = await Internship.create({
      companyId: activeCompany._id,
      recruiterId: rec1._id,
      title: "Draft Internship",
      status: INTERNSHIP_STATUS.DRAFT,
    });

    // Create Applications:
    // 3 applications on pubJob1
    // 2 applications on pubJob2
    // 4 applications on pubIntern1
    // 1 application on pubIntern2
    // Total applications for active postings = 3 + 2 + 4 + 1 = 10
    const appData = [
      { candidateId: new mongoose.Types.ObjectId(), applicationType: "JOB", jobId: pubJob1._id },
      { candidateId: new mongoose.Types.ObjectId(), applicationType: "JOB", jobId: pubJob1._id },
      { candidateId: new mongoose.Types.ObjectId(), applicationType: "JOB", jobId: pubJob1._id },
      { candidateId: new mongoose.Types.ObjectId(), applicationType: "JOB", jobId: pubJob2._id },
      { candidateId: new mongoose.Types.ObjectId(), applicationType: "JOB", jobId: pubJob2._id },
      { candidateId: new mongoose.Types.ObjectId(), applicationType: "INTERNSHIP", internshipId: pubIntern1._id },
      { candidateId: new mongoose.Types.ObjectId(), applicationType: "INTERNSHIP", internshipId: pubIntern1._id },
      { candidateId: new mongoose.Types.ObjectId(), applicationType: "INTERNSHIP", internshipId: pubIntern1._id },
      { candidateId: new mongoose.Types.ObjectId(), applicationType: "INTERNSHIP", internshipId: pubIntern1._id },
      { candidateId: new mongoose.Types.ObjectId(), applicationType: "INTERNSHIP", internshipId: pubIntern2._id },
    ];

    await Application.insertMany(appData);

    // Query Directory via real aggregation pipeline
    const activeResult = await getDirectoryCompanies({ page: 1, limit: 10, search: "Nexus Active Enterprise" });
    assert.strictEqual(activeResult.length, 1);
    const stats = activeResult[0];

    // Assert totalRecruiters
    assert.strictEqual(
      stats.totalRecruiters,
      3,
      "Must correctly aggregate exactly 3 linked recruiters without duplicates"
    );

    // Assert totalPost: exactly 2 published jobs + 2 published internships = 4 (Drafts & Rejected excluded)
    assert.strictEqual(
      stats.totalPost,
      4,
      "totalPost must count only active/published postings (2 jobs + 2 internships = 4), excluding drafts/rejected"
    );

    // Assert totalSelections: exactly 10 applications across the company's active postings
    assert.strictEqual(
      stats.totalSelections,
      10,
      "totalSelections must count exactly 10 applications without join duplication"
    );

    // Assert dual aliases for frontend
    assert.strictEqual(stats.companyName, "Nexus Active Enterprise");
    assert.strictEqual(stats.companyType, "MNC");
  });
});
