import assert from "node:assert/strict";
import test from "node:test";

const { backfillRecruiterIds } = await import(
  "../scripts/backfillRecruiterIds.mjs"
);

const state = {
  recruiters: [{ _id: "507f1f77bcf86cd7994390ab" }],
  updates: [],
  indexes: 0,
  connects: 0,
  closes: 0,
  updateError: null,
  updateResult: { matchedCount: 1 },
};

const resetState = () => {
  state.recruiters = [{ _id: "507f1f77bcf86cd7994390ab" }];
  state.updates = [];
  state.indexes = 0;
  state.connects = 0;
  state.closes = 0;
  state.updateError = null;
  state.updateResult = { matchedCount: 1 };
};

const RecruiterModel = {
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
            for (const recruiter of state.recruiters) yield recruiter;
          },
        };
      },
    };
    return query;
  },
  async updateOne(filter, update) {
    state.updates.push({ filter, update });
    if (state.updateError) throw state.updateError;
    return state.updateResult;
  },
};

const connectDB = async () => {
  state.connects += 1;
};

const closeDB = async () => {
  state.closes += 1;
};

test("backfill defaults to a read-only dry run", async () => {
  resetState();
  const messages = [];
  await backfillRecruiterIds({
    connect: connectDB,
    RecruiterModel,
    close: closeDB,
    log: (message) => messages.push(message),
  });

  assert.equal(state.connects, 1);
  assert.equal(state.indexes, 0);
  assert.equal(state.updates.length, 0);
  assert.equal(state.closes, 1);
  assert.match(messages[0], /Dry run: 1 recruiter IDs would be backfilled/);
  assert.deepEqual(state.filter.$or[0], {
    recruiterUniqueId: { $exists: false },
  });
});

test("apply mode creates the index and stores deterministic recruiter IDs", async () => {
  resetState();
  const messages = [];

  const count = await backfillRecruiterIds({
    dryRun: false,
    connect: connectDB,
    RecruiterModel,
    close: closeDB,
    log: (message) => messages.push(message),
  });

  assert.equal(count, 1);
  assert.equal(state.indexes, 1);
  assert.equal(state.updates[0].update.$set.recruiterUniqueId, "HSR4390AB");
  assert.equal(state.closes, 1);
  assert.deepEqual(messages, ["Backfilled 1 recruiter IDs."]);
});

test("backfill retries only duplicate recruiterUniqueId conflicts", async () => {
  resetState();
  const ids = [];
  const model = {
    ...RecruiterModel,
    async updateOne(_filter, update) {
      ids.push(update.$set.recruiterUniqueId);
      if (ids.length === 1) {
        const error = new Error("duplicate recruiterUniqueId");
        error.code = 11000;
        error.keyPattern = { recruiterUniqueId: 1 };
        throw error;
      }
      return { matchedCount: 1 };
    },
  };

  await backfillRecruiterIds({
    dryRun: false,
    connect: async () => {},
    RecruiterModel: model,
    close: async () => {},
    log: () => {},
  });

  assert.equal(ids.length, 2);
  assert.equal(ids[0], "HSR4390AB");
  assert.match(ids[1], /^HSR[A-F0-9]{6}$/);
});

test("backfill stops after exhausting duplicate recruiterUniqueId retries", async () => {
  resetState();
  let attempts = 0;
  const model = {
    ...RecruiterModel,
    async updateOne() {
      attempts += 1;
      const error = new Error("duplicate recruiterUniqueId");
      error.code = 11000;
      error.keyPattern = { recruiterUniqueId: 1 };
      throw error;
    },
  };

  await assert.rejects(
    backfillRecruiterIds({
      dryRun: false,
      connect: async () => {},
      RecruiterModel: model,
      close: async () => {},
      log: () => {},
    }),
    /duplicate recruiterUniqueId/
  );
  assert.equal(attempts, 5);
});

test("backfill propagates other errors and skips concurrently updated profiles", async () => {
  resetState();
  state.updateError = Object.assign(new Error("duplicate userId"), {
    code: 11000,
    keyPattern: { userId: 1 },
  });
  await assert.rejects(
    backfillRecruiterIds({
      dryRun: false,
      connect: connectDB,
      RecruiterModel,
      close: closeDB,
      log: () => {},
    }),
    /duplicate userId/
  );
  assert.equal(state.updates.length, 1);
  assert.equal(state.closes, 1);

  resetState();
  state.updateResult = { matchedCount: 0 };
  const count = await backfillRecruiterIds({
    dryRun: false,
    connect: connectDB,
    RecruiterModel,
    close: closeDB,
    log: () => {},
  });
  assert.equal(count, 0);
});

test("dry run with no recruiters reports zero without creating the index", async () => {
  resetState();
  state.recruiters = [];
  const messages = [];

  const count = await backfillRecruiterIds({
    dryRun: true,
    connect: connectDB,
    RecruiterModel,
    close: closeDB,
    log: (message) => messages.push(message),
  });

  assert.equal(count, 0);
  assert.equal(state.indexes, 0);
  assert.equal(state.updates.length, 0);
  assert.match(messages[0], /Dry run: 0 recruiter IDs/);
});
