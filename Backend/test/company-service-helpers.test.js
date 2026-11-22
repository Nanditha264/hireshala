import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const {
  normalizeCompanyPayload,
  getVerifiedSelectedCompany,
  linkRecruiterToCompany,
  rollbackCompany,
  createAndLinkPendingCompany,
  resolveUnlistedCompany,
} = await import("../src/modules/company/services/company.service.js");
const { default: Company, COMPANY_VERIFICATION_STATUS: STATUS } = await import(
  "../src/modules/company/models/company.model.js"
);
const { default: Recruiter } = await import(
  "../src/modules/recruiter/models/recruiter.model.js"
);

const completePayload = {
  organizationName: "Acme Inc",
  officialEmail: "hr@acme.com",
  contactNumber: "9876543210",
  companySize: "51-200",
  headquartersLocation: "Bengaluru",
  fullAddress: "MG Road, Bengaluru",
};

const saveOriginals = () => ({
  findById: Company.findById,
  findOne: Company.findOne,
  create: Company.create,
  delete: Company.findByIdAndDelete,
  recruiterUpdate: Recruiter.findByIdAndUpdate,
  recruiterFindOne: Recruiter.findOne,
});
const restore = (o) => {
  Company.findById = o.findById;
  Company.findOne = o.findOne;
  Company.create = o.create;
  Company.findByIdAndDelete = o.delete;
  Recruiter.findByIdAndUpdate = o.recruiterUpdate;
  Recruiter.findOne = o.recruiterFindOne;
};

test("normalizeCompanyPayload maps alternate field names", () => {
  const result = normalizeCompanyPayload({
    companyName: "Acme Inc",
    companyWebsite: "https://acme.com",
    companyIcon: "logo.png",
    contactEmail: "hr@acme.com",
  });
  assert.equal(result.organizationName, "Acme Inc");
  assert.equal(result.website, "https://acme.com");
  assert.equal(result.logo, "logo.png");
  assert.equal(result.officialEmail, "hr@acme.com");
});

test("getVerifiedSelectedCompany validates the selected company", async () => {
  const originals = saveOriginals();
  try {
    assert.equal(await getVerifiedSelectedCompany({}), null);
    await assert.rejects(() => getVerifiedSelectedCompany({ companyId: "bad" }));
    Company.findById = async () => null;
    await assert.rejects(() => getVerifiedSelectedCompany({ companyId: "64b0000000000000000000a1" }));
    for (const status of [STATUS.PENDING, STATUS.REJECTED, "UNKNOWN"]) {
      Company.findById = async () => ({ _id: "c1", organizationName: "Acme Inc", verificationStatus: status });
      await assert.rejects(() => getVerifiedSelectedCompany({ companyId: "64b0000000000000000000a1" }));
    }
    Company.findById = async () => ({ _id: "c1", organizationName: "Acme Inc", verificationStatus: STATUS.VERIFIED });
    const company = await getVerifiedSelectedCompany({ companyId: "64b0000000000000000000a1" });
    assert.equal(company._id, "c1");
  } finally {
    restore(originals);
  }
});

test("linkRecruiterToCompany handles success and failure", async () => {
  const originals = saveOriginals();
  const RecruiterModel = { findByIdAndUpdate: async () => ({ _id: "r1" }) };
  try {
    const updated = await linkRecruiterToCompany(RecruiterModel, "r1", { _id: "c1", organizationName: "Acme" });
    assert.equal(updated._id, "r1");

    RecruiterModel.findByIdAndUpdate = async () => null;
    await assert.rejects(() => linkRecruiterToCompany(RecruiterModel, "r1", { _id: "c1" }));

    RecruiterModel.findByIdAndUpdate = async () => { throw new Error("db down"); };
    await assert.rejects(() => linkRecruiterToCompany(RecruiterModel, "r1", { _id: "c1" }));
  } finally {
    restore(originals);
  }
});

test("rollbackCompany reports cleanup failures", async () => {
  const originals = saveOriginals();
  try {
    Company.findByIdAndDelete = async () => ({});
    assert.equal(await rollbackCompany("c1", "cleanup failed"), null);
    Company.findByIdAndDelete = async () => { throw new Error("delete failed"); };
    assert.equal(await rollbackCompany("c1", "cleanup failed"), "delete failed");
  } finally {
    restore(originals);
  }
});

test("createAndLinkPendingCompany covers create, duplicate and rollback paths", async () => {
  const originals = saveOriginals();
  const RecruiterModel = { findByIdAndUpdate: async () => ({ _id: "r1" }) };
  try {
    Company.create = async (data) => ({ _id: "new-c", ...data });
    Company.findOne = async () => null;
    const created = await createAndLinkPendingCompany({
      Recruiter: RecruiterModel,
      recruiter: { _id: "r1" },
      payload: completePayload,
      nameRegex: /^Acme Inc$/i,
    });
    assert.equal(created._id, "new-c");

    Company.findOne = async () => ({ _id: "canonical-c", organizationName: "Acme Inc" });
    RecruiterModel.findByIdAndUpdate = async () => ({ _id: "r1" });
    const canonical = await createAndLinkPendingCompany({
      Recruiter: RecruiterModel,
      recruiter: { _id: "r1" },
      payload: completePayload,
      nameRegex: /^Acme Inc$/i,
    });
    assert.equal(canonical._id, "canonical-c");

    Company.findOne = async () => null;
    RecruiterModel.findByIdAndUpdate = async () => { throw new Error("link failed"); };
    await assert.rejects(() => createAndLinkPendingCompany({
      Recruiter: RecruiterModel,
      recruiter: { _id: "r1" },
      payload: completePayload,
      nameRegex: /^Acme Inc$/i,
    }));
  } finally {
    restore(originals);
  }
});

test("resolveUnlistedCompany links verified companies and updates pending ones", async () => {
  const originals = saveOriginals();
  const RecruiterModel = { findByIdAndUpdate: async () => ({ _id: "r1" }) };
  let call = 0;
  try {
    Company.findOne = async () => {
      call += 1;
      if (call === 1) return { _id: "verified-c", organizationName: "Acme Inc", verificationStatus: STATUS.VERIFIED };
      return null;
    };
    // The verified company has blank details, so the typed details fill them in.
    Company.findByIdAndUpdate = async (_id, update) => ({ _id, organizationName: "Acme Inc", ...update });
    const verified = await resolveUnlistedCompany({
      Recruiter: RecruiterModel,
      recruiter: { _id: "r1" },
      payload: completePayload,
      normalizedName: "Acme Inc",
    });
    assert.equal(verified._id, "verified-c");

    call = 0;
    Company.findOne = async () => {
      call += 1;
      if (call === 1) return null;
      return { _id: "pending-c", organizationName: "Acme Inc", verificationStatus: STATUS.PENDING };
    };
    Company.findByIdAndUpdate = async (_id, update) => ({ _id, ...update });
    const pending = await resolveUnlistedCompany({
      Recruiter: RecruiterModel,
      recruiter: { _id: "r1" },
      payload: completePayload,
      normalizedName: "Acme Inc",
    });
    assert.equal(pending._id, "pending-c");
    assert.equal(pending.fullAddress, "MG Road, Bengaluru");
  } finally {
    restore(originals);
  }
});
