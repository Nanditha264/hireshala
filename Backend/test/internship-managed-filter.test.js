import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

import Internship, { INTERNSHIP_STATUS } from "../src/modules/internship/models/internship.model.js";
import Recruiter from "../src/modules/recruiter/models/recruiter.model.js";
import Company from "../src/modules/company/models/company.model.js";
import { publicInternshipQuerySchema } from "../src/modules/internship/validations/internship.validation.js";
import {
  getPublicInternships,
  updateInternshipService,
} from "../src/modules/internship/services/internship.service.js";

const oid = () => new mongoose.Types.ObjectId();

const chain = (result) => {
  const q = { calls: {} };
  for (const m of ["sort", "skip", "limit", "select", "populate"]) {
    q[m] = (...a) => ((q.calls[m] = a), q);
  }
  q.lean = async () => result;
  return q;
};

test("public internship query supports isManaged and postedByType without clobbering search", async () => {
  const parsed = publicInternshipQuerySchema.safeParse({
    isManaged: "true",
    postedByType: "managed_by_hireshala",
    search: "react",
  });
  assert.equal(parsed.success, true);
  assert.equal(parsed.data.isManaged, true);
  assert.equal(parsed.data.postedByType, "MANAGED_BY_HIRESHALA");

  const parsedFalse = publicInternshipQuerySchema.safeParse({
    isManaged: "false",
    postedByType: "all",
  });
  assert.equal(parsedFalse.success, true);
  assert.equal(parsedFalse.data.isManaged, false);
  assert.equal("postedByType" in parsedFalse.data, false);

  let capturedFilter;
  const o = [Internship.find, Internship.countDocuments, Company.find];
  Company.find = () => ({ select: () => ({ limit: () => ({ lean: async () => [] }) }) });
  Internship.find = (f) => ((capturedFilter = f), chain([]));
  Internship.countDocuments = async () => 0;
  try {
    await getPublicInternships({ page: 1, limit: 10, isManaged: true, search: "react" });
  } finally {
    [Internship.find, Internship.countDocuments, Company.find] = o;
  }

  assert.ok(Array.isArray(capturedFilter.$or));
  assert.ok(Array.isArray(capturedFilter.$and));
  assert.ok(
    capturedFilter.$and.some(
      (cond) => Array.isArray(cond.$or) && cond.$or.some((branch) => branch.isManaged === true),
    ),
  );
});

test("managed HR publishing a DRAFT internship sets isActive=true and publishedAt", async () => {
  const rid = oid();
  const doc = {
    _id: oid(),
    recruiterId: rid,
    status: INTERNSHIP_STATUS.DRAFT,
    isActive: false,
    publishedAt: null,
    set(fields) {
      Object.assign(this, fields);
    },
    async save() {
      return this;
    },
  };
  const o = [Recruiter.findOne, Internship.findById];
  Recruiter.findOne = () => ({ select: async () => ({ _id: rid, isManagedHiringHr: true }) });
  Internship.findById = async () => doc;
  try {
    const updated = await updateInternshipService(
      String(doc._id),
      { status: INTERNSHIP_STATUS.PUBLISHED },
      "managed-user",
    );
    assert.equal(updated.status, INTERNSHIP_STATUS.PUBLISHED);
    assert.equal(updated.isActive, true);
    assert.ok(updated.publishedAt instanceof Date);
    assert.equal(updated.isManaged, true);
    assert.equal(updated.postedByType, "MANAGED_BY_HIRESHALA");
  } finally {
    [Recruiter.findOne, Internship.findById] = o;
  }
});
