import test, { mock, afterEach } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { default: Job } = await import("../src/modules/job/models/job.model.js");
const { default: Internship } = await import(
  "../src/modules/internship/models/internship.model.js"
);
const { default: Application } = await import(
  "../src/modules/application/models/application.model.js"
);
const { findRecruiterPostedJobs } = await import(
  "../src/modules/job/repositories/job.repository.js"
);
const { getRecruiterInternships } = await import(
  "../src/modules/internship/repositories/internship.repository.js"
);

const id = () => new mongoose.Types.ObjectId();

// Mongoose queries are chainable and resolve on .lean(); this stands in for one.
const fakeQuery = (rows) => {
  const calls = { select: null, skip: null, limit: null };
  const query = {
    sort: () => query,
    skip: (value) => {
      calls.skip = value;
      return query;
    },
    limit: (value) => {
      calls.limit = value;
      return query;
    },
    select: (value) => {
      calls.select = value;
      return query;
    },
    populate: () => query,
    lean: async () => rows,
  };
  return { query, calls };
};

afterEach(() => mock.restoreAll());

test("jobs: adds the application count counted per job", async () => {
  const [a, b] = [id(), id()];
  const { query, calls } = fakeQuery([
    { _id: a, title: "A" },
    { _id: b, title: "B" },
  ]);
  mock.method(Job, "find", () => query);
  const aggregate = mock.method(Application, "aggregate", async () => [
    { _id: a, count: 3 },
  ]);

  const jobs = await findRecruiterPostedJobs(id(), { page: 2, limit: 5 });

  assert.equal(jobs.length, 2);
  assert.equal(jobs[0].applicationCount, 3);
  assert.equal(jobs[1].applicationCount, 0);
  assert.equal(jobs[0].title, "A");
  assert.equal(calls.skip, 5);
  assert.equal(calls.limit, 5);
  assert.match(calls.select, /numberOfOpenings/);

  assert.equal(aggregate.mock.callCount(), 1);
  const [pipeline] = aggregate.mock.calls[0].arguments;
  assert.deepEqual(pipeline[0].$match.jobId.$in, [a, b]);
  assert.equal(pipeline[1].$group._id, "$jobId");
});

test("jobs: skips the count query when there are no jobs", async () => {
  const { query } = fakeQuery([]);
  mock.method(Job, "find", () => query);
  const aggregate = mock.method(Application, "aggregate", async () => []);

  const jobs = await findRecruiterPostedJobs(id());

  assert.deepEqual(jobs, []);
  assert.equal(aggregate.mock.callCount(), 0);
});

test("jobs: applies the status, work mode and default paging filters", async () => {
  const { query, calls } = fakeQuery([]);
  const find = mock.method(Job, "find", () => query);

  await findRecruiterPostedJobs(id(), { status: "PUBLISHED", workMode: "REMOTE" });

  const [filter] = find.mock.calls[0].arguments;
  assert.equal(filter.status, "PUBLISHED");
  assert.equal(filter.workMode, "REMOTE");
  assert.equal(calls.skip, 0);
  assert.equal(calls.limit, 10);
});

test("jobs: searches by text when a search term is given", async () => {
  const { query } = fakeQuery([]);
  const find = mock.method(Job, "find", () => query);

  await findRecruiterPostedJobs(id(), { search: "react" });

  const [filter] = find.mock.calls[0].arguments;
  assert.deepEqual(filter.$text, { $search: "react" });
  assert.ok(Array.isArray(filter.status.$in));
});

test("internships: adds the application count counted per internship", async () => {
  const [a, b] = [id(), id()];
  const { query, calls } = fakeQuery([
    { _id: a, title: "A" },
    { _id: b, title: "B" },
  ]);
  mock.method(Internship, "find", () => query);
  const aggregate = mock.method(Application, "aggregate", async () => [
    { _id: b, count: 2 },
  ]);

  const rows = await getRecruiterInternships(id(), { page: 3, limit: 4 });

  assert.equal(rows[0].applicationCount, 0);
  assert.equal(rows[1].applicationCount, 2);
  assert.equal(calls.skip, 8);
  assert.equal(calls.limit, 4);
  assert.match(calls.select, /numberOfOpenings/);
  assert.match(calls.select, /views/);

  const [pipeline] = aggregate.mock.calls[0].arguments;
  assert.deepEqual(pipeline[0].$match.internshipId.$in, [a, b]);
  assert.equal(pipeline[1].$group._id, "$internshipId");
});

test("internships: skips the count query when there are none", async () => {
  const { query } = fakeQuery([]);
  mock.method(Internship, "find", () => query);
  const aggregate = mock.method(Application, "aggregate", async () => []);

  const rows = await getRecruiterInternships(id());

  assert.deepEqual(rows, []);
  assert.equal(aggregate.mock.callCount(), 0);
});

test("internships: applies the status and work mode filters", async () => {
  const { query } = fakeQuery([]);
  const find = mock.method(Internship, "find", () => query);
  const recruiterId = id();

  await getRecruiterInternships(recruiterId, { status: "CLOSED", workMode: "HYBRID" });

  const [filter] = find.mock.calls[0].arguments;
  assert.equal(filter.status, "CLOSED");
  assert.equal(filter.workMode, "HYBRID");
  assert.equal(filter.recruiterId, recruiterId);
});
