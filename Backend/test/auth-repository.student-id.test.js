import assert from "node:assert/strict";
import test, { mock } from "node:test";

const calls = [];
const User = {
  async createStudentAccount(...args) {
    calls.push(["createStudentAccount", ...args]);
    return { kind: "student-account" };
  },
  async create(...args) {
    calls.push(["create", ...args]);
    if (Array.isArray(args[0])) {
      return [{ kind: "user-account" }];
    }
    return { kind: "user-account" };
  },
};

mock.module(new URL("../src/modules/auth/models/user.model.js", import.meta.url).href, {
  defaultExport: User,
});
mock.module(new URL("../src/modules/auth/models/otp.model.js", import.meta.url).href, {
  defaultExport: {},
});

const repository = await import("../src/modules/auth/repositories/auth.repository.js");

test.beforeEach(() => {
  calls.length = 0;
});

test("createUser routes student and candidate roles through sequential ID generation", async () => {
  const studentData = { email: "student@example.com", role: "student" };
  const candidateData = { email: "candidate@example.com", role: "candidate" };
  const session = { id: "session" };

  assert.deepEqual(await repository.createUser(studentData), { kind: "student-account" });
  assert.deepEqual(await repository.createUser(candidateData, session), {
    kind: "student-account",
  });
  assert.deepEqual(calls, [
    ["createStudentAccount", studentData, undefined],
    ["createStudentAccount", candidateData, { session }],
  ]);
});

test("createUser preserves non-student session and non-session creation paths", async () => {
  const session = { id: "session" };
  const inSession = { email: "admin@example.com", role: "admin" };
  const outsideSession = { email: "recruiter@example.com", role: "recruiter" };

  assert.deepEqual(await repository.createUser(inSession, session), { kind: "user-account" });
  assert.deepEqual(await repository.createUser(outsideSession), { kind: "user-account" });
  assert.deepEqual(calls, [
    ["create", [inSession], { session }],
    ["create", outsideSession],
  ]);
});

test("createGoogleUser uses student ID creation only for student and candidate roles", async () => {
  const studentData = { email: "google-student@example.com", role: "student" };
  const recruiterData = { email: "google-recruiter@example.com", role: "recruiter" };

  assert.deepEqual(await repository.createGoogleUser(studentData), {
    kind: "student-account",
  });
  assert.deepEqual(await repository.createGoogleUser(recruiterData), {
    kind: "user-account",
  });
  assert.deepEqual(calls, [
    ["createStudentAccount", studentData],
    ["create", recruiterData],
  ]);
});
