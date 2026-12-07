import test from "node:test";
import assert from "node:assert/strict";

import User, { assignStudentIdBeforeSave } from "../src/modules/auth/models/user.model.js";
import {
  buildStudentId,
  isStudentIdDuplicateError,
} from "../src/modules/auth/utils/student-id.util.js";

test("student IDs retain the HS plus uppercase six-character format", () => {
  assert.equal(buildStudentId("507f1f77bcf86cd7994390ab"), "HS4390AB");
  assert.equal(buildStudentId(null), "");
});

test("the save hook assigns IDs only to new student and candidate accounts", () => {
  const student = new User({
    email: "student@example.com",
    role: "student",
    provider: "GOOGLE",
  });
  const candidate = new User({
    email: "candidate@example.com",
    role: "candidate",
    provider: "GOOGLE",
  });
  const recruiter = new User({
    email: "recruiter@example.com",
    role: "recruiter",
    provider: "GOOGLE",
  });
  const existingStudent = new User({
    email: "existing@example.com",
    role: "student",
    provider: "GOOGLE",
  });
  existingStudent.isNew = false;
  const identifiedStudent = new User({
    email: "identified@example.com",
    role: "student",
    provider: "GOOGLE",
    studentId: "HS000001",
  });

  assignStudentIdBeforeSave.call(student);
  assignStudentIdBeforeSave.call(candidate);
  assignStudentIdBeforeSave.call(recruiter);
  assignStudentIdBeforeSave.call(existingStudent);
  assignStudentIdBeforeSave.call(identifiedStudent);

  assert.match(student.studentId, /^HS[A-F0-9]{6}$/);
  assert.match(candidate.studentId, /^HS[A-F0-9]{6}$/);
  assert.equal(recruiter.studentId, undefined);
  assert.equal(existingStudent.studentId, undefined);
  assert.equal(identifiedStudent.studentId, "HS000001");
});

test("student accounts retry only duplicate studentId errors", async () => {
  const originalCreate = User.create;
  const attempts = [];
  User.create = async (data) => {
    attempts.push(data);
    if (attempts.length === 1) {
      const error = new Error("Duplicate studentId");
      error.code = 11000;
      error.keyPattern = { studentId: 1 };
      throw error;
    }
    return data;
  };

  try {
    const account = await User.createStudentAccount({
      email: "student@example.com",
      role: "student",
    });

    assert.equal(attempts.length, 2);
    assert.equal(attempts[0].studentId, undefined);
    assert.match(account.studentId, /^HS[A-F0-9]{6}$/);
  } finally {
    User.create = originalCreate;
  }
});

test("student account creation does not retry unrelated duplicate keys", async () => {
  const originalCreate = User.create;
  let attempts = 0;
  User.create = async () => {
    attempts += 1;
    const error = new Error("Duplicate email");
    error.code = 11000;
    error.keyPattern = { email: 1 };
    throw error;
  };

  try {
    await assert.rejects(
      User.createStudentAccount({ email: "student@example.com", role: "student" }),
      /Duplicate email/
    );
    assert.equal(attempts, 1);
  } finally {
    User.create = originalCreate;
  }
});

test("student account creation stops after the final duplicate studentId retry", async () => {
  const originalCreate = User.create;
  let attempts = 0;
  User.create = async () => {
    attempts += 1;
    const error = new Error("Duplicate studentId");
    error.code = 11000;
    error.keyPattern = { studentId: 1 };
    throw error;
  };

  try {
    await assert.rejects(
      User.createStudentAccount({ email: "student@example.com", role: "student" }),
      /Duplicate studentId/
    );
    assert.equal(attempts, 5);
  } finally {
    User.create = originalCreate;
  }
});

test("saving a legacy student assigns an ID and retries only duplicate studentId errors", async () => {
  const originalFindOneAndUpdate = User.findOneAndUpdate;
  let attempts = 0;
  const account = {
    _id: "507f1f77bcf86cd7994390ab",
    role: "student",
    async save() {
      return this;
    },
  };
  User.findOneAndUpdate = async (_filter, update) => {
    attempts += 1;
    if (attempts === 1) {
      const error = new Error("Duplicate studentId");
      error.code = 11000;
      error.keyPattern = { studentId: 1 };
      throw error;
    }
    account.studentId = update.$set.studentId;
    return account;
  };

  try {
    const savedAccount = await User.saveStudentAccount(account);

    assert.equal(attempts, 2);
    assert.equal(savedAccount, account);
    assert.match(account.studentId, /^HS[A-F0-9]{6}$/);
  } finally {
    User.findOneAndUpdate = originalFindOneAndUpdate;
  }
});

test("saving a legacy student stops after the final duplicate studentId retry", async () => {
  const originalFindOneAndUpdate = User.findOneAndUpdate;
  let attempts = 0;
  const account = {
    _id: "507f1f77bcf86cd7994390ab",
    role: "candidate",
    async save() {
      return this;
    },
  };
  User.findOneAndUpdate = async () => {
    attempts += 1;
    const error = new Error("Duplicate studentId");
    error.code = 11000;
    error.keyPattern = { studentId: 1 };
    throw error;
  };

  try {
    await assert.rejects(User.saveStudentAccount(account), /Duplicate studentId/);
    assert.equal(attempts, 5);
  } finally {
    User.findOneAndUpdate = originalFindOneAndUpdate;
  }
});

test("saving a legacy student does not retry unrelated duplicate keys", async () => {
  const originalFindOneAndUpdate = User.findOneAndUpdate;
  let attempts = 0;
  const account = {
    _id: "507f1f77bcf86cd7994390ab",
    role: "student",
    async save() {
      return this;
    },
  };
  User.findOneAndUpdate = async () => {
    attempts += 1;
    const error = new Error("Duplicate email");
    error.code = 11000;
    error.keyPattern = { email: 1 };
    throw error;
  };

  try {
    await assert.rejects(User.saveStudentAccount(account), /Duplicate email/);
    assert.equal(attempts, 1);
  } finally {
    User.findOneAndUpdate = originalFindOneAndUpdate;
  }
});

test("saving a non-student or an identified student does not generate a replacement ID", async () => {
  let saves = 0;
  const recruiter = {
    role: "recruiter",
    async save() {
      saves += 1;
      return this;
    },
  };
  const identifiedStudent = {
    role: "student",
    studentId: "HS000001",
    async save() {
      saves += 1;
      return this;
    },
  };

  await User.saveStudentAccount(recruiter);
  await User.saveStudentAccount(identifiedStudent);

  assert.equal(saves, 2);
  assert.equal(identifiedStudent.studentId, "HS000001");
});

test("studentId has a unique sparse index", () => {
  const studentIdIndex = User.schema
    .indexes()
    .find(([fields]) => fields.studentId === 1);

  assert.deepEqual(studentIdIndex, [
    { studentId: 1 },
    { unique: true, sparse: true },
  ]);
});

test("duplicate detection is limited to duplicate studentId keys", () => {
  assert.equal(
    isStudentIdDuplicateError({ code: 11000, keyValue: { studentId: "HS000001" } }),
    true
  );
  assert.equal(
    isStudentIdDuplicateError({ code: 11000, keyPattern: { email: 1 } }),
    false
  );
  assert.equal(isStudentIdDuplicateError({ code: 11001, keyPattern: { studentId: 1 } }), false);
});
