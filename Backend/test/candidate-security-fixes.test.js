import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { default: env } = await import("../src/config/env.config.js");
const { isTrustedOrigin, corsSecurityOptions } = await import(
  "../src/middlewares/cors-security.middleware.js"
);
const { protectCookieAuthenticatedRequests } = await import(
  "../src/middlewares/cors-security.middleware.js"
);
const { authMiddleware } = await import("../src/middlewares/auth.middleware.js");
const { getCookieOptions, getClearCookieOptions } = await import(
  "../src/utils/cookie.util.js"
);
const { default: Candidate } = await import(
  "../src/modules/candidate/models/candidate.model.js"
);
const { default: candidateGuidanceRepository } = await import(
  "../src/modules/career-guidance/repositories/career-guidance.repository.js"
);
const { default: careerGuidanceService } = await import(
  "../src/modules/career-guidance/services/career-guidance.service.js"
);
const { requireGuidanceCandidate } = await import(
  "../src/modules/career-guidance/permissions/career-guidance.permissions.js"
);
const { requireAdminModulePermission } = await import(
  "../src/middlewares/admin.middleware.js"
);
const { requireRecruiter } = await import(
  "../src/modules/recruiter/permissions/recruiter.permissions.js"
);
const { default: applicationRepository } = await import(
  "../src/modules/application/repositories/application.repository.js"
);
const { default: Application } = await import(
  "../src/modules/application/models/application.model.js"
);
const { default: Recruiter } = await import(
  "../src/modules/recruiter/models/recruiter.model.js"
);
const { default: applicationService } = await import(
  "../src/modules/application/services/application.service.js"
);
const { default: paymentRepository } = await import(
  "../src/modules/payment/repositories/payment.repository.js"
);
const { default: paymentService } = await import(
  "../src/modules/payment/services/payment.service.js"
);
const { Interview } = await import(
  "../src/modules/interview/models/interview.model.js"
);
const { scheduleInterview, getInterviewById } = await import(
  "../src/modules/interview/services/interview.service.js"
);

const frontendOrigin = new URL(env.FRONTEND_URL.split(",")[0]).origin;

test("CAND-02: configured frontend origin is accepted with credentials and no wildcard", () => {
  let callbackError;
  let callbackOrigin;
  corsSecurityOptions.origin(frontendOrigin, (error, origin) => {
    callbackError = error;
    callbackOrigin = origin;
  });

  assert.equal(callbackError, null);
  assert.equal(callbackOrigin, frontendOrigin);
  assert.equal(corsSecurityOptions.credentials, true);
  assert.notEqual(callbackOrigin, "*");
});

test("CAND-01: new candidate preferences remain unset until the student saves them", () => {
  const candidate = new Candidate({
    userId: "507f1f77bcf86cd799439011",
    firstName: "New",
    lastName: "Student",
  });

  assert.equal(candidate.preferences?.availabilityToJoin, undefined);
  assert.equal(candidate.preferences?.willingToRelocate, undefined);
  assert.equal(candidate.preferences?.openToWork, undefined);
});

test("CAND-02: untrusted origins are not granted credentialed CORS access", () => {
  let callbackResult;

  corsSecurityOptions.origin("https://attacker.example", (_error, value) => {
    callbackResult = value;
  });

  assert.equal(callbackResult, false);
  assert.equal(isTrustedOrigin("https://attacker.example"), false);
});

test("CAND-02: cookie-authenticated unsafe requests require a trusted Origin", () => {
  const runGuard = (origin) => {
    let nextError;
    protectCookieAuthenticatedRequests({
      method: "POST",
      cookies: { accessToken: "cookie-token" },
      get: () => origin,
    }, null, (error) => { nextError = error; });
    return nextError;
  };

  assert.equal(runGuard("https://attacker.example").statusCode, 403);
  assert.equal(runGuard(frontendOrigin), undefined);
});

test("CAND-02: auth and clearing cookies use the production cross-site policy securely", () => {
  const originalNodeEnv = process.env.NODE_ENV;
  process.env.NODE_ENV = "production";

  try {
    for (const options of [getCookieOptions("15m"), getClearCookieOptions()]) {
      assert.equal(options.httpOnly, true);
      assert.equal(options.secure, true);
      assert.equal(options.sameSite, "none");
    }
  } finally {
    if (originalNodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = originalNodeEnv;
  }
});

test("CAND-03: unauthenticated requests are rejected by the route auth middleware", async () => {
  let nextError;
  await authMiddleware({ cookies: {}, headers: {} }, {}, (error) => { nextError = error; });
  assert.equal(nextError.statusCode, 401);
});

test("CAND-03: candidate role guard rejects missing auth and non-candidates", async () => {
  for (const user of [undefined, { id: "user-id", role: "recruiter" }]) {
    let nextError;
    requireGuidanceCandidate({ user }, null, (error) => { nextError = error; });
    assert.ok(nextError);
    assert.equal(nextError.statusCode, user ? 403 : 401);
  }

  let passed = false;
  requireGuidanceCandidate(
    { user: { id: "candidate-user", role: "candidate" } },
    null,
    () => { passed = true; },
  );
  assert.equal(passed, true);
});

test("CAND-03: a consultation is created for the authenticated candidate, ignoring supplied candidateId", async () => {
  const originalCandidateFindOne = Candidate.findOne;
  const originalCreate = candidateGuidanceRepository.createConsultationDetails;
  let created;
  Candidate.findOne = async () => ({ _id: "candidate-record-own" });
  candidateGuidanceRepository.createConsultationDetails = async (payload) => {
    created = payload;
    return payload;
  };

  try {
    const result = await careerGuidanceService.createConsultationDetails("user-own", {
      candidateId: "candidate-record-other",
      fullName: "Candidate",
      mobileNumber: "1234567890",
      emailAddress: "candidate@example.test",
      goalsAndChallenges: "Career planning",
    });
    assert.equal(created.candidateId, "candidate-record-own");
    assert.equal(result.fullName, "Candidate");
  } finally {
    Candidate.findOne = originalCandidateFindOne;
    candidateGuidanceRepository.createConsultationDetails = originalCreate;
  }
});

test("CAND-03: a candidate without a Candidate profile cannot create a consultation", async () => {
  const originalCandidateFindOne = Candidate.findOne;
  const originalCreate = candidateGuidanceRepository.createConsultationDetails;
  let createCalled = false;
  Candidate.findOne = async () => null;
  candidateGuidanceRepository.createConsultationDetails = async () => { createCalled = true; };

  try {
    await assert.rejects(
      () => careerGuidanceService.createConsultationDetails("user-id", {
        fullName: "Candidate",
        mobileNumber: "1234567890",
        emailAddress: "candidate@example.test",
        goalsAndChallenges: "Career planning",
      }),
      (error) => error.statusCode === 404,
    );
    assert.equal(createCalled, false);
  } finally {
    Candidate.findOne = originalCandidateFindOne;
    candidateGuidanceRepository.createConsultationDetails = originalCreate;
  }
});

test("CAND-03: consultation detail reads are scoped to the candidate profile", async () => {
  const originalCandidateFindOne = Candidate.findOne;
  const originalFindDetails = candidateGuidanceRepository.getConsultationDetailsById;
  Candidate.findOne = async ({ userId }) => ({
    _id: userId === "user-own" ? "candidate-record-own" : "candidate-record-other",
  });
  candidateGuidanceRepository.getConsultationDetailsById = async (_id, candidateId) =>
    candidateId === "candidate-record-own" ? { candidateId } : null;

  try {
    const own = await careerGuidanceService.getConsultationDetailsById(
      "consultation-id",
      "user-own",
    );
    assert.equal(own.candidateId, "candidate-record-own");
    await assert.rejects(
      () => careerGuidanceService.getConsultationDetailsById("consultation-id", "user-other"),
      (error) => error.statusCode === 404,
    );
  } finally {
    Candidate.findOne = originalCandidateFindOne;
    candidateGuidanceRepository.getConsultationDetailsById = originalFindDetails;
  }
});

test("CAND-03: payment verification cannot mutate another user's payment", async () => {
  const originalCandidateFindOne = Candidate.findOne;
  const originalFindPayment = paymentRepository.findPaymentByOrderId;
  const originalVerify = paymentService.verifyPayment;
  let verifyCalled = false;
  Candidate.findOne = async () => ({ _id: "candidate-record-other" });
  paymentRepository.findPaymentByOrderId = async () => ({
    userId: "user-owner",
    moduleType: "CareerGuidance",
    referenceId: "consultation-id",
  });
  paymentService.verifyPayment = async () => { verifyCalled = true; };

  try {
    await assert.rejects(
      () => careerGuidanceService.verifyPayment({ razorpay_order_id: "order-id" }, "user-other"),
      (error) => error.statusCode === 404,
    );
    assert.equal(verifyCalled, false);
  } finally {
    Candidate.findOne = originalCandidateFindOne;
    paymentRepository.findPaymentByOrderId = originalFindPayment;
    paymentService.verifyPayment = originalVerify;
  }
});

test("CAND-03: existing admin permission still authorizes admin guidance operations", async () => {
  const middleware = requireAdminModulePermission("career-guidance");
  let passed = false;
  let nextError;
  await middleware({ user: { id: "admin-id", role: "admin" }, method: "PATCH" }, null, (error) => {
    nextError = error;
    if (!error) passed = true;
  });
  assert.equal(nextError, undefined);
  assert.equal(passed, true);

  let candidateError;
  await middleware({ user: { id: "candidate-id", role: "candidate" }, method: "PATCH" }, null, (error) => {
    candidateError = error;
  });
  assert.equal(candidateError.statusCode, 403);
});

const withInterviewMocks = async (run) => {
  const originals = {
    verifyOwnership: applicationRepository.verifyRecruiterOwnership,
    getApplication: applicationRepository.getApplicationById,
    updateStatus: applicationService.updateApplicationStatus,
    findInterview: Interview.findOne,
    findById: Interview.findById,
    createInterview: Interview.create,
  };
  const calls = {};

  try {
    await run(calls);
  } finally {
    applicationRepository.verifyRecruiterOwnership = originals.verifyOwnership;
    applicationRepository.getApplicationById = originals.getApplication;
    applicationService.updateApplicationStatus = originals.updateStatus;
    Interview.findOne = originals.findInterview;
    Interview.findById = originals.findById;
    Interview.create = originals.createInterview;
  }
};

test("CAND-04: interview scheduling rejects unauthenticated and non-recruiter callers", async () => {
  let authError;
  await authMiddleware({ cookies: {}, headers: {} }, {}, (error) => { authError = error; });
  let nextError;
  requireRecruiter({ user: { id: "candidate-id", role: "candidate" } }, null, (error) => {
    nextError = error;
  });

  assert.equal(authError.statusCode, 401);
  assert.equal(nextError.statusCode, 403);
});

test("CAND-04: recruiter ownership repository accepts only the opportunity owner", async () => {
  const originalApplicationFindById = Application.findById;
  const originalRecruiterFindOne = Recruiter.findOne;
  let relatedRecruiterId = "recruiter-record-owner";
  Application.findById = () => ({
    populate() { return this; },
    lean: async () => ({
      jobId: { recruiterId: relatedRecruiterId },
      internshipId: null,
    }),
  });
  Recruiter.findOne = () => ({ select: async () => ({ _id: "recruiter-record-owner" }) });

  try {
    assert.equal(
      await applicationRepository.verifyRecruiterOwnership("application-id", "recruiter-user-owner"),
      true,
    );
    relatedRecruiterId = "recruiter-record-other";
    await assert.rejects(
      () => applicationRepository.verifyRecruiterOwnership("application-id", "recruiter-user-owner"),
      (error) => error.statusCode === 403,
    );
    Application.findById = () => ({
      populate() { return this; },
      lean: async () => null,
    });
    await assert.rejects(
      () => applicationRepository.verifyRecruiterOwnership("missing-application", "recruiter-user-owner"),
      (error) => error.statusCode === 404,
    );
  } finally {
    Application.findById = originalApplicationFindById;
    Recruiter.findOne = originalRecruiterFindOne;
  }
});

test("CAND-04: only an owning recruiter can schedule and update application status", async () => {
  await withInterviewMocks(async (calls) => {
    applicationRepository.verifyRecruiterOwnership = async (applicationId, recruiterId) => {
      calls.ownership = [applicationId, recruiterId];
      if (recruiterId !== "recruiter-owner") {
        const error = new Error("Unauthorized");
        error.statusCode = 403;
        throw error;
      }
      return true;
    };
    applicationRepository.getApplicationById = async () => ({
      applicationType: "JOB",
      jobId: "job-owned",
    });
    Interview.findOne = async () => null;
    Interview.create = async (data) => ({ _id: "interview-id", ...data });
    applicationService.updateApplicationStatus = async (...args) => { calls.status = args; };

    const interview = await scheduleInterview("recruiter-owner", {
      applicationId: "application-id",
      scheduledAt: new Date(Date.now() + 60_000),
    });
    assert.equal(interview._id, "interview-id");
    assert.deepEqual(calls.ownership, ["application-id", "recruiter-owner"]);
    assert.equal(calls.status[0], "application-id");

    await assert.rejects(
      () => scheduleInterview("recruiter-other", {
        applicationId: "application-id",
        scheduledAt: new Date(Date.now() + 60_000),
      }),
      (error) => error.statusCode === 403,
    );
    assert.equal(calls.status.length, 4);
  });
});

test("CAND-04: nonexistent applications are rejected before interview creation or status update", async () => {
  await withInterviewMocks(async (calls) => {
    applicationRepository.verifyRecruiterOwnership = async () => {
      const error = new Error("Application not found");
      error.statusCode = 404;
      throw error;
    };
    Interview.create = async () => { calls.created = true; };
    applicationService.updateApplicationStatus = async () => { calls.statusUpdated = true; };

    await assert.rejects(
      () => scheduleInterview("recruiter-id", {
        applicationId: "missing-application",
        scheduledAt: new Date(Date.now() + 60_000),
      }),
      (error) => error.statusCode === 404,
    );
    assert.equal(calls.created, undefined);
    assert.equal(calls.statusUpdated, undefined);
  });
});

test("CAND-10: candidates and the owning recruiter can read interview details only", async () => {
  await withInterviewMocks(async () => {
    const interview = {
      _id: "interview-id",
      recruiterId: "recruiter-owner",
      applicationId: "application-id",
    };
    Interview.findById = async () => interview;
    applicationRepository.getApplicationById = async () => ({ candidateId: "candidate-owner" });

    assert.equal((await getInterviewById("interview-id", {
      id: "recruiter-owner",
      role: "recruiter",
    }))._id, "interview-id");
    assert.equal((await getInterviewById("interview-id", {
      id: "candidate-owner",
      role: "candidate",
    }))._id, "interview-id");
    await assert.rejects(
      () => getInterviewById("interview-id", { id: "candidate-other", role: "candidate" }),
      (error) => error.statusCode === 403,
    );
    await assert.rejects(
      () => getInterviewById("interview-id", { id: "recruiter-other", role: "recruiter" }),
      (error) => error.statusCode === 403,
    );
  });
});

test("CAND-10: missing interview returns the existing not-found error", async () => {
  await withInterviewMocks(async () => {
    Interview.findById = async () => null;
    await assert.rejects(
      () => getInterviewById("missing-id", { id: "recruiter-id", role: "recruiter" }),
      (error) => error.statusCode === 404,
    );
  });
});
