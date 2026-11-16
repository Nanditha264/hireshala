import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

// Models
import Company, { COMPANY_VERIFICATION_STATUS } from "../src/modules/company/models/company.model.js";
import Recruiter from "../src/modules/recruiter/models/recruiter.model.js";
import Job, { JOB_STATUS, JOB_WORK_MODES, EMPLOYMENT_TYPES } from "../src/modules/job/models/job.model.js";
import Internship, { INTERNSHIP_STATUS, INTERNSHIP_WORK_MODES } from "../src/modules/internship/models/internship.model.js";

// Services & Repositories
import {
  getDirectoryCompaniesService,
  getNotListedCompaniesService,
  promoteCompanyService,
  verifyCompanyService,
  deleteCompanyService,
  createCompanyService,
  getMyCompanyService,
  getCompanyByIdService,
  getAdminCompanyByIdService,
  createAdminCompanyService,
  formatCompanyDetails,
  getHomepageLogosService,
  updateCompanyHomepageVisibilityService,
} from "../src/modules/company/services/company.service.js";

import {
  getDirectoryCompanies,
  getNotListedCompanies,
  findCompanyById,
} from "../src/modules/company/repositories/company.repository.js";

// Validations
import {
  promoteCompanySchema,
  directoryQuerySchema,
  notListedQuerySchema,
} from "../src/modules/company/validations/company.validation.js";

const TEST_DB_URI = "mongodb://127.0.0.1:27017/hireshala_phase3b_contract_test";

test("PHASE 3B MASTER CONTRACT FINALIZATION & PARITY TEST SUITE", async (t) => {
  // Connect to isolated local test database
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

  // Setup common test fixtures in MongoDB
  const adminId = new mongoose.Types.ObjectId();
  const recruiterUserId = new mongoose.Types.ObjectId();

  const recruiter = await Recruiter.create({
    userId: recruiterUserId,
    firstName: "Rohan",
    lastName: "Verma",
    personalEmail: "rohan.recruiter@techventures.io",
    companyEmail: "rohan@techventures.io",
    contactNumber: "9876543210",
    companyName: "TechVentures Global",
  });

  // 1. Create a verified company with all canonical fields
  const verifiedCompany = await Company.create({
    organizationName: "TechVentures Global",
    industry: "Information Technology",
    officialEmail: "contact@techventures.io",
    contactNumber: "9876543210",
    location: "Bengaluru, India",
    fullAddress: "Prestige Tech Park, Marathahalli-Sarjapur Outer Ring Road, Bengaluru 560103",
    yearFounded: "2018",
    companyType: "Enterprise",
    website: "https://techventures.io",
    logo: "https://res.cloudinary.com/hireshala/image/upload/techventures.png",
    showOnWebsite: true,
    verificationStatus: COMPANY_VERIFICATION_STATUS.VERIFIED,
    createdBy: adminId,
    createdByModel: "Admin",
    recruiterId: recruiter._id,
  });

  // Link recruiter to verified company
  await Recruiter.findByIdAndUpdate(recruiter._id, { companyId: verifiedCompany._id });

  // Create an active job for verifiedCompany
  await Job.create({
    title: "Senior Full Stack Engineer",
    companyId: verifiedCompany._id,
    recruiterId: recruiter._id,
    workMode: JOB_WORK_MODES.REMOTE,
    employmentType: EMPLOYMENT_TYPES.FULL_TIME,
    experience: "3-5 years",
    category: "Engineering",
    department: "Software",
    location: { city: "Bengaluru", state: "Karnataka" },
    aboutTheRole: "Lead backend and frontend web development",
    status: JOB_STATUS.PUBLISHED,
  });

  // 2. Create a pending company awaiting admin addition
  const pendingRecruiterUserId = new mongoose.Types.ObjectId();
  const pendingRecruiter = await Recruiter.create({
    userId: pendingRecruiterUserId,
    firstName: "Sneha",
    lastName: "Kapoor",
    personalEmail: "sneha.k@cloudmatrix.ai",
    companyEmail: "sneha@cloudmatrix.ai",
    contactNumber: "9123456780",
    companyName: "CloudMatrix AI Labs",
  });

  const pendingCompany = await Company.create({
    organizationName: "CloudMatrix AI Labs",
    industry: "Artificial Intelligence",
    officialEmail: "hello@cloudmatrix.ai",
    contactNumber: "9123456780",
    location: "Hyderabad, India",
    fullAddress: "Hitec City, Madhapur, Hyderabad 500081",
    yearFounded: "2023",
    companyType: "Startup",
    website: "https://cloudmatrix.ai",
    logo: "https://res.cloudinary.com/hireshala/image/upload/cloudmatrix.png",
    showOnWebsite: false,
    verificationStatus: COMPANY_VERIFICATION_STATUS.PENDING,
    createdBy: pendingRecruiter._id,
    createdByModel: "Recruiter",
    recruiterId: pendingRecruiter._id,
  });

  await Recruiter.findByIdAndUpdate(pendingRecruiter._id, { companyId: pendingCompany._id });

  // --------------------------------------------------------------------------
  // TEST 1: Directory Response Field Parity
  // --------------------------------------------------------------------------
  await t.test("TEST 1: Directory response field parity", async () => {
    const results = await getDirectoryCompanies({ page: 1, limit: 10 });
    assert.strictEqual(Array.isArray(results), true);
    assert.strictEqual(results.length >= 1, true);

    const dirItem = results.find((c) => String(c._id) === String(verifiedCompany._id));
    assert.ok(dirItem, "Verified company must appear in directory");

    // Check all frontend-expected property names
    assert.strictEqual(dirItem.companyName, "TechVentures Global");
    assert.strictEqual(dirItem.organizationName, "TechVentures Global");
    assert.strictEqual(dirItem.companyIcon, "https://res.cloudinary.com/hireshala/image/upload/techventures.png");
    assert.strictEqual(dirItem.logo, "https://res.cloudinary.com/hireshala/image/upload/techventures.png");
    assert.strictEqual(dirItem.companyWebsite, "https://techventures.io");
    assert.strictEqual(dirItem.website, "https://techventures.io");
    assert.strictEqual(dirItem.companyType, "Enterprise");
    assert.strictEqual(dirItem.contactEmail, "contact@techventures.io");
    assert.strictEqual(dirItem.officialEmail, "contact@techventures.io");
    assert.strictEqual(dirItem.establishedYear, "2018");
    assert.strictEqual(dirItem.yearFounded, "2018");
    assert.strictEqual(dirItem.fullAddress, "Prestige Tech Park, Marathahalli-Sarjapur Outer Ring Road, Bengaluru 560103");
    assert.strictEqual(dirItem.location, "Bengaluru, India");
    assert.strictEqual(dirItem.industry, "Information Technology");
    assert.strictEqual(dirItem.totalRecruiters, 1);
    assert.strictEqual(dirItem.totalPost, 1);
    assert.strictEqual(typeof dirItem.totalSelections, "number");
  });

  // --------------------------------------------------------------------------
  // TEST 2: Not Listed Response Field Parity
  // --------------------------------------------------------------------------
  await t.test("TEST 2: Not Listed response field parity", async () => {
    const results = await getNotListedCompanies({ page: 1, limit: 10 });
    assert.strictEqual(Array.isArray(results), true);
    assert.strictEqual(results.length >= 1, true);

    const notListedItem = results.find((c) => String(c._id) === String(pendingCompany._id));
    assert.ok(notListedItem, "Pending company must appear in Not Listed list");

    // Check all frontend-expected property names
    assert.strictEqual(notListedItem.companyName, "CloudMatrix AI Labs");
    assert.strictEqual(notListedItem.recruiterName, "Sneha Kapoor");
    assert.strictEqual(notListedItem.website, "https://cloudmatrix.ai");
    assert.strictEqual(notListedItem.companyWebsite, "https://cloudmatrix.ai");
    assert.strictEqual(notListedItem.companyIcon, "https://res.cloudinary.com/hireshala/image/upload/cloudmatrix.png");
    assert.strictEqual(notListedItem.logo, "https://res.cloudinary.com/hireshala/image/upload/cloudmatrix.png");
    assert.strictEqual(notListedItem.workEmail, "sneha@cloudmatrix.ai");
    assert.strictEqual(notListedItem.contactEmail, "sneha@cloudmatrix.ai");
    assert.strictEqual(notListedItem.mobileNo, "9123456780");
    assert.strictEqual(notListedItem.location, "Hyderabad, India");
    assert.strictEqual(notListedItem.industry, "Artificial Intelligence");
    assert.ok(notListedItem.requestedAt, "Must include requestedAt timestamp");
    assert.strictEqual(notListedItem.status, "Pending Approval");
  });

  // --------------------------------------------------------------------------
  // TEST 3: Single-Company Detail Response Parity
  // --------------------------------------------------------------------------
  await t.test("TEST 3: Single-company detail response parity (Admin & Recruiter)", async () => {
    // 3A: Admin single-company details
    const adminDetail = await getAdminCompanyByIdService(verifiedCompany._id);
    assert.ok(adminDetail, "Admin detail should be returned");
    assert.strictEqual(String(adminDetail._id), String(verifiedCompany._id));
    assert.strictEqual(String(adminDetail.id), String(verifiedCompany._id));
    assert.strictEqual(adminDetail.companyName, "TechVentures Global");
    assert.strictEqual(adminDetail.organizationName, "TechVentures Global");
    assert.strictEqual(adminDetail.companyIcon, "https://res.cloudinary.com/hireshala/image/upload/techventures.png");
    assert.strictEqual(adminDetail.companyWebsite, "https://techventures.io");
    assert.strictEqual(adminDetail.contactEmail, "contact@techventures.io");
    assert.strictEqual(adminDetail.establishedYear, "2018");
    assert.strictEqual(adminDetail.mobileNo, "9876543210");
    assert.strictEqual(adminDetail.totalRecruiters, 1);
    assert.strictEqual(adminDetail.totalPost, 1);
    assert.strictEqual(typeof adminDetail.totalSelections, "number");

    // 3B: Recruiter single-company details (authorized)
    const recruiterDetail = await getCompanyByIdService(pendingCompany._id, pendingRecruiter._id);
    assert.ok(recruiterDetail, "Recruiter owner detail should be returned");
    assert.strictEqual(recruiterDetail.companyName, "CloudMatrix AI Labs");
    assert.strictEqual(recruiterDetail.contactEmail, "hello@cloudmatrix.ai");
    assert.strictEqual(recruiterDetail.companyWebsite, "https://cloudmatrix.ai");

    // 3C: getMyCompanyService parity
    const myComp = await getMyCompanyService(recruiter._id);
    assert.ok(myComp, "getMyCompanyService must return formatted company details");
    assert.strictEqual(myComp.companyName, "TechVentures Global");
    assert.strictEqual(myComp.organizationName, "TechVentures Global");
    assert.strictEqual(myComp.contactEmail, "contact@techventures.io");
    assert.strictEqual(myComp.establishedYear, "2018");
  });

  // --------------------------------------------------------------------------
  // TEST 4: Promotion Payload Field Persistence
  // --------------------------------------------------------------------------
  await t.test("TEST 4: Promotion payload field persistence (In-place DB update)", async () => {
    const promotionPayload = {
      companyName: "CloudMatrix AI Enterprise Labs",
      companyWebsite: "https://cloudmatrix.ai/enterprise",
      companyIcon: "https://res.cloudinary.com/hireshala/image/upload/cloudmatrix-promoted.png",
      companyType: "MNC",
      location: "Hyderabad & Bengaluru",
      industry: "Artificial Intelligence & Cloud",
      contactEmail: "admin@cloudmatrix.ai",
      fullAddress: "Tower 4, Hitec City Phase 2, Hyderabad 500081",
      establishedYear: "2022",
    };

    // Promote pending company
    const promoted = await promoteCompanyService(pendingCompany._id, promotionPayload, adminId);
    assert.ok(promoted, "Promote operation must return updated company");

    // Verify in database that fields were actually persisted
    const dbDoc = await Company.findById(pendingCompany._id);
    assert.strictEqual(String(dbDoc._id), String(pendingCompany._id), "Company _id must remain unchanged");
    assert.strictEqual(dbDoc.verificationStatus, COMPANY_VERIFICATION_STATUS.VERIFIED);
    assert.strictEqual(dbDoc.organizationName, "CloudMatrix AI Enterprise Labs");
    assert.strictEqual(dbDoc.website, "https://cloudmatrix.ai/enterprise");
    assert.strictEqual(dbDoc.logo, "https://res.cloudinary.com/hireshala/image/upload/cloudmatrix-promoted.png");
    assert.strictEqual(dbDoc.companyType, "MNC");
    assert.strictEqual(dbDoc.location, "Hyderabad & Bengaluru");
    assert.strictEqual(dbDoc.industry, "Artificial Intelligence & Cloud");
    assert.strictEqual(dbDoc.officialEmail, "admin@cloudmatrix.ai");
    assert.strictEqual(dbDoc.fullAddress, "Tower 4, Hitec City Phase 2, Hyderabad 500081");
    assert.strictEqual(dbDoc.yearFounded, "2022");

    // Verify linked recruiter was synchronized
    const updatedPendingRec = await Recruiter.findById(pendingRecruiter._id);
    assert.strictEqual(updatedPendingRec.companyName, "CloudMatrix AI Enterprise Labs");
  });

  // --------------------------------------------------------------------------
  // TEST 5: Legacy Response Compatibility
  // --------------------------------------------------------------------------
  await t.test("TEST 5: Legacy response compatibility (Canonical schema fields preserved)", async () => {
    const detail = await getAdminCompanyByIdService(verifiedCompany._id);

    // Canonical schema fields must remain intact
    assert.strictEqual(typeof detail.organizationName, "string");
    assert.strictEqual(typeof detail.officialEmail, "string");
    assert.strictEqual(typeof detail.contactNumber, "string");
    assert.strictEqual(typeof detail.location, "string");
    assert.strictEqual(typeof detail.website, "string");
    assert.strictEqual(typeof detail.logo, "string");
    assert.strictEqual(typeof detail.yearFounded, "string");
    assert.strictEqual(typeof detail.companyType, "string");
    assert.strictEqual(typeof detail.industry, "string");
    assert.strictEqual(typeof detail.showOnWebsite, "boolean");

    // Dual-aliases must also be present
    assert.strictEqual(detail.organizationName, detail.companyName);
    assert.strictEqual(detail.officialEmail, detail.contactEmail);
    assert.strictEqual(detail.contactNumber, detail.mobileNo);
    assert.strictEqual(detail.website, detail.companyWebsite);
    assert.strictEqual(detail.logo, detail.companyIcon);
    assert.strictEqual(detail.yearFounded, detail.establishedYear);
  });

  // --------------------------------------------------------------------------
  // TEST 6: Homepage Logo Visibility Regression
  // --------------------------------------------------------------------------
  await t.test("TEST 6: Homepage logo visibility regression", async () => {
    // Verified company has showOnWebsite: true and valid logo
    const publicLogosBefore = await getHomepageLogosService();
    const foundBefore = publicLogosBefore.some((c) => String(c._id) === String(verifiedCompany._id));
    assert.strictEqual(foundBefore, true, "Verified company with showOnWebsite: true must be visible");

    // Toggle off
    await updateCompanyHomepageVisibilityService(verifiedCompany._id, false);
    const publicLogosAfter = await getHomepageLogosService();
    const foundAfter = publicLogosAfter.some((c) => String(c._id) === String(verifiedCompany._id));
    assert.strictEqual(foundAfter, false, "Company with showOnWebsite: false must be excluded from public query");

    // Restore to true
    await updateCompanyHomepageVisibilityService(verifiedCompany._id, true);
  });

  // --------------------------------------------------------------------------
  // TEST 7: Admin and Recruiter Authorization
  // --------------------------------------------------------------------------
  await t.test("TEST 7: Admin and recruiter authorization enforcement", async () => {
    // 7A: Non-admin trying to promote company must be rejected
    const nonAdminRole = { role: "recruiter", id: recruiter._id };
    await assert.rejects(
      async () => {
        await deleteCompanyService(pendingCompany._id, nonAdminRole);
      },
      (err) => {
        assert.strictEqual(err.statusCode, 403);
        assert.match(err.message, /only admin can perform this action/i);
        return true;
      }
    );

    // 7B: Recruiter trying to access another recruiter's company details must be rejected (403)
    const otherRecruiterId = new mongoose.Types.ObjectId();
    await assert.rejects(
      async () => {
        await getCompanyByIdService(pendingCompany._id, otherRecruiterId);
      },
      (err) => {
        assert.strictEqual(err.statusCode, 403);
        assert.match(err.message, /you are not authorized to access this company/i);
        return true;
      }
    );
  });
});
