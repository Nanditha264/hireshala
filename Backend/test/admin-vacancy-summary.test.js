import test from "node:test";
import assert from "node:assert/strict";
import express from "express";
import request from "supertest";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { default: Job } = await import("../src/modules/job/models/job.model.js");
const { default: Internship } = await import("../src/modules/internship/models/internship.model.js");
const {
  buildJobVacancyPipeline,
  buildInternshipVacancyPipeline,
  getVacancySummary,
} = await import("../src/modules/admin/vacancies/repositories/vacancies.repository.js");
const { getVacancySummaryService } = await import(
  "../src/modules/admin/vacancies/services/vacancies.service.js"
);
const { adminMiddleware } = await import("../src/middlewares/admin.middleware.js");
const { getVacancySummaryController } = await import(
  "../src/modules/admin/vacancies/controllers/vacancies.controller.js"
);
const vacanciesRouter = (await import(
  "../src/modules/admin/vacancies/routes/vacancies.routes.js"
)).default;
const { default: adminRouter } = await import("../src/modules/admin/admin.routes.js");
const { default: errorHandler } = await import(
  "../src/middlewares/errorHandler.middleware.js"
);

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

test("job vacancy aggregation excludes drafts, closed posts and expired deadlines", () => {
  const now = new Date("2026-12-02T10:00:00.000Z");
  const pipeline = buildJobVacancyPipeline(now);
  const match = pipeline[0].$match;

  assert.equal(match.status, "PUBLISHED");
  assert.deepEqual(match.$or, [
    { applicationEndDate: null },
    { applicationEndDate: { $exists: false } },
    { applicationEndDate: { $gte: now } },
  ]);
  assert.equal("$match" in pipeline[0], true);
  assert.equal(pipeline[1].$group.totalVacancies.$sum, 1);
  assert.equal(pipeline[1].$group.totalOpenings.$sum, "$numberOfOpenings");
});

test("internship vacancy aggregation excludes closed, inactive and expired records", () => {
  const now = new Date("2026-12-02T10:00:00.000Z");
  const pipeline = buildInternshipVacancyPipeline(now);
  const match = pipeline[0].$match;

  assert.equal(match.status, "PUBLISHED");
  assert.equal(match.isActive, true);
  assert.deepEqual(match.applicationDeadline, { $gte: now });
});

test("premium records are included because aggregation has no premium or managed exclusions", () => {
  const jobPipeline = JSON.stringify(buildJobVacancyPipeline());
  const internshipPipeline = JSON.stringify(buildInternshipVacancyPipeline());

  assert.equal(jobPipeline.includes("postedByType"), false);
  assert.equal(jobPipeline.includes("plan"), false);
  assert.equal(jobPipeline.includes("isPaid"), false);
  assert.equal(internshipPipeline.includes("postedByType"), false);
  assert.equal(internshipPipeline.includes("plan"), false);
  assert.equal(internshipPipeline.includes("isPaid"), false);
});

test("vacancy summary sums postings and openings while missing openings contribute zero", async () => {
  await withStubs(
    [
      [Job, "aggregate", async () => [{ totalOpenings: 12, totalVacancies: 3 }]],
      [Internship, "aggregate", async () => [{ totalOpenings: 8, totalVacancies: 2 }]],
    ],
    async () => {
      assert.deepEqual(await getVacancySummary(), {
        totalOpenings: 20,
        totalVacancies: 5,
      });
    },
  );

  await withStubs(
    [
      [Job, "aggregate", async () => []],
      [Internship, "aggregate", async () => []],
    ],
    async () => {
      assert.deepEqual(await getVacancySummary(), {
        totalOpenings: 0,
        totalVacancies: 0,
      });
    },
  );
});

test("vacancy summary service returns repository totals", async () => {
  await withStubs(
    [
      [Job, "aggregate", async () => [{ totalOpenings: 4, totalVacancies: 2 }]],
      [Internship, "aggregate", async () => [{ totalOpenings: 3, totalVacancies: 1 }]],
    ],
    async () => {
      assert.deepEqual(await getVacancySummaryService(), {
        totalOpenings: 7,
        totalVacancies: 3,
      });
    },
  );
});

test("admin middleware rejects non-admin roles", async () => {
  await assert.rejects(
    () =>
      new Promise((resolve, reject) => {
        adminMiddleware(
          { user: { role: "recruiter" }, baseUrl: "/api/v1/admin/vacancies" },
          {},
          (error) => (error ? reject(error) : resolve()),
        );
      }),
    (error) => error.statusCode === 403,
  );
});

test("admin middleware allows admin and superadmin roles", async () => {
  for (const role of ["admin", "superadmin"]) {
    let nextCalled = false;
    await adminMiddleware(
      { user: { role }, baseUrl: "/api/v1/admin/vacancies" },
      {},
      () => {
        nextCalled = true;
      },
    );
    assert.equal(nextCalled, true);
  }
});

test("vacancy summary route returns the service response", async () => {
  const app = express();
  app.use(express.json());
  app.use("/api/v1/admin/vacancies", vacanciesRouter);
  app.use(errorHandler);

  await withStubs(
    [
      [Job, "aggregate", async () => [{ totalOpenings: 5, totalVacancies: 2 }]],
      [Internship, "aggregate", async () => [{ totalOpenings: 7, totalVacancies: 3 }]],
    ],
    async () => {
      const response = await request(app).get("/api/v1/admin/vacancies/summary");

      assert.equal(response.status, 200);
      assert.equal(response.body.success, true);
      assert.equal(response.body.statusCode, 200);
      assert.deepEqual(response.body.data, {
        totalOpenings: 12,
        totalVacancies: 5,
      });
    },
  );
});

test("vacancy summary controller sends a successful ApiResponse", async () => {
  await withStubs(
    [
      [Job, "aggregate", async () => [{ totalOpenings: 6, totalVacancies: 2 }]],
      [Internship, "aggregate", async () => [{ totalOpenings: 4, totalVacancies: 1 }]],
    ],
    async () => {
      const response = {
        statusCode: null,
        body: null,
        status(code) {
          this.statusCode = code;
          return this;
        },
        json(body) {
          this.body = body;
          return this;
        },
      };

      await getVacancySummaryController({}, response, (error) => {
        throw error;
      });

      assert.equal(response.statusCode, null);
      assert.equal(response.body.success, true);
      assert.equal(response.body.statusCode, 200);
      assert.equal(response.body.message, "Vacancy summary fetched successfully");
      assert.deepEqual(response.body.data, {
        totalOpenings: 10,
        totalVacancies: 3,
      });
    },
  );
});

test("repository handles malformed aggregate rows and aggregate failures", async () => {
  await withStubs(
    [
      [Job, "aggregate", async () => [{ totalOpenings: "invalid", totalVacancies: null }]],
      [Internship, "aggregate", async () => [{ totalOpenings: 3, totalVacancies: 1 }]],
    ],
    async () => {
      assert.deepEqual(await getVacancySummary(), {
        totalOpenings: 3,
        totalVacancies: 1,
      });
    },
  );

  await assert.rejects(
    withStubs(
      [
        [Job, "aggregate", async () => { throw new Error("job aggregation failed"); }],
        [Internship, "aggregate", async () => []],
      ],
      () => getVacancySummary(),
    ),
    /job aggregation failed/,
  );
});

test("vacancy controller forwards repository and service errors", async () => {
  await assert.rejects(
    withStubs(
      [
        [Job, "aggregate", async () => { throw new Error("vacancy repository failed"); }],
        [Internship, "aggregate", async () => []],
      ],
      async () =>
        new Promise((resolve, reject) => {
          getVacancySummaryController({}, {}, (error) => {
            if (error) reject(error);
            else resolve();
          });
        }),
    ),
    /vacancy repository failed/,
  );
});

test("admin middleware rejects missing authentication and recruiter access", async () => {
  await assert.rejects(
    () =>
      new Promise((resolve, reject) => {
        adminMiddleware(
          { user: null, baseUrl: "/api/v1/admin/vacancies" },
          {},
          (error) => (error ? reject(error) : resolve()),
        );
      }),
    (error) => error.statusCode === 401,
  );

  await assert.rejects(
    () =>
      new Promise((resolve, reject) => {
        adminMiddleware(
          { user: { role: "candidate" }, baseUrl: "/api/v1/admin/vacancies" },
          {},
          (error) => (error ? reject(error) : resolve()),
        );
      }),
    (error) => error.statusCode === 403,
  );
});

test("mounted admin vacancy route returns 401 without authentication", async () => {
  const app = express();
  app.use(express.json());
  app.use("/api/v1/admin", adminRouter);
  app.use(errorHandler);

  const response = await request(app).get("/api/v1/admin/vacancies/summary");

  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
});

test("vacancy service forwards repository errors", async () => {
  await assert.rejects(
    withStubs(
      [
        [Job, "aggregate", async () => { throw new Error("service repository failed"); }],
        [Internship, "aggregate", async () => []],
      ],
      () => getVacancySummaryService(),
    ),
    /service repository failed/,
  );
});
