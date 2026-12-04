import { describe, it } from "node:test";
import assert from "node:assert/strict";
import candidateManagementRepo from "../src/modules/admin/candidate-management/repositories/candidate-management.repository.js";

const { escapeSearchTerm, buildSearchConditions } = candidateManagementRepo;

describe("Candidate Management Email & Keyword Search", () => {
  it("escapes regex special characters like dots in email addresses properly", () => {
    const escaped = escapeSearchTerm("student.name+1@gmail.com");
    assert.equal(escaped, String.raw`student\.name\+1@gmail\.com`);
    const regex = new RegExp(escaped, "i");
    assert.equal(regex.test("student.name+1@gmail.com"), true);
    assert.equal(regex.test("studentXname+1@gmailXcom"), false);
  });

  it("returns empty array when search term is empty or whitespace", () => {
    assert.deepEqual(buildSearchConditions(""), []);
    assert.deepEqual(buildSearchConditions("   "), []);
    assert.deepEqual(buildSearchConditions(null), []);
  });

  it("builds email and userEmail regex conditions for single-word email searches", () => {
    const conditions = buildSearchConditions("rithika@example.com");
    assert.equal(conditions.length, 1);
    const orList = conditions[0].$or;
    assert.ok(orList.some((c) => c.email?.$regex === String.raw`rithika@example\.com`));
    assert.ok(orList.some((c) => c["personal.email"]?.$regex === String.raw`rithika@example\.com`));
    assert.ok(orList.some((c) => c.userEmail?.$regex === String.raw`rithika@example\.com`));
    assert.ok(orList.some((c) => c["user.email"]?.$regex === String.raw`rithika@example\.com`));
  });

  it("builds both full-phrase and per-word conditions for multi-word searches", () => {
    const conditions = buildSearchConditions("Rithika Verma");
    assert.equal(conditions.length, 1);
    assert.ok(Array.isArray(conditions[0].$or));
    const andClause = conditions[0].$or.find((item) => item.$and);
    assert.equal(andClause.$and.length, 2);
  });
});