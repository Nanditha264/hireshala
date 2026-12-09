import assert from "node:assert/strict";
import test, { mock } from "node:test";

// These tests pin the Mongo query that backs the sub-admin status filter. The
// backend must treat an account as Active only while it is enabled AND not
// past its expiryDate, otherwise expired accounts leak into the Active list.

const state = {
  findQuery: undefined,
  countQuery: undefined,
  skip: undefined,
  limit: undefined,
  profileCounts: [],
  aggregateResult: [{ total: 0 }],
};

const profileChain = {
  populate: () => profileChain,
  sort: () => profileChain,
  skip: (value) => {
    state.skip = value;
    return profileChain;
  },
  limit: (value) => {
    state.limit = value;
    return profileChain;
  },
  lean: async () => [],
};

const selectionChain = () => ({
  select: () => ({
    lean: async () => [],
  }),
  lean: async () => [],
});

await mock.module(
  new URL(
    "../src/modules/admin/access-management/models/adminProfile.model.js",
    import.meta.url
  ).href,
  {
    defaultExport: {
      find: (query) => {
        state.findQuery = query;
        return profileChain;
      },
      countDocuments: async (query) => {
        state.countQuery = query;
        state.profileCounts.push(query);
        return 0;
      },
      aggregate: async () => state.aggregateResult,
    },
  }
);

await mock.module(
  new URL(
    "../src/modules/admin/access-management/models/role.model.js",
    import.meta.url
  ).href,
  {
    defaultExport: {
      find: () => selectionChain(),
      countDocuments: async () => 0,
    },
  }
);

await mock.module(
  new URL("../src/modules/auth/models/user.model.js", import.meta.url).href,
  {
    defaultExport: {
      find: () => selectionChain(),
    },
  }
);

const { findProfiles, getAccessStats } = await import(
  "../src/modules/admin/access-management/repositories/access-management.repository.js"
);

const resetState = () => {
  state.findQuery = undefined;
  state.countQuery = undefined;
  state.skip = undefined;
  state.limit = undefined;
  state.profileCounts = [];
  state.aggregateResult = [{ total: 0 }];
};

test.beforeEach(resetState);

const expiryClauseWithComparator = (clauses, comparator) =>
  clauses.find(
    (clause) =>
      clause.expiryDate &&
      typeof clause.expiryDate === "object" &&
      clause.expiryDate[comparator] instanceof Date
  );

test("findProfiles Active filter excludes expired accounts", async () => {
  await findProfiles({ status: true, page: 1, limit: 10 });

  assert.ok(state.findQuery && Array.isArray(state.findQuery.$and));
  assert.equal(state.findQuery.$and.length, 1);
  const filter = state.findQuery.$and[0];

  assert.equal(filter.isActive, true);
  assert.ok(
    filter.$or.some((clause) => clause.expiryDate === null),
    "active accounts with no expiry must be included"
  );
  assert.ok(
    expiryClauseWithComparator(filter.$or, "$gt"),
    "active filter must require expiryDate in the future"
  );

  // Pagination counts must use the exact same filter as the list query.
  assert.equal(state.countQuery, state.findQuery);
  assert.equal(state.skip, 0);
  assert.equal(state.limit, 10);
});

test("findProfiles Inactive filter includes disabled or expired accounts", async () => {
  await findProfiles({ status: false, page: 1, limit: 10 });

  assert.ok(state.findQuery && Array.isArray(state.findQuery.$and));
  const filter = state.findQuery.$and[0];

  assert.equal(filter.isActive, undefined);
  assert.deepEqual(
    filter.$or.find((clause) => "isActive" in clause),
    { isActive: false }
  );
  const expiredClause = expiryClauseWithComparator(filter.$or, "$lte");
  assert.ok(expiredClause, "inactive filter must include past expiry dates");
  assert.equal(expiredClause.expiryDate.$ne, null);

  assert.equal(state.countQuery, state.findQuery);
});

test("findProfiles without a status filter does not constrain status", async () => {
  await findProfiles({ page: 2, limit: 25 });

  assert.deepEqual(state.findQuery, {});
  assert.equal(state.countQuery, state.findQuery);
  assert.equal(state.skip, 25);
  assert.equal(state.limit, 25);
});

test("findProfiles combines status and search as independent filters", async () => {
  await findProfiles({ status: true, search: "a.b", page: 1, limit: 10 });

  assert.equal(state.findQuery.$and.length, 2);
  const [statusFilter, searchFilter] = state.findQuery.$and;

  assert.equal(statusFilter.isActive, true);
  assert.ok(expiryClauseWithComparator(statusFilter.$or, "$gt"));

  const nameClause = searchFilter.$or.find(
    (clause) => clause.fullName instanceof RegExp
  );
  assert.ok(nameClause, "search filter must match fullName");
  assert.equal(nameClause.fullName.test("a.b"), true);
  assert.equal(
    nameClause.fullName.test("axb"),
    false,
    "search terms must be escaped before building the regex"
  );
});

test("getAccessStats counts only enabled, non-expired accounts as active", async () => {
  await getAccessStats();

  const activeCount = state.profileCounts.find(
    (query) => query && query.isActive === true
  );
  assert.ok(activeCount, "stats must constrain isActive");
  assert.ok(
    activeCount.$or.some((clause) => clause.expiryDate === null),
    "accounts without expiry must count as active"
  );
  assert.ok(
    expiryClauseWithComparator(activeCount.$or, "$gt"),
    "expired accounts must not count as active"
  );
});
