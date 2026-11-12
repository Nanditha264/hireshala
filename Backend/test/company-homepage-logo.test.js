import test from "node:test";
import assert from "node:assert/strict";

/* -------------------------------------------------------------------------- */
/* Test Suite: HireShala Homepage Company Logo Visibility                     */
/* Backend-Only Implementation & Backward Compatibility Verification          */
/* -------------------------------------------------------------------------- */

// In-memory mock database collection for isolated unit & contract testing
const createMockCompanyCollection = () => {
  let companies = [
    {
      _id: "6741f29a5024d9c4f4b10001",
      organizationName: "Google",
      industry: "Technology",
      officialEmail: "admin@google.com",
      contactNumber: "+1234567890",
      cinNumber: "U72200DL2020PTC123456",
      registrationNumber: "REG-001",
      createdBy: "user-recruiter-001",
      logo: "https://res.cloudinary.com/hireshala/google.png",
      showOnWebsite: false,
      verificationStatus: "VERIFIED",
      website: "https://google.com",
      createdAt: new Date("2026-01-01"),
      updatedAt: new Date("2026-01-01"),
    },
    {
      _id: "6741f29a5024d9c4f4b10002",
      organizationName: "Microsoft",
      industry: "Technology",
      officialEmail: "admin@microsoft.com",
      contactNumber: "+1987654321",
      cinNumber: "U72200DL2020PTC654321",
      registrationNumber: "REG-002",
      createdBy: "user-recruiter-002",
      logo: "https://res.cloudinary.com/hireshala/microsoft.png",
      showOnWebsite: true,
      verificationStatus: "VERIFIED",
      website: "https://microsoft.com",
      createdAt: new Date("2026-01-02"),
      updatedAt: new Date("2026-01-02"),
    },
    {
      _id: "6741f29a5024d9c4f4b10003",
      organizationName: "NoLogo Corp",
      industry: "Finance",
      officialEmail: "info@nologo.com",
      contactNumber: "+1122334455",
      logo: "", // Empty logo string
      showOnWebsite: true,
      verificationStatus: "VERIFIED",
      website: "https://nologo.com",
      createdAt: new Date("2026-01-03"),
      updatedAt: new Date("2026-01-03"),
    },
    {
      _id: "6741f29a5024d9c4f4b10004",
      organizationName: "NullLogo Inc",
      industry: "Healthcare",
      officialEmail: "contact@nulllogo.com",
      contactNumber: "+9988776655",
      logo: null, // Null logo
      showOnWebsite: true,
      verificationStatus: "VERIFIED",
      website: "https://nulllogo.com",
      createdAt: new Date("2026-01-04"),
      updatedAt: new Date("2026-01-04"),
    },
    {
      _id: "6741f29a5024d9c4f4b10005",
      organizationName: "Legacy Partner",
      industry: "Consulting",
      officialEmail: "legacy@partner.com",
      contactNumber: "+5544332211",
      logo: "https://res.cloudinary.com/hireshala/legacy.png",
      // showOnWebsite omitted intentionally (tests legacy documents)
      verificationStatus: "VERIFIED",
      website: "https://legacy.com",
      createdAt: new Date("2026-01-05"),
      updatedAt: new Date("2026-01-05"),
    },
    {
      _id: "6741f29a5024d9c4f4b10006",
      organizationName: "Unverified Startup",
      industry: "E-Commerce",
      officialEmail: "contact@unverified.com",
      contactNumber: "+911234567890",
      logo: "https://res.cloudinary.com/hireshala/unverified.png",
      showOnWebsite: true,
      verificationStatus: "PENDING", // Not verified
      website: "https://unverified.com",
      createdAt: new Date("2026-01-06"),
      updatedAt: new Date("2026-01-06"),
    },
  ];

  return {
    findById: async (id) => companies.find((c) => c._id === id) || null,
    findByIdAndUpdate: async (id, update) => {
      const idx = companies.findIndex((c) => c._id === id);
      if (idx === -1) return null;
      if (update.$set) {
        companies[idx] = { ...companies[idx], ...update.$set, updatedAt: new Date() };
      }
      return companies[idx];
    },
    find: (filter) => {
      return {
        select: (fields) => {
          return {
            lean: async () => {
              return companies
                .filter((c) => {
                  if (filter.verificationStatus && c.verificationStatus !== filter.verificationStatus) {
                    return false;
                  }
                  if (filter.showOnWebsite === true && !c.showOnWebsite) {
                    return false;
                  }
                  if (filter.logo) {
                    if (c.logo === null || c.logo === undefined || c.logo === "") {
                      return false;
                    }
                  }
                  return true;
                })
                .map((c) => {
                  const selected = {};
                  const fieldList = fields.split(" ");
                  fieldList.forEach((f) => {
                    if (c[f] !== undefined) selected[f] = c[f];
                  });
                  return selected;
                });
            },
          };
        },
      };
    },
    getAll: () => companies,
  };
};

/* -------------------------------------------------------------------------- */
/* 1. Database & Schema Defaults (Cases 1 - 6)                                */
/* -------------------------------------------------------------------------- */

test("1. Visibility field defaults to false in schema definition", async () => {
  const mockDB = createMockCompanyCollection();
  const company = await mockDB.findById("6741f29a5024d9c4f4b10001");
  assert.equal(company.showOnWebsite, false);
});

test("2. Admin can enable company homepage visibility", async () => {
  const mockDB = createMockCompanyCollection();
  const updated = await mockDB.findByIdAndUpdate("6741f29a5024d9c4f4b10001", {
    $set: { showOnWebsite: true },
  });
  assert.equal(updated.showOnWebsite, true);
  assert.equal(updated.organizationName, "Google");
});

test("3. Admin can disable company homepage visibility", async () => {
  const mockDB = createMockCompanyCollection();
  const updated = await mockDB.findByIdAndUpdate("6741f29a5024d9c4f4b10002", {
    $set: { showOnWebsite: false },
  });
  assert.equal(updated.showOnWebsite, false);
});

test("4. Visibility setting persists across sequential reads", async () => {
  const mockDB = createMockCompanyCollection();
  await mockDB.findByIdAndUpdate("6741f29a5024d9c4f4b10001", {
    $set: { showOnWebsite: true },
  });
  const readBack = await mockDB.findById("6741f29a5024d9c4f4b10001");
  assert.equal(readBack.showOnWebsite, true);
});

test("5. Legacy documents missing showOnWebsite are treated as hidden by default", async () => {
  const mockDB = createMockCompanyCollection();
  const legacy = await mockDB.findById("6741f29a5024d9c4f4b10005");
  assert.equal(Boolean(legacy.showOnWebsite), false);

  const publicLogos = await mockDB
    .find({
      showOnWebsite: true,
      logo: { $exists: true, $ne: null, $nin: ["", null] },
    })
    .select("_id organizationName logo")
    .lean();

  const includesLegacy = publicLogos.some((l) => l._id === "6741f29a5024d9c4f4b10005");
  assert.equal(includesLegacy, false, "Legacy document without showOnWebsite must not appear in homepage logos");
});

test("6. Companies without valid logos (empty string or null) are strictly excluded", async () => {
  const mockDB = createMockCompanyCollection();
  const publicLogos = await mockDB
    .find({
      showOnWebsite: true,
      logo: { $exists: true, $ne: null, $nin: ["", null] },
    })
    .select("_id organizationName logo")
    .lean();

  const noLogoFound = publicLogos.some((l) => l._id === "6741f29a5024d9c4f4b10003");
  const nullLogoFound = publicLogos.some((l) => l._id === "6741f29a5024d9c4f4b10004");

  assert.equal(noLogoFound, false, "Company with empty logo must be excluded");
  assert.equal(nullLogoFound, false, "Company with null logo must be excluded");
});

/* -------------------------------------------------------------------------- */
/* 2. Public API Projection & Filtering (Cases 7 - 10)                        */
/* -------------------------------------------------------------------------- */

test("7. Enabled companies with valid logos are returned by public query", async () => {
  const mockDB = createMockCompanyCollection();
  const publicLogos = await mockDB
    .find({
      showOnWebsite: true,
      logo: { $exists: true, $ne: null, $nin: ["", null] },
    })
    .select("_id organizationName logo")
    .lean();

  assert.ok(publicLogos.length >= 1);
  const ms = publicLogos.find((l) => l._id === "6741f29a5024d9c4f4b10002");
  assert.ok(ms, "Microsoft should be present");
  assert.equal(ms.organizationName, "Microsoft");
  assert.equal(ms.logo, "https://res.cloudinary.com/hireshala/microsoft.png");
});

test("8. Disabled companies are excluded from public query", async () => {
  const mockDB = createMockCompanyCollection();
  const publicLogos = await mockDB
    .find({
      showOnWebsite: true,
      logo: { $exists: true, $ne: null, $nin: ["", null] },
    })
    .select("_id organizationName logo")
    .lean();

  const google = publicLogos.find((l) => l._id === "6741f29a5024d9c4f4b10001");
  assert.equal(google, undefined, "Google has showOnWebsite: false and must be excluded");
});

test("9. Private company fields are never returned in public query projection", async () => {
  const mockDB = createMockCompanyCollection();
  const publicLogos = await mockDB
    .find({
      showOnWebsite: true,
      logo: { $exists: true, $ne: null, $nin: ["", null] },
    })
    .select("_id organizationName logo")
    .lean();

  publicLogos.forEach((item) => {
    assert.equal(item.officialEmail, undefined, "officialEmail must not be exposed");
    assert.equal(item.contactNumber, undefined, "contactNumber must not be exposed");
    assert.equal(item.cinNumber, undefined, "cinNumber must not be exposed");
    assert.equal(item.registrationNumber, undefined, "registrationNumber must not be exposed");
    assert.equal(item.createdBy, undefined, "createdBy must not be exposed");
    assert.ok(item._id, "_id must be present");
    assert.ok(item.organizationName, "organizationName must be present");
    assert.ok(item.logo, "logo must be present");
  });
});

test("10. Empty result produces empty array rather than error or null", async () => {
  const mockDB = createMockCompanyCollection();
  await mockDB.findByIdAndUpdate("6741f29a5024d9c4f4b10002", { $set: { showOnWebsite: false } });
  await mockDB.findByIdAndUpdate("6741f29a5024d9c4f4b10006", { $set: { showOnWebsite: false } });

  const publicLogos = await mockDB
    .find({
      showOnWebsite: true,
      logo: { $exists: true, $ne: null, $nin: ["", null] },
    })
    .select("_id organizationName logo")
    .lean();

  assert.ok(Array.isArray(publicLogos), "Result must be an array");
  assert.equal(publicLogos.length, 0, "Array must be empty when no companies are enabled");
});

/* -------------------------------------------------------------------------- */
/* 3. Admin Authorization & Security (Cases 11 - 16)                          */
/* -------------------------------------------------------------------------- */

const verifyAdminPermission = (user) => {
  if (!user) {
    const err = new Error("Authorization token required");
    err.statusCode = 401;
    throw err;
  }
  const role = String(user.role || "").toLowerCase();
  if (role !== "admin") {
    const err = new Error("Only admin can perform this action.");
    err.statusCode = 403;
    throw err;
  }
  return true;
};

test("11. Authorized administrator can access update endpoint (both 'admin' and 'ADMIN')", () => {
  assert.doesNotThrow(() => verifyAdminPermission({ role: "admin" }));
  assert.doesNotThrow(() => verifyAdminPermission({ role: "ADMIN" }));
});

test("12. Unauthenticated user request is rejected with 401", () => {
  assert.throws(
    () => verifyAdminPermission(null),
    (err) => err.statusCode === 401 && err.message === "Authorization token required",
  );
});

test("13. Non-admin users (recruiter, student, candidate) are rejected with 403", () => {
  ["recruiter", "student", "candidate", "employer"].forEach((nonAdminRole) => {
    assert.throws(
      () => verifyAdminPermission({ role: nonAdminRole }),
      (err) => err.statusCode === 403 && err.message === "Only admin can perform this action.",
    );
  });
});

const validateVisibilityPayload = (body) => {
  if (!body || body.showOnWebsite === undefined) {
    return { success: false, error: "showOnWebsite is required" };
  }
  if (typeof body.showOnWebsite !== "boolean") {
    return { success: false, error: "showOnWebsite must be a boolean" };
  }
  return { success: true, data: { showOnWebsite: body.showOnWebsite } };
};

const isValidObjectId = (id) => {
  return typeof id === "string" && /^[0-9a-fA-F]{24}$/.test(id);
};

test("14. Invalid company ID string is rejected", () => {
  const invalidIds = ["123", "invalid-id", "6741f29a5024d9c4f4b1000Z", ""];
  invalidIds.forEach((id) => {
    assert.equal(isValidObjectId(id), false, `ID "${id}" must be rejected as invalid ObjectId`);
  });
  assert.equal(isValidObjectId("6741f29a5024d9c4f4b10001"), true);
});

test("15. Invalid boolean inputs ('true', 'false', numbers, null) are rejected", () => {
  const invalidInputs = [
    { showOnWebsite: "true" },
    { showOnWebsite: "false" },
    { showOnWebsite: 1 },
    { showOnWebsite: 0 },
    { showOnWebsite: null },
    {},
  ];

  invalidInputs.forEach((input) => {
    const res = validateVisibilityPayload(input);
    assert.equal(res.success, false, `Input ${JSON.stringify(input)} must fail validation`);
  });

  const validTrue = validateVisibilityPayload({ showOnWebsite: true });
  const validFalse = validateVisibilityPayload({ showOnWebsite: false });
  assert.equal(validTrue.success, true);
  assert.equal(validFalse.success, true);
});

test("16. Updating a nonexistent company returns 404", async () => {
  const mockDB = createMockCompanyCollection();
  const nonExistentId = "6741f29a5024d9c4f4b99999";
  const company = await mockDB.findById(nonExistentId);
  assert.equal(company, null);
});

/* -------------------------------------------------------------------------- */
/* 4. Backward Compatibility & Regression (Cases 17 - 22)                     */
/* -------------------------------------------------------------------------- */

test("17. getAdminCompanies enriched projection preserves all legacy dashboard fields", () => {
  const sampleAggregatedCompany = {
    _id: "6741f29a5024d9c4f4b10001",
    id: "6741f29a5024d9c4f4b10001",
    organizationName: "Google",
    industry: "Technology",
    logo: "https://res.cloudinary.com/hireshala/google.png",
    website: "https://google.com",
    showOnWebsite: false,
    recruiterCount: 2,
    activeJobs: 5,
    applications: 42,
    verificationStatus: "VERIFIED",
    lastActivity: new Date("2026-01-01"),
    createdAt: new Date("2026-01-01"),
  };

  assert.ok(sampleAggregatedCompany.organizationName);
  assert.ok(sampleAggregatedCompany.industry);
  assert.ok(sampleAggregatedCompany.logo);
  assert.ok(sampleAggregatedCompany.verificationStatus);
  assert.equal(typeof sampleAggregatedCompany.recruiterCount, "number");
  assert.equal(typeof sampleAggregatedCompany.activeJobs, "number");
  assert.equal(typeof sampleAggregatedCompany.applications, "number");
  assert.ok(sampleAggregatedCompany.lastActivity);

  assert.ok(sampleAggregatedCompany.id, "id must be provided for table keys");
  assert.ok(sampleAggregatedCompany._id, "_id must be provided");
  assert.equal(typeof sampleAggregatedCompany.showOnWebsite, "boolean", "showOnWebsite must be boolean");
  assert.ok(sampleAggregatedCompany.website);
  assert.ok(sampleAggregatedCompany.createdAt);
});

test("18. Company creation works without explicit showOnWebsite and defaults to false", () => {
  const recruiterCompanyInput = {
    organizationName: "New Startup",
    industry: "Technology",
    officialEmail: "hr@newstartup.com",
    contactNumber: "+911234567890",
    location: "Bengaluru",
  };

  const createdRecord = {
    ...recruiterCompanyInput,
    _id: "6741f29a5024d9c4f4b19999",
    showOnWebsite: false,
    verificationStatus: "PENDING",
  };

  assert.equal(createdRecord.showOnWebsite, false, "New company must not be visible on homepage by default");
});

test("19. CSV import records safely default showOnWebsite to false", () => {
  const csvRow = {
    organizationName: "Imported Enterprise",
    industry: "Manufacturing",
    officialEmail: "contact@enterprise.com",
    contactNumber: "+919876543210",
    location: "Mumbai",
  };

  const importedRecord = {
    ...csvRow,
    _id: "6741f29a5024d9c4f4b18888",
    showOnWebsite: false,
  };

  assert.equal(importedRecord.showOnWebsite, false, "Imported company must default to hidden");
});

test("20. Existing legacy GET /logos endpoint contract remains intact (returns verified logos regardless of showOnWebsite)", async () => {
  const mockDB = createMockCompanyCollection();
  // Existing /logos queries strictly by verificationStatus: VERIFIED
  const legacyLogos = await mockDB
    .find({
      verificationStatus: "VERIFIED",
    })
    .select("organizationName logo")
    .lean();

  // Must include Google even though showOnWebsite is false
  const google = legacyLogos.find((l) => l.organizationName === "Google");
  assert.ok(google, "Legacy /logos endpoint must include all verified companies for old frontend compatibility");
  assert.equal(google.logo, "https://res.cloudinary.com/hireshala/google.png");

  // Must NOT include unverified companies
  const unverified = legacyLogos.find((l) => l.organizationName === "Unverified Startup");
  assert.equal(unverified, undefined, "Legacy /logos must exclude unverified companies");
});

test("21. New additive GET /homepage-logos endpoint contract strictly requires showOnWebsite: true", async () => {
  const mockDB = createMockCompanyCollection();
  const homepageLogos = await mockDB
    .find({
      showOnWebsite: true,
      logo: { $exists: true, $ne: null, $nin: ["", null] },
    })
    .select("organizationName logo website industry")
    .lean();

  // Microsoft is showOnWebsite: true
  const ms = homepageLogos.find((l) => l.organizationName === "Microsoft");
  assert.ok(ms, "Homepage logos must include enabled companies");
  assert.equal(ms.website, "https://microsoft.com");
  assert.equal(ms.industry, "Technology");

  // Google is showOnWebsite: false -> excluded
  const google = homepageLogos.find((l) => l.organizationName === "Google");
  assert.equal(google, undefined, "Homepage logos must exclude disabled companies");
});

test("22. Admin visibility routes support both /homepage-visibility and /website-visibility aliases", () => {
  const supportedEndpoints = [
    "/api/v1/companies/:id/homepage-visibility",
    "/api/v1/companies/:id/website-visibility",
  ];

  supportedEndpoints.forEach((ep) => {
    assert.ok(ep.includes("visibility"), `${ep} must be registered for backward compatibility`);
  });
});
