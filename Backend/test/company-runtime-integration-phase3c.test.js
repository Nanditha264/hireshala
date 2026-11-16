import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import request from "supertest";
import jwt from "jsonwebtoken";

// Configure test environment variables before importing app
process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test_super_secret_jwt_key_hireshala_2026";
process.env.NODE_ENV = "test";

// Import Express application
const { default: app } = await import("../src/app.js");

// Models
import User from "../src/modules/auth/models/user.model.js";
import Session from "../src/modules/admin/settings/models/session.model.js";
import Recruiter from "../src/modules/recruiter/models/recruiter.model.js";
import Company, { COMPANY_VERIFICATION_STATUS } from "../src/modules/company/models/company.model.js";
import Job, { JOB_STATUS, JOB_WORK_MODES, EMPLOYMENT_TYPES } from "../src/modules/job/models/job.model.js";
import Internship, { INTERNSHIP_STATUS, INTERNSHIP_WORK_MODES } from "../src/modules/internship/models/internship.model.js";
import { ROLES } from "../src/constants/roles.constant.js";

const TEST_DB_URI = "mongodb://127.0.0.1:27017/hireshala_runtime_phase3c_test";

test("PHASE 3C: HTTP-LEVEL RUNTIME INTEGRATION & END-TO-END WORKFLOW SUITE", async (t) => {
  // 1. Connect to isolated local database
  try {
    await mongoose.connect(TEST_DB_URI);
  } catch (err) {
    console.warn("Skipping HTTP integration tests: local MongoDB is unavailable.", err.message);
    return;
  }

  // Clean database before starting
  await mongoose.connection.db.dropDatabase();

  t.after(async () => {
    try {
      await mongoose.connection.db.dropDatabase();
      await mongoose.disconnect();
    } catch {
      // Ignore cleanup error
    }
  });

  // Helpers to generate authenticated tokens
  const generateToken = (user, sessionId = null) => {
    const payload = {
      id: user._id.toString(),
      role: user.role,
      email: user.email,
    };
    if (sessionId) {
      payload.sessionId = sessionId.toString();
    }
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
  };

  // --------------------------------------------------------------------------
  // Fixtures Setup
  // --------------------------------------------------------------------------
  // Admin User & Session
  const adminUser = await User.create({
    email: "admin.runtime@hireshala.com",
    password: "Password123!",
    role: ROLES.ADMIN,
    isActive: true,
    isEmailVerified: true,
  });

  const adminSession = await Session.create({
    userId: adminUser._id,
    userType: ROLES.ADMIN,
    ipAddress: "127.0.0.1",
    isActive: true,
    expiresAt: new Date(Date.now() + 3600000),
  });

  const adminToken = generateToken(adminUser, adminSession._id);

  // Recruiter A User & Recruiter Profile
  const recruiterAUser = await User.create({
    email: "recruiter.a@unlistedinnovations.com",
    password: "Password123!",
    role: ROLES.RECRUITER,
    isActive: true,
    isEmailVerified: true,
  });

  const recruiterA = await Recruiter.create({
    userId: recruiterAUser._id,
    firstName: "Aditi",
    lastName: "Sharma",
    personalEmail: "aditi.recruiter@unlistedinnovations.com",
    companyEmail: "aditi@unlistedinnovations.com",
    contactNumber: "9876501234",
    companyName: "Placeholder Name",
  });

  const recruiterAToken = generateToken(recruiterAUser);

  // Recruiter B User & Recruiter Profile
  const recruiterBUser = await User.create({
    email: "recruiter.b@secondpartner.com",
    password: "Password123!",
    role: ROLES.RECRUITER,
    isActive: true,
    isEmailVerified: true,
  });

  const recruiterB = await Recruiter.create({
    userId: recruiterBUser._id,
    firstName: "Vikram",
    lastName: "Singh",
    personalEmail: "vikram@secondpartner.com",
    companyEmail: "vikram@secondpartner.com",
    contactNumber: "9876505678",
    companyName: "Placeholder Name 2",
  });

  const recruiterBToken = generateToken(recruiterBUser);

  // Student / Candidate User (Unauthorized for admin/recruiter endpoints)
  const studentUser = await User.create({
    email: "student.candidate@college.edu",
    password: "Password123!",
    role: ROLES.STUDENT,
    isActive: true,
    isEmailVerified: true,
  });

  const studentToken = generateToken(studentUser);

  // Seed one initial verified partner company for HTTP baseline
  const baselineVerifiedCompany = await Company.create({
    organizationName: "Global Infosystems",
    industry: "Information Technology",
    officialEmail: "contact@globalinfosystems.com",
    contactNumber: "9876543210",
    location: "Bengaluru, India",
    fullAddress: "Outer Ring Road, Bengaluru",
    yearFounded: "2015",
    companyType: "MNC",
    website: "https://globalinfosystems.com",
    logo: "https://res.cloudinary.com/hireshala/image/upload/globalinfosystems.png",
    showOnWebsite: true,
    verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
    createdBy: adminUser._id,
    createdByModel: "Admin",
  });

  // Seed one initial pending company for HTTP baseline
  const baselinePendingCompany = await Company.create({
    organizationName: "Pinnacle NextGen AI",
    industry: "Artificial Intelligence",
    officialEmail: "info@pinnaclenext.ai",
    contactNumber: "9123456789",
    location: "Pune, India",
    fullAddress: "Kharadi IT Park, Pune",
    yearFounded: "2024",
    companyType: "Startup",
    website: "https://pinnaclenext.ai",
    logo: "https://res.cloudinary.com/hireshala/image/upload/pinnaclenext.png",
    showOnWebsite: false,
    verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
    createdBy: recruiterA._id,
    createdByModel: "Recruiter",
    recruiterId: recruiterA._id,
  });

  // ==========================================================================
  // STEP 3: HTTP-LEVEL API VERIFICATION (ALL 11 ENDPOINTS)
  // ==========================================================================

  // 1. GET /api/v1/companies/directory
  await t.test("HTTP 1: GET /api/v1/companies/directory (Public, no auth)", async () => {
    const res = await request(app).get("/api/v1/companies/directory");
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
    assert.strictEqual(Array.isArray(res.body.data.companies), true);
    assert.ok(res.body.data.pagination);

    const found = res.body.data.companies.find(
      (c) => c._id === baselineVerifiedCompany._id.toString()
    );
    assert.ok(found, "Verified company must appear in public directory");
    assert.strictEqual(found.companyName, "Global Infosystems");
    assert.strictEqual(found.companyWebsite, "https://globalinfosystems.com");
    assert.strictEqual(found.companyIcon, "https://res.cloudinary.com/hireshala/image/upload/globalinfosystems.png");
    assert.strictEqual(found.contactEmail, "contact@globalinfosystems.com");
    assert.strictEqual(found.establishedYear, "2015");
    assert.strictEqual(found.companyType, "MNC");
    assert.strictEqual(typeof found.totalRecruiters, "number");
    assert.strictEqual(typeof found.totalPost, "number");
    assert.strictEqual(typeof found.totalSelections, "number");

    // Ensure pending company is NOT in directory
    const pendingFound = res.body.data.companies.some(
      (c) => c._id === baselinePendingCompany._id.toString()
    );
    assert.strictEqual(pendingFound, false, "Pending company must never appear in verified directory");
  });

  // 2. GET /api/v1/companies/not-listed
  await t.test("HTTP 2: GET /api/v1/companies/not-listed (Admin only)", async () => {
    // 2A: Unauthenticated returns 401
    const unauthRes = await request(app).get("/api/v1/companies/not-listed");
    assert.strictEqual(unauthRes.status, 401);

    // 2B: Non-admin returns 403
    const recruiterRes = await request(app)
      .get("/api/v1/companies/not-listed")
      .set("Authorization", `Bearer ${recruiterAToken}`);
    assert.strictEqual(recruiterRes.status, 403);

    // 2C: Admin returns 200 with pending companies
    const adminRes = await request(app)
      .get("/api/v1/companies/not-listed")
      .set("Authorization", `Bearer ${adminToken}`);
    assert.strictEqual(adminRes.status, 200);
    assert.strictEqual(adminRes.body.success, true);
    assert.strictEqual(Array.isArray(adminRes.body.data.companies), true);

    const pendingItem = adminRes.body.data.companies.find(
      (c) => c._id === baselinePendingCompany._id.toString()
    );
    assert.ok(pendingItem, "Pending company must be returned in Not Listed list");
    assert.strictEqual(pendingItem.companyName, "Pinnacle NextGen AI");
    assert.strictEqual(pendingItem.website, "https://pinnaclenext.ai");
    assert.strictEqual(pendingItem.companyWebsite, "https://pinnaclenext.ai");
    assert.strictEqual(pendingItem.companyIcon, "https://res.cloudinary.com/hireshala/image/upload/pinnaclenext.png");
    assert.strictEqual(pendingItem.status, "Pending Approval");
    assert.strictEqual(pendingItem.workEmail, "aditi@unlistedinnovations.com");
    assert.strictEqual(pendingItem.contactEmail, "aditi@unlistedinnovations.com");
  });

  // 3. PATCH /api/v1/companies/:id/promote
  await t.test("HTTP 3: PATCH /api/v1/companies/:id/promote (Admin only)", async () => {
    const promotePayload = {
      companyName: "Pinnacle NextGen Enterprise",
      companyWebsite: "https://pinnaclenext.ai/enterprise",
      companyIcon: "https://res.cloudinary.com/hireshala/image/upload/pinnacle-promoted.png",
      companyType: "Enterprise",
      location: "Pune & Mumbai",
      industry: "Artificial Intelligence",
      contactEmail: "admin@pinnaclenext.ai",
      fullAddress: "Cybercity Magarpatta, Pune 411028",
      establishedYear: "2023",
    };

    // 3A: Non-admin returns 403
    const recRes = await request(app)
      .patch(`/api/v1/companies/${baselinePendingCompany._id}/promote`)
      .set("Authorization", `Bearer ${recruiterAToken}`)
      .send(promotePayload);
    assert.strictEqual(recRes.status, 403);

    // 3B: Admin returns 200 and promotes company
    const adminRes = await request(app)
      .patch(`/api/v1/companies/${baselinePendingCompany._id}/promote`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send(promotePayload);
    assert.strictEqual(adminRes.status, 200);
    assert.strictEqual(adminRes.body.success, true);
    assert.strictEqual(adminRes.body.data.organizationName, "Pinnacle NextGen Enterprise");
    assert.strictEqual(adminRes.body.data.companyName, "Pinnacle NextGen Enterprise");
    assert.strictEqual(adminRes.body.data.officialEmail, "admin@pinnaclenext.ai");
    assert.strictEqual(adminRes.body.data.contactEmail, "admin@pinnaclenext.ai");
    assert.strictEqual(adminRes.body.data.verificationStatus, COMPANY_VERIFICATION_STATUS.VERIFIED);
  });

  // 4. PATCH /api/v1/companies/:id/verify
  await t.test("HTTP 4: PATCH /api/v1/companies/:id/verify (Admin alias)", async () => {
    // Create an unverified company for testing verify endpoint
    const unverifiedComp = await Company.create({
      organizationName: "Apex Cloud Services",
      industry: "Cloud",
      officialEmail: "contact@apexcloud.io",
      contactNumber: "9000000001",
      location: "Noida",
      companyType: "Startup",
      website: "https://apexcloud.io",
      verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
      createdBy: adminUser._id,
      createdByModel: "Admin",
    });

    const res = await request(app)
      .patch(`/api/v1/companies/${unverifiedComp._id}/verify`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ companyType: "Mid-size" });

    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.success, true);
    assert.strictEqual(res.body.data.verificationStatus, COMPANY_VERIFICATION_STATUS.VERIFIED);
  });

  // 5. DELETE /api/v1/companies/:id
  await t.test("HTTP 5: DELETE /api/v1/companies/:id (Admin only, pending safe delete)", async () => {
    // 5A: Create a safe pending company
    const tempPending = await Company.create({
      organizationName: "Deletable Temp Ventures",
      industry: "Consulting",
      officialEmail: "temp@deletable.com",
      contactNumber: "9000000002",
      location: "Delhi",
      verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
      createdBy: recruiterA._id,
      createdByModel: "Recruiter",
    });

    // 5B: Recruiter deletion returns 403
    const recRes = await request(app)
      .delete(`/api/v1/companies/${tempPending._id}`)
      .set("Authorization", `Bearer ${recruiterAToken}`);
    assert.strictEqual(recRes.status, 403);

    // 5C: Admin deletes safe pending company returns 200
    const adminRes = await request(app)
      .delete(`/api/v1/companies/${tempPending._id}`)
      .set("Authorization", `Bearer ${adminToken}`);
    assert.strictEqual(adminRes.status, 200);
    assert.strictEqual(adminRes.body.success, true);

    // 5D: Admin cannot delete a VERIFIED company through this pending endpoint (returns 400)
    const delVerifiedRes = await request(app)
      .delete(`/api/v1/companies/${baselineVerifiedCompany._id}`)
      .set("Authorization", `Bearer ${adminToken}`);
    assert.strictEqual(delVerifiedRes.status, 400);
  });

  // 6. POST /api/v1/companies
  await t.test("HTTP 6: POST /api/v1/companies (Admin direct company creation)", async () => {
    const newCompanyData = {
      organizationName: "Zenith Aerospace Systems",
      industry: "Aerospace",
      officialEmail: "partners@zenithaero.com",
      contactNumber: "9112233445",
      location: "Hyderabad",
      companyType: "Enterprise",
      website: "https://zenithaero.com",
      logo: "https://res.cloudinary.com/hireshala/image/upload/zenith.png",
    };

    // 6A: Student/unauthorized role cannot create company (returns 403)
    const unauthorizedRes = await request(app)
      .post("/api/v1/companies")
      .set("Authorization", `Bearer ${studentToken}`)
      .send(newCompanyData);
    assert.strictEqual(unauthorizedRes.status, 403);

    // 6B: Admin creates partner company (returns 201)
    const adminRes = await request(app)
      .post("/api/v1/companies")
      .set("Authorization", `Bearer ${adminToken}`)
      .send(newCompanyData);
    assert.strictEqual(adminRes.status, 201);
    assert.strictEqual(adminRes.body.success, true);
    assert.strictEqual(adminRes.body.data.organizationName, "Zenith Aerospace Systems");
    assert.strictEqual(adminRes.body.data.companyName, "Zenith Aerospace Systems");
  });

  // 7. POST /api/v1/company-info & 8. GET /api/v1/company-info
  await t.test("HTTP 7 & 8: POST /api/v1/company-info and GET /api/v1/company-info", async () => {
    const unlistedData = {
      organizationName: "Nebula Quantum Computing",
      industry: "Deep Tech",
      officialEmail: "founder@nebulaquantum.io",
      contactNumber: "9988776655",
      location: "Bengaluru",
      fullAddress: "Electronic City, Bengaluru",
      website: "https://nebulaquantum.io",
      companyType: "Startup",
      yearFounded: "2024",
    };

    // 7A: Recruiter submits unlisted company
    const createRes = await request(app)
      .post("/api/v1/company-info")
      .set("Authorization", `Bearer ${recruiterAToken}`)
      .send(unlistedData);

    assert.strictEqual(createRes.status, 201);
    assert.strictEqual(createRes.body.success, true);
    assert.strictEqual(createRes.body.data.organizationName, "Nebula Quantum Computing");
    assert.strictEqual(createRes.body.data.verificationStatus, COMPANY_VERIFICATION_STATUS.PENDING);

    // 8: Recruiter fetches their saved company info
    const getRes = await request(app)
      .get("/api/v1/company-info")
      .set("Authorization", `Bearer ${recruiterAToken}`);

    assert.strictEqual(getRes.status, 200);
    assert.strictEqual(getRes.body.success, true);
    assert.strictEqual(getRes.body.data.organizationName, "Nebula Quantum Computing");
    assert.strictEqual(getRes.body.data.companyName, "Nebula Quantum Computing");
    assert.strictEqual(getRes.body.data.contactEmail, "founder@nebulaquantum.io");
    assert.strictEqual(getRes.body.data.establishedYear, "2024");
  });

  // 9. GET /api/v1/companies/:id
  await t.test("HTTP 9: GET /api/v1/companies/:id (Admin and Authorized Owner)", async () => {
    // 9A: Admin can view any company by ID
    const adminRes = await request(app)
      .get(`/api/v1/companies/${baselineVerifiedCompany._id}`)
      .set("Authorization", `Bearer ${adminToken}`);
    assert.strictEqual(adminRes.status, 200);
    assert.strictEqual(adminRes.body.data.companyName, "Global Infosystems");
    assert.strictEqual(adminRes.body.data.contactEmail, "contact@globalinfosystems.com");

    // 9B: Recruiter viewing their own created company returns 200
    const ownComp = await Company.create({
      organizationName: "Recruiter A Solo Ventures",
      industry: "Services",
      officialEmail: "solo@recruitera.com",
      contactNumber: "9111222333",
      location: "Chennai",
      verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
      createdBy: recruiterAUser._id,
      createdByModel: "Recruiter",
    });

    const recOwnRes = await request(app)
      .get(`/api/v1/companies/${ownComp._id}`)
      .set("Authorization", `Bearer ${recruiterAToken}`);
    assert.strictEqual(recOwnRes.status, 200);
    assert.strictEqual(recOwnRes.body.data.companyName, "Recruiter A Solo Ventures");

    // 9C: Recruiter B viewing Recruiter A's company returns 403
    const recOtherRes = await request(app)
      .get(`/api/v1/companies/${ownComp._id}`)
      .set("Authorization", `Bearer ${recruiterBToken}`);
    assert.strictEqual(recOtherRes.status, 403);
  });

  // 10. GET /api/v1/companies/homepage-logos & 11. PATCH /api/v1/companies/:id/homepage-visibility
  await t.test("HTTP 10 & 11: Homepage Logos & Visibility Toggle", async () => {
    // 10: Public homepage logos
    const publicLogosRes = await request(app).get("/api/v1/companies/homepage-logos");
    assert.strictEqual(publicLogosRes.status, 200);
    assert.strictEqual(Array.isArray(publicLogosRes.body.data), true);
    const visibleBefore = publicLogosRes.body.data.some(
      (c) => c._id === baselineVerifiedCompany._id.toString()
    );
    assert.strictEqual(visibleBefore, true);

    // 11: Admin toggles visibility to false
    const toggleOffRes = await request(app)
      .patch(`/api/v1/companies/${baselineVerifiedCompany._id}/homepage-visibility`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ showOnWebsite: false });

    assert.strictEqual(toggleOffRes.status, 200);
    assert.strictEqual(toggleOffRes.body.data.showOnWebsite, false);

    // Verify excluded from homepage logos
    const publicLogosAfter = await request(app).get("/api/v1/companies/homepage-logos");
    const visibleAfter = publicLogosAfter.body.data.some(
      (c) => c._id === baselineVerifiedCompany._id.toString()
    );
    assert.strictEqual(visibleAfter, false);

    // Restore visibility to true
    await request(app)
      .patch(`/api/v1/companies/${baselineVerifiedCompany._id}/homepage-visibility`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ showOnWebsite: true });
  });

  // ==========================================================================
  // STEP 4: END-TO-END BACKEND WORKFLOW TEST
  // ==========================================================================
  await t.test("STEP 4: Complete End-to-End Dynamic Directory & Selection Lifecycle", async () => {
    // Dedicated fresh recruiters for end-to-end lifecycle isolation
    const e2eRecruiterUserA = await User.create({
      email: "e2e.recruiter.a@novarobotics.tech",
      password: "Password123!",
      role: ROLES.RECRUITER,
      isActive: true,
      isEmailVerified: true,
    });
    const e2eRecruiterA = await Recruiter.create({
      userId: e2eRecruiterUserA._id,
      firstName: "Aarav",
      lastName: "Patel",
      personalEmail: "aarav.recruiter@novarobotics.tech",
      companyEmail: "aarav@novarobotics.tech",
      contactNumber: "9876123450",
      companyName: "Placeholder Nova",
    });
    const e2eRecruiterAToken = generateToken(e2eRecruiterUserA);

    const e2eRecruiterUserB = await User.create({
      email: "e2e.recruiter.b@secondpartner.com",
      password: "Password123!",
      role: ROLES.RECRUITER,
      isActive: true,
      isEmailVerified: true,
    });
    const e2eRecruiterB = await Recruiter.create({
      userId: e2eRecruiterUserB._id,
      firstName: "Rohan",
      lastName: "Deshmukh",
      personalEmail: "rohan.recruiter@secondpartner.com",
      companyEmail: "rohan@secondpartner.com",
      contactNumber: "9876509999",
      companyName: "Placeholder Second",
    });
    const e2eRecruiterBToken = generateToken(e2eRecruiterUserB);

    // Stage 1: Recruiter A submits an unlisted company
    const submitRes = await request(app)
      .post("/api/v1/company-info")
      .set("Authorization", `Bearer ${e2eRecruiterAToken}`)
      .send({
        organizationName: "Nova Robotics Technologies",
        industry: "Robotics",
        officialEmail: "contact@novarobotics.tech",
        contactNumber: "9876123450",
        location: "Bengaluru, India",
        fullAddress: "Whitefield Main Road, Bengaluru",
        website: "https://novarobotics.tech",
        companyType: "Startup",
        yearFounded: "2023",
      });

    assert.strictEqual(submitRes.status, 201);
    const submittedCompanyId = submitRes.body.data._id;
    assert.ok(submittedCompanyId);

    // Stage 2 & 3: Check database: exactly 1 PENDING document created and recruiterA.companyId points to it
    const createdCompanyDoc = await Company.findById(submittedCompanyId);
    assert.ok(createdCompanyDoc);
    assert.strictEqual(createdCompanyDoc.verificationStatus, COMPANY_VERIFICATION_STATUS.PENDING);
    assert.strictEqual(createdCompanyDoc.organizationName, "Nova Robotics Technologies");

    const updatedRecruiterA = await Recruiter.findById(e2eRecruiterA._id);
    assert.strictEqual(String(updatedRecruiterA.companyId), String(submittedCompanyId));
    assert.strictEqual(updatedRecruiterA.companyName, "Nova Robotics Technologies");

    // Stage 4: Admin retrieves the submission from Not Listed table
    const notListedRes = await request(app)
      .get("/api/v1/companies/not-listed")
      .set("Authorization", `Bearer ${adminToken}`);

    assert.strictEqual(notListedRes.status, 200);
    const pendingInList = notListedRes.body.data.companies.find(
      (c) => c._id === submittedCompanyId
    );
    assert.ok(pendingInList, "Admin must see Nova Robotics in Not Listed");
    assert.strictEqual(pendingInList.companyName, "Nova Robotics Technologies");

    // Stage 5 & 6 & 7: Admin promotes company with icon and corporate address
    const promoteRes = await request(app)
      .patch(`/api/v1/companies/${submittedCompanyId}/promote`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({
        companyName: "Nova Robotics Technologies Inc",
        companyWebsite: "https://novarobotics.tech",
        companyIcon: "https://res.cloudinary.com/hireshala/image/upload/novarobotics.png",
        companyType: "Enterprise",
        location: "Bengaluru & Hyderabad",
        industry: "Robotics & Automation",
        contactEmail: "info@novarobotics.tech",
        fullAddress: "Prestige Shantiniketan, Whitefield, Bengaluru 560066",
        establishedYear: "2023",
      });

    assert.strictEqual(promoteRes.status, 200);
    assert.strictEqual(promoteRes.body.data._id, submittedCompanyId, "Company _id must be preserved");
    assert.strictEqual(promoteRes.body.data.verificationStatus, COMPANY_VERIFICATION_STATUS.VERIFIED);
    assert.strictEqual(promoteRes.body.data.companyName, "Nova Robotics Technologies Inc");

    // Recruiter A's companyName must have been synchronized
    const reSyncedRecA = await Recruiter.findById(e2eRecruiterA._id);
    assert.strictEqual(reSyncedRecA.companyName, "Nova Robotics Technologies Inc");

    // Stage 8: Company now appears in the verified directory
    const dirRes = await request(app).get("/api/v1/companies/directory");
    assert.strictEqual(dirRes.status, 200);
    const inDirectory = dirRes.body.data.companies.find(
      (c) => c._id === submittedCompanyId
    );
    assert.ok(inDirectory, "Promoted company must appear in verified directory");
    assert.strictEqual(inDirectory.companyName, "Nova Robotics Technologies Inc");
    assert.strictEqual(inDirectory.contactEmail, "info@novarobotics.tech");
    assert.strictEqual(inDirectory.establishedYear, "2023");

    // Stage 9 & 10: Another recruiter (Recruiter B) selects the verified company
    const selectRes = await request(app)
      .post("/api/v1/company-info")
      .set("Authorization", `Bearer ${e2eRecruiterBToken}`)
      .send({ companyId: submittedCompanyId });

    assert.strictEqual(selectRes.status, 201);
    assert.strictEqual(selectRes.body.data._id, submittedCompanyId);

    const updatedRecruiterB = await Recruiter.findById(e2eRecruiterB._id);
    assert.strictEqual(String(updatedRecruiterB.companyId), String(submittedCompanyId));
    assert.strictEqual(updatedRecruiterB.companyName, "Nova Robotics Technologies Inc");

    // Both Recruiter A and Recruiter B are linked to the verified company
    const totalLinkedRecruiters = await Recruiter.countDocuments({ companyId: submittedCompanyId });
    assert.strictEqual(totalLinkedRecruiters, 2, "Both recruiters must be linked to the company");

    // Stage 11: Create published job and internship, verify they reference the company
    const publishedJob = await Job.create({
      title: "Robotics Firmware Engineer",
      companyId: submittedCompanyId,
      recruiterId: e2eRecruiterA._id,
      workMode: JOB_WORK_MODES.REMOTE,
      employmentType: EMPLOYMENT_TYPES.FULL_TIME,
      experience: "2-4 years",
      category: "Engineering",
      department: "Hardware",
      location: { city: "Bengaluru", state: "Karnataka" },
      aboutTheRole: "Firmware development for industrial robotics",
      status: JOB_STATUS.PUBLISHED,
    });

    const publishedInternship = await Internship.create({
      title: "Robotics Research Intern",
      companyId: submittedCompanyId,
      recruiterId: e2eRecruiterB._id,
      internshipType: "FULL_TIME",
      workMode: INTERNSHIP_WORK_MODES.HYBRID,
      location: "Bengaluru",
      eligibility: "B.Tech/M.Tech Robotics",
      requirements: "ROS, C++, Python",
      rolesAndResponsibilities: "Robotics path planning research",
      aboutRole: "Research internship in robotics",
      applicationDeadline: new Date(Date.now() + 864000000),
      category: "Engineering",
      department: "Hardware",
      internshipDuration: "6 Months",
      numberOfOpenings: 2,
      stipend: { type: "Fixed", amount: 30000 },
      skillsRequired: ["ROS", "C++", "Python"],
      perks: ["Certificate", "Letter of Recommendation"],
      status: INTERNSHIP_STATUS.PUBLISHED,
    });

    assert.strictEqual(String(publishedJob.companyId), String(submittedCompanyId));
    assert.strictEqual(String(publishedInternship.companyId), String(submittedCompanyId));

    // Stage 12: Directory stats aggregation reflects the real counts
    const updatedDirRes = await request(app).get("/api/v1/companies/directory");
    const updatedInDir = updatedDirRes.body.data.companies.find(
      (c) => c._id === submittedCompanyId
    );
    assert.ok(updatedInDir);
    assert.strictEqual(updatedInDir.totalRecruiters, 2, "Directory must show 2 linked recruiters");
    assert.strictEqual(updatedInDir.totalPost, 2, "Directory must show 2 active posts (1 job + 1 internship)");

    // Stage 13: Duplicate submission protection: Recruiter submitting same normalized name
    // links to existing verified company without creating a duplicate record
    const duplicateRes = await request(app)
      .post("/api/v1/company-info")
      .set("Authorization", `Bearer ${e2eRecruiterBToken}`)
      .send({ organizationName: "  nova robotics technologies inc  " });

    assert.strictEqual(duplicateRes.status, 201);
    assert.strictEqual(duplicateRes.body.data._id, submittedCompanyId);

    const companyCountByName = await Company.countDocuments({
      organizationName: /nova robotics technologies inc/i,
    });
    assert.strictEqual(companyCountByName, 1, "Duplicate unlisted submission must NOT create duplicate company");
  });
});
