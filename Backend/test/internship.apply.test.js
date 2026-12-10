import test, { after } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

import Internship from "../src/modules/internship/models/internship.model.js";
import Application from "../src/modules/application/models/application.model.js";
import ApplicationCounter from "../src/modules/application/models/applicationCounter.model.js";
import Candidate from "../src/modules/candidate/models/candidate.model.js";
import Recruiter from "../src/modules/recruiter/models/recruiter.model.js";
import Job from "../src/modules/job/models/job.model.js";
import Notification from "../src/modules/notification/models/notification.model.js";
import applicationService from "../src/modules/application/services/application.service.js";

const oid = () => new mongoose.Types.ObjectId();
const applicationCodeCounters = new Map();
const chain = (result) => {
  const q = {};
  for (const m of ["sort", "skip", "limit", "select", "populate"]) q[m] = () => q;
  q.lean = async () => result;
  q.then = (res, rej) => Promise.resolve(result).then(res, rej);
  return q;
};
const withStubs = async (list, fn) => {
  const old = list.map(([o, n]) => o[n]);
  list.forEach(([o, n, f]) => (o[n] = f));
  try { return await fn(); } finally { list.forEach(([o, n], i) => (o[n] = old[i])); }
};

const setup = ({ internship, job = null, existing = null, createFails = false }) => {
  const log = { findOneQuery: null, created: [], inc: [] };
  const stubs = [
    [Candidate, "findOne", async () => ({ profileCompletionPercentage: 80 })],
    [Internship, "findOne", (q) => ((log.findOneQuery = q), chain(internship))],
    // used by the managed-payment check that runs before an application is saved
    [Internship, "findById", () => chain(internship)],
    [Job, "findById", () => chain(null)],
    [Job, "findOne", () => chain(job)],
    [Application, "findOne", () => chain(existing)],
    [Application, "find", () => chain([])],
    [Application, "create", async (d) => {
      if (createFails) throw Object.assign(new Error("dup"), { code: 11000 });
      log.created.push(d);
      return { _id: oid(), ...d };
    }],
    [ApplicationCounter, "findOne", (filter) =>
      chain(
        applicationCodeCounters.has(filter.key)
          ? { sequence: applicationCodeCounters.get(filter.key) }
          : null,
      )],
    [ApplicationCounter, "updateOne", async (filter, update) => {
      const current = applicationCodeCounters.get(filter.key) || 0;
      const next = update.$set?.sequence ?? Math.max(current, update.$max?.sequence || 0);
      applicationCodeCounters.set(filter.key, next);
      return { acknowledged: true };
    }],
    [ApplicationCounter, "findOneAndUpdate", async (filter) => {
      const sequence = (applicationCodeCounters.get(filter.key) || 0) + 1;
      applicationCodeCounters.set(filter.key, sequence);
      return { sequence };
    }],
    [Notification, "create", async (d) => d],
    [Internship, "updateOne", async (f, u) => (log.inc.push([f, u]), { modifiedCount: 1 })],
  ];
  return { log, stubs };
};

const apply = (iid) => applicationService.applyForOpportunity(oid(), { applicationType: "INTERNSHIP", internshipId: iid });

test("X2: cannot apply to a closed, draft, expired or missing internship", async () => {
  const { log, stubs } = setup({ internship: null }); // the open-listing query found nothing
  await withStubs(stubs, async () => {
    await assert.rejects(apply(oid()), (e) => e.statusCode === 400 && e.code === "INTERNSHIP_NOT_OPEN");
    // the lookup asks for published + active + deadline in the future
    assert.equal(log.findOneQuery.status, "PUBLISHED");
    assert.equal(log.findOneQuery.isActive, true);
    assert.ok(log.findOneQuery.applicationDeadline.$gte instanceof Date);
    assert.equal(log.created.length, 0);
    assert.equal(log.inc.length, 0);
    // no internshipId at all
    await assert.rejects(applicationService.applyForOpportunity(oid(), { applicationType: "INTERNSHIP" }), (e) => e.code === "INTERNSHIP_NOT_OPEN");
  });
});

test("X7: a successful apply raises applicationCount by 1", async () => {
  const iid = oid();
  const { log, stubs } = setup({ internship: { _id: iid, title: "Open one" } });
  await withStubs(stubs, async () => {
    const app = await apply(iid);
    assert.equal(app.applicationType, "INTERNSHIP");
    assert.equal(log.created.length, 1);
    assert.equal(log.inc.length, 1);
    assert.equal(String(log.inc[0][0]._id), String(iid));
    assert.deepEqual(log.inc[0][1], { $inc: { applicationCount: 1 } });
  });
});

test("X7: no increase when the apply fails (duplicate or already applied)", async () => {
  const iid = oid();
  let { log, stubs } = setup({ internship: { _id: iid }, existing: { _id: oid() } });
  await withStubs(stubs, async () => {
    await assert.rejects(apply(iid), (e) => e.statusCode === 400);
    assert.equal(log.inc.length, 0);
  });
  ({ log, stubs } = setup({ internship: { _id: iid }, createFails: true }));
  await withStubs(stubs, async () => {
    await assert.rejects(apply(iid));
    assert.equal(log.inc.length, 0);
  });
});

test("X7: a failing counter does not fail the application", async () => {
  const iid = oid();
  const { stubs } = setup({ internship: { _id: iid } });
  stubs.push([Internship, "updateOne", async () => { throw new Error("db down"); }]);
  await withStubs(stubs, async () => {
    assert.equal((await apply(iid)).applicationType, "INTERNSHIP");
  });
});

test("jobs are not affected by the internship check", async () => {
  const jobId = oid();
  const { log, stubs } = setup({
    internship: null,
    job: { _id: jobId, applicationEndDate: null },
  });
  await withStubs(stubs, async () => {
    const app = await applicationService.applyForOpportunity(oid(), {
      applicationType: "JOB",
      jobId,
    });
    assert.equal(app.applicationType, "JOB");
    assert.equal(log.inc.length, 0);
  });
});

test("X1: recruiter stats and applications use ALL internships, not just the first 10", async () => {
  const ids = Array.from({ length: 25 }, () => ({ _id: oid() }));
  let findLimit = "not-called", seenIds;
  const stubs = [
    [Recruiter, "findOne", () => chain({ _id: oid() })],
    [Internship, "find", () => ({ select: () => ({ lean: async () => ids }), limit: () => { findLimit = "limited"; } })],
    [Job, "find", () => chain([])],
    [Application, "aggregate", async (p) => ((seenIds = p[0].$match.$or[0].internshipId.$in), [{ _id: "APPLIED", count: 3 }])],
  ];
  await withStubs(stubs, async () => {
    const stats = await applicationService.getRecruiterApplicationStats(oid());
    assert.equal(seenIds.length, 25);
    assert.equal(findLimit, "not-called");
    assert.equal(stats.totalApplicant, 3);
  });
});

after(() => setTimeout(() => process.exit(process.exitCode || 0), 300).unref());
