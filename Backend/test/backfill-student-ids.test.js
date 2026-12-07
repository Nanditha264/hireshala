import assert from "node:assert/strict";
import test, { mock } from "node:test";
import mongoose from "mongoose";

const state = {
  users: [{ _id: "507f1f77bcf86cd7994390ab" }],
  updates: [],
  indexes: 0,
  connects: 0,
  closes: 0,
  failConnect: false,
  updateError: null,
};

const resetState = () => {
  state.users = [{ _id: "507f1f77bcf86cd7994390ab" }];
  state.updates = [];
  state.indexes = 0;
  state.connects = 0;
  state.closes = 0;
  state.failConnect = false;
  state.updateError = null;
};

const UserModel = {
  async createIndexes() {
    state.indexes += 1;
  },
  find(filter) {
    state.filter = filter;
    const query = {
      select() {
        return query;
      },
      lean() {
        return query;
      },
      cursor() {
        return {
          async *[Symbol.asyncIterator]() {
            for (const user of state.users) yield user;
          },
        };
      },
    };
    return query;
  },
  async updateOne(filter, update) {
    state.updates.push({ filter, update });
    if (state.updateError) throw state.updateError;
    return { matchedCount: 1 };
  },
};

const connectDB = async () => {
  state.connects += 1;
  if (state.failConnect) throw new Error("database unavailable");
};
const originalConnectionClose = mongoose.connection.close;
mongoose.connection.close = async () => {
  state.closes += 1;
};

mock.module(new URL("../src/config/db.config.js", import.meta.url).href, {
  defaultExport: connectDB,
});
mock.module(new URL("../src/modules/auth/models/user.model.js", import.meta.url).href, {
  defaultExport: UserModel,
});
const scriptUrl = new URL("../scripts/backfillStudentIds.mjs", import.meta.url).href;
const output = [];
const originalLog = console.log;
console.log = (...args) => output.push(args.join(" "));
let backfillStudentIds;
try {
  ({ backfillStudentIds } = await import(scriptUrl));
} finally {
  console.log = originalLog;
}

test.after(() => {
  mongoose.connection.close = originalConnectionClose;
});

test("script import defaults to a read-only dry run", () => {
  assert.equal(state.connects, 1);
  assert.equal(state.indexes, 0);
  assert.equal(state.updates.length, 0);
  assert.equal(state.closes, 1);
  assert.match(output[0], /Dry run: 1 student IDs would be backfilled/);
  assert.deepEqual(state.filter.role.$in, ["student", "candidate"]);
});

test("apply mode creates the index and updates each missing student ID", async () => {
  resetState();
  const messages = [];

  const count = await backfillStudentIds({
    dryRun: false,
    connect: connectDB,
    UserModel,
    close: mongoose.connection.close,
    log: (message) => messages.push(message),
  });

  assert.equal(count, 1);
  assert.equal(state.indexes, 1);
  assert.equal(state.updates.length, 1);
  assert.equal(state.updates[0].update.$set.studentId, "HS4390AB");
  assert.equal(state.closes, 1);
  assert.deepEqual(messages, ["Backfilled 1 student IDs."]);
});

test("apply mode retries only duplicate studentId conflicts", async () => {
  resetState();
  const updates = [];
  const model = {
    ...UserModel,
    async updateOne(filter, update) {
      updates.push(update.$set.studentId);
      if (updates.length === 1) {
        const error = new Error("duplicate studentId");
        error.code = 11000;
        error.keyPattern = { studentId: 1 };
        throw error;
      }
      return { matchedCount: 1 };
    },
  };

  await backfillStudentIds({
    dryRun: false,
    connect: async () => {},
    UserModel: model,
    close: async () => {},
    log: () => {},
  });

  assert.equal(updates.length, 2);
  assert.equal(updates[0], "HS4390AB");
  assert.match(updates[1], /^HS[A-F0-9]{6}$/);
});

test("backfill skips accounts concurrently filled before the update", async () => {
  resetState();
  const model = {
    ...UserModel,
    async updateOne() {
      return { matchedCount: 0 };
    },
  };

  const count = await backfillStudentIds({
    dryRun: false,
    connect: async () => {},
    UserModel: model,
    close: async () => {},
    log: () => {},
  });

  assert.equal(count, 0);
});

test("backfill stops after exhausting duplicate studentId retries", async () => {
  resetState();
  let attempts = 0;
  const model = {
    ...UserModel,
    async updateOne() {
      attempts += 1;
      const error = new Error("duplicate studentId");
      error.code = 11000;
      error.keyPattern = { studentId: 1 };
      throw error;
    },
  };

  await assert.rejects(
    backfillStudentIds({
      dryRun: false,
      connect: async () => {},
      UserModel: model,
      close: async () => {},
      log: () => {},
    }),
    /duplicate studentId/
  );
  assert.equal(attempts, 5);
});

test("dry run with no missing accounts reports zero without creating indexes", async () => {
  resetState();
  state.users = [];
  const messages = [];

  const count = await backfillStudentIds({
    dryRun: true,
    connect: connectDB,
    UserModel,
    close: mongoose.connection.close,
    log: (message) => messages.push(message),
  });

  assert.equal(count, 0);
  assert.equal(state.indexes, 0);
  assert.equal(state.updates.length, 0);
  assert.match(messages[0], /Dry run: 0 student IDs/);
});

test("database errors propagate and the connection closes after apply failures", async () => {
  resetState();
  state.updateError = Object.assign(new Error("duplicate email"), {
    code: 11000,
    keyPattern: { email: 1 },
  });

  await assert.rejects(
    backfillStudentIds({
      dryRun: false,
      connect: connectDB,
      UserModel,
      close: mongoose.connection.close,
      log: () => {},
    }),
    /duplicate email/
  );
  assert.equal(state.updates.length, 1);
  assert.equal(state.closes, 1);
});

test("top-level execution records a connection failure without hiding it", async () => {
  const originalExitCode = process.exitCode;
  const originalError = console.error;
  const errors = [];
  resetState();
  state.failConnect = true;
  console.error = (...args) => errors.push(args);

  try {
    await import(`${scriptUrl}?connect-failure`);
    assert.equal(process.exitCode, 1);
    assert.equal(errors[0][0], "Student ID backfill failed:");
    assert.match(errors[0][1].message, /database unavailable/);
  } finally {
    process.exitCode = originalExitCode;
    console.error = originalError;
  }
});
