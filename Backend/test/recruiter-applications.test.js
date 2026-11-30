import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { default: Application } = await import(
  "../src/modules/application/models/application.model.js"
);
const { default: Candidate } = await import(
  "../src/modules/candidate/models/candidate.model.js"
);
const { default: applicationRepository } = await import(
  "../src/modules/application/repositories/application.repository.js"
);

const oid = () => new mongoose.Types.ObjectId();

const withStubs = async (stubs, fn) => {
  const originals = stubs.map(([target, key]) => target[key]);
  stubs.forEach(([target, key, impl]) => {
    target[key] = impl;
  });
  try {
    return await fn();
  } finally {
    stubs.forEach(([target, key], i) => {
      target[key] = originals[i];
    });
  }
};

const createFindChain = (result, tracker) => {
  const chain = {
    sort: (arg) => ((tracker.sort = arg), chain),
    skip: (arg) => ((tracker.skip = arg), chain),
    limit: (arg) => ((tracker.limit = arg), chain),
    populate: (path, select) => {
      tracker.populates.push({ path, select });
      return chain;
    },
    select: (fields) => ((tracker.select = fields), chain),
    lean: async () => result,
  };
  return chain;
};

test("getRecruiterApplications populates job/internship compensation and maps candidate mobile and skills", async () => {
  const userJob = oid();
  const userIntern = oid();
  const userUnpaid = oid();
  const userMissing = oid();
  const jobId = oid();
  const internPaidId = oid();
  const internUnpaidId = oid();

  const rawApplications = [
    {
      _id: oid(),
      applicationType: "JOB",
      status: "APPLIED",
      candidateId: {
        _id: userJob,
        firstName: "Asha",
        lastName: "Rao",
        email: "asha@example.com",
      },
      jobId: {
        _id: jobId,
        title: "Backend Engineer",
        department: "Engineering",
        workMode: "REMOTE",
        package: { isNotDisclosed: false, minCTC: 600000, maxCTC: 1000000 },
      },
      internshipId: null,
    },
    {
      _id: oid(),
      applicationType: "INTERNSHIP",
      status: "APPLIED",
      candidateId: {
        _id: userIntern,
        firstName: "Nand",
        lastName: "Sharma",
        email: "nand@example.com",
      },
      jobId: null,
      internshipId: {
        _id: internPaidId,
        title: "Software Engineer",
        department: "Product",
        workMode: "HYBRID",
        internshipType: "Paid",
        stipend: { min: 15000, max: 20000 },
      },
    },
    {
      _id: oid(),
      applicationType: "INTERNSHIP",
      status: "SHORTLISTED",
      candidateId: {
        _id: userUnpaid,
        firstName: "Riya",
        lastName: "Verma",
        email: "riya@example.com",
      },
      jobId: null,
      internshipId: {
        _id: internUnpaidId,
        title: "Design Intern",
        department: "Design",
        workMode: "ONSITE",
        internshipType: "Unpaid",
        stipend: { min: 0, max: 0 },
      },
    },
    {
      _id: oid(),
      applicationType: "JOB",
      status: "APPLIED",
      candidateId: {
        _id: userMissing,
        firstName: "Kabir",
        lastName: "Sen",
        email: "kabir@example.com",
      },
      jobId: {
        _id: jobId,
        title: "QA Engineer",
        department: "Quality",
        workMode: "WORK_FROM_OFFICE",
        package: { isNotDisclosed: true, minCTC: null, maxCTC: null },
      },
      internshipId: null,
    },
  ];

  const candidateDocs = [
    {
      userId: userJob,
      firstName: "Asha",
      lastName: "Rao",
      personal: { contactNumber: "9876543210", whatsappNumber: "9876500000" },
      preferences: { skills: ["Node.js", "MongoDB"] },
      resume: { url: "https://example.com/asha.pdf" },
    },
    {
      userId: userIntern,
      firstName: "Nand",
      lastName: "Sharma",
      personal: { whatsappNumber: "9123456789" },
      preferences: { skills: ["React", "TypeScript"] },
    },
    {
      userId: userUnpaid,
      firstName: "Riya",
      lastName: "Verma",
      personal: {},
      preferences: { skills: [] },
    },
  ];

  const appTracker = { populates: [] };
  const candTracker = { populates: [] };

  const result = await withStubs(
    [
      [Application, "find", () => createFindChain(rawApplications, appTracker)],
      [Application, "countDocuments", async () => rawApplications.length],
      [Candidate, "find", () => createFindChain(candidateDocs, candTracker)],
    ],
    () =>
      applicationRepository.getRecruiterApplications({
        jobIds: [jobId],
        internshipIds: [internPaidId, internUnpaidId],
        page: 1,
        limit: 10,
      })
  );

  // Verify opportunity compensation & department are populated
  const jobPop = appTracker.populates.find((p) => p.path === "jobId");
  const internPop = appTracker.populates.find((p) => p.path === "internshipId");
  assert.ok(jobPop?.select.includes("package"));
  assert.ok(jobPop?.select.includes("department"));
  assert.ok(internPop?.select.includes("stipend"));
  assert.ok(internPop?.select.includes("internshipType"));
  assert.ok(internPop?.select.includes("department"));

  // Verify only preferences.skills is selected on Candidate (not full preferences)
  assert.ok(candTracker.select.includes("preferences.skills"));
  assert.equal(candTracker.select.split(/\s+/).includes("preferences"), false);

  assert.equal(result.applications.length, 4);

  // Applicant 1: Job + contactNumber + preferences.skills
  const [app1, app2, app3, app4] = result.applications;
  assert.equal(app1.candidateId.phone, "9876543210");
  assert.equal(app1.candidateId.personal.contactNumber, "9876543210");
  assert.deepEqual(app1.candidateId.skills, ["Node.js", "MongoDB"]);
  assert.deepEqual(app1.candidateId.preferences, { skills: ["Node.js", "MongoDB"] });
  assert.deepEqual(app1.jobId.package, { isNotDisclosed: false, minCTC: 600000, maxCTC: 1000000 });

  // Applicant 2: Paid Internship + whatsappNumber fallback + preferences.skills
  assert.equal(app2.candidateId.phone, "9123456789");
  assert.deepEqual(app2.candidateId.skills, ["React", "TypeScript"]);
  assert.deepEqual(app2.internshipId.stipend, { min: 15000, max: 20000 });
  assert.equal(app2.internshipId.internshipType, "Paid");

  // Applicant 3: Unpaid Internship + empty optional profile fields
  assert.equal(app3.candidateId.phone, "");
  assert.deepEqual(app3.candidateId.skills, []);
  assert.equal(app3.internshipId.internshipType, "Unpaid");

  // Applicant 4: Missing Candidate profile document + undisclosed job package
  assert.equal(app4.candidateId.phone, "");
  assert.deepEqual(app4.candidateId.skills, []);
  assert.equal(app4.jobId.package.isNotDisclosed, true);
});

test("getCandidateProfile retrieves mobile from personal.contactNumber, skills from preferences.skills, and opportunity compensation", async () => {
  const userId = oid();
  const appId = oid();
  const appTracker = { populates: [] };
  const candTracker = { populates: [] };

  const applicationDoc = {
    _id: appId,
    applicationType: "INTERNSHIP",
    candidateId: { _id: userId, firstName: "Nand", lastName: "Sharma", email: "nand@example.com" },
    jobId: null,
    internshipId: {
      _id: oid(),
      title: "Software Engineer",
      department: "Engineering",
      internshipType: "Paid",
      stipend: { min: 12000, max: 18000 },
    },
    resumeId: null,
  };

  const candidateDoc = {
    userId,
    firstName: "Nand",
    lastName: "Sharma",
    personal: { contactNumber: "9988776655" },
    academics: { higherEducation: { degree: "B.Tech" } },
    experience: { hasInternshipExperience: false },
    preferences: { skills: ["JavaScript", "React"], preferredRoles: ["Frontend"] },
    resume: { url: "https://example.com/resume.pdf" },
  };

  const profile = await withStubs(
    [
      [Application, "findById", () => createFindChain(applicationDoc, appTracker)],
      [Candidate, "findOne", () => createFindChain(candidateDoc, candTracker)],
    ],
    () => applicationRepository.getCandidateProfile(appId)
  );

  const internPop = appTracker.populates.find((p) => p.path === "internshipId");
  const jobPop = appTracker.populates.find((p) => p.path === "jobId");
  assert.ok(internPop?.select.includes("stipend"));
  assert.ok(internPop?.select.includes("internshipType"));
  assert.ok(jobPop?.select.includes("package"));
  assert.ok(candTracker.select.includes("preferences.skills"));

  assert.equal(profile.candidate.phone, "9988776655");
  assert.deepEqual(profile.candidate.skills, ["JavaScript", "React"]);
  assert.deepEqual(profile.candidate.preferences, { skills: ["JavaScript", "React"] });
  assert.deepEqual(profile.internshipId.stipend, { min: 12000, max: 18000 });
});

test("getCandidateProfile handles missing optional candidate profile data without throwing", async () => {
  const userId = oid();
  const appId = oid();
  const appTracker = { populates: [] };
  const candTracker = { populates: [] };

  const applicationDoc = {
    _id: appId,
    applicationType: "JOB",
    candidateId: { _id: userId, firstName: "Sam", lastName: "Lee", email: "sam@example.com" },
    jobId: { _id: oid(), title: "Analyst", package: { isNotDisclosed: true } },
    internshipId: null,
    resumeId: null,
  };

  const profile = await withStubs(
    [
      [Application, "findById", () => createFindChain(applicationDoc, appTracker)],
      [Candidate, "findOne", () => createFindChain(null, candTracker)],
    ],
    () => applicationRepository.getCandidateProfile(appId)
  );

  assert.equal(profile.candidate.name, "Sam Lee");
  assert.equal(profile.candidate.phone, null);
  assert.deepEqual(profile.candidate.skills, []);
});
