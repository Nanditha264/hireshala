import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { default: internshipProgramPaymentService, cleanInternshipSelection } = await import(
  "../src/modules/premium/services/internshipProgramPayment.service.js"
);
const { default: paymentRepository } = await import(
  "../src/modules/payment/repositories/payment.repository.js"
);
const { default: paymentService } = await import(
  "../src/modules/payment/services/payment.service.js"
);
const { default: Payment } = await import("../src/modules/payment/models/payment.model.js");
const { default: Candidate } = await import("../src/modules/candidate/models/candidate.model.js");
const { default: PricingModel } = await import(
  "../src/modules/admin/content-management/models/pricing-model.model.js"
);
const { seedPricingModels, DEFAULT_INTERNSHIP_PROFILES, DEFAULT_LAUNCHPAD_PROFILES } = await import(
  "../src/modules/admin/content-management/helpers/seed-pricing.helper.js"
);
const { getEnrollmentsService } = await import(
  "../src/modules/admin/enrollment-management/services/enrollment-management.service.js"
);
const { default: InternshipEnrollment } = await import(
  "../src/modules/admin/enrollment-management/models/internship-enrollment.model.js"
);
const { PAYMENT_MODULES, PAYMENT_STATUSES } = await import(
  "../src/modules/payment/models/payment.model.js"
);
const { validateUpdatePricing } = await import(
  "../src/modules/admin/content-management/validations/content-management.validation.js"
);

const userId = new mongoose.Types.ObjectId();
const candidateId = new mongoose.Types.ObjectId();

// Swap methods for the length of one test, then put the originals back.
const withStubs = async (stubs, run) => {
  const saved = stubs.map(([target, key]) => [target, key, target[key]]);
  try {
    stubs.forEach(([target, key, value]) => {
      target[key] = value;
    });
    return await run();
  } finally {
    saved.forEach(([target, key, original]) => {
      target[key] = original;
    });
  }
};

const orderStubs = (updateOne) => [
  [Candidate, "findOne", async () => ({ _id: candidateId, userId })],
  [paymentRepository, "findSuccessfulPayment", async () => null],
  [PricingModel, "findOne", () => ({ lean: async () => ({ price: 50000, currency: "INR" }) })],
  [paymentService, "createPaymentOrder", async () => ({ id: "order_1", amount: 5000000, currency: "INR" })],
  [Payment, "updateOne", updateOne],
];

test("cleanInternshipSelection keeps plain text and drops anything else", () => {
  assert.deepEqual(cleanInternshipSelection({ profile: "  Data Science  ", candidateType: "Student" }), {
    selectedProfile: "Data Science",
    selectedCandidateType: "Student",
  });
  assert.deepEqual(cleanInternshipSelection({ profile: { $ne: "" }, candidateType: 5 }), {
    selectedProfile: null,
    selectedCandidateType: null,
  });
  assert.deepEqual(cleanInternshipSelection(undefined), {
    selectedProfile: null,
    selectedCandidateType: null,
  });
  assert.equal(cleanInternshipSelection({ profile: "x".repeat(400) }).selectedProfile.length, 150);
});

test("creating the order remembers the chosen profile, and still charges only the admin price", async () => {
  const updates = [];

  const order = await withStubs(
    orderStubs(async (filter, update) => {
      updates.push({ filter, update });
    }),
    () =>
      internshipProgramPaymentService.createOrder(userId, {
        profile: "Full-Stack Web Development",
        candidateType: "Fresher",
        amount: 1,
      })
  );

  // The price is decided by the server, whatever the form sent.
  assert.equal(order.amountInRupees, 50000);
  assert.equal(updates.length, 1);
  assert.deepEqual(updates[0].filter, { razorpayOrderId: "order_1", userId });
  assert.deepEqual(updates[0].update, {
    $set: { selectedProfile: "Full-Stack Web Development", selectedCandidateType: "Fresher" },
  });
});

test("an order with no choice sent saves nothing extra", async () => {
  let called = false;

  const order = await withStubs(
    orderStubs(async () => {
      called = true;
    }),
    () => internshipProgramPaymentService.createOrder(userId)
  );

  assert.equal(order.id, "order_1");
  assert.equal(called, false);
});

test("failing to save the choice never blocks the payment", async () => {
  const order = await withStubs(
    orderStubs(async () => {
      throw new Error("db down");
    }),
    () => internshipProgramPaymentService.createOrder(userId, { profile: "Data Science" })
  );

  assert.equal(order.id, "order_1");
});

test("the admin can save profiles on the Internship Program record", async () => {
  const req = {
    body: {
      profiles: [{ profileName: " Cyber Security ", locationAndWorkmode: "Remote | Pan India", description: " Learn. " }],
    },
  };
  const error = await new Promise((resolve) => validateUpdatePricing(req, {}, resolve));

  assert.equal(error, undefined);
  assert.deepEqual(req.validatedBody.profiles, [
    { profileName: "Cyber Security", locationAndWorkmode: "Remote | Pan India", description: "Learn." },
  ]);
});

test("default internship profiles are the five the form always showed, all with a name and details", () => {
  assert.equal(DEFAULT_INTERNSHIP_PROFILES.length, 5);
  for (const profile of DEFAULT_INTERNSHIP_PROFILES) {
    assert.ok(profile.profileName);
    assert.ok(profile.locationAndWorkmode.includes("|"));
    assert.ok(profile.description.length > 0);
    assert.ok(profile.profileName.length <= 150);
    assert.ok(profile.description.length <= 1000);
  }
});

test("startup fills profiles only on an Internship Program record that never had any", async () => {
  const calls = [];
  const originals = {
    countDocuments: PricingModel.countDocuments,
    find: PricingModel.find,
    insertMany: PricingModel.insertMany,
    updateOne: PricingModel.updateOne,
  };

  PricingModel.countDocuments = async () => 1;
  PricingModel.find = () => ({ select: () => ({ lean: async () => [] }) });
  PricingModel.insertMany = async () => {};
  PricingModel.updateOne = async (filter, update, options) => {
    calls.push({ filter, update, options });
  };

  try {
    await seedPricingModels();
  } finally {
    Object.assign(PricingModel, originals);
  }

  const internshipFill = calls.find(
    (call) => call.filter.key === "INTERNSHIP_PROGRAM" && call.update.$set?.profiles
  );
  assert.ok(internshipFill, "internship profiles should be filled in");
  assert.deepEqual(internshipFill.filter.profiles, { $exists: false });
  assert.deepEqual(internshipFill.update.$set.profiles, DEFAULT_INTERNSHIP_PROFILES);

  // Launchpad is still filled in the same way, and the two never share a record.
  const launchpadFill = calls.find(
    (call) => call.filter.key === "CAREER_LAUNCHPAD" && call.update.$set?.profiles
  );
  assert.deepEqual(launchpadFill.update.$set.profiles, DEFAULT_LAUNCHPAD_PROFILES);
});

test("the admin enrollments list returns the profile each student picked, and keeps the program label", async () => {
  const picked = new mongoose.Types.ObjectId();
  const notPicked = new mongoose.Types.ObjectId();
  const row = (id) => ({
    _id: new mongoose.Types.ObjectId(),
    candidateId: { _id: id, firstName: "A", lastName: "B", userId: { email: "a@b.c" } },
    applicationId: { internshipProgramSelection: { internshipProgram: "PREMIUM_INTERNSHIP_PROGRAM" } },
    status: "PENDING",
    createdAt: new Date("2026-12-02"),
  });
  const payment = (id, extra = {}) => ({
    referenceId: id,
    moduleType: PAYMENT_MODULES.INTERNSHIP_PROGRAM,
    paymentStatus: PAYMENT_STATUSES.SUCCESS,
    amount: 50000,
    ...extra,
  });

  const result = await withStubs(
    [
      [
        InternshipEnrollment,
        "find",
        () => ({
          populate: () => ({
            populate: () => ({
              populate: () => ({
                populate: () => ({
                  sort: () => ({
                    skip: () => ({ limit: () => ({ lean: async () => [row(picked), row(notPicked)] }) }),
                  }),
                }),
              }),
            }),
          }),
        }),
      ],
      [InternshipEnrollment, "countDocuments", async () => 2],
      [
        Payment,
        "find",
        () => ({
          lean: async () => [payment(picked, { selectedProfile: "Cyber Security" }), payment(notPicked)],
        }),
      ],
    ],
    () => getEnrollmentsService({ page: 1, limit: 10 })
  );

  const byId = (id) => result.students.find((student) => String(student.candidateId) === String(id));
  assert.equal(byId(picked).selectedProfile, "Cyber Security");
  // An enrollment made before students could choose shows nothing, not a made-up role.
  assert.equal(byId(notPicked).selectedProfile, null);
  // The program label column is unchanged.
  assert.equal(byId(picked).internshipProfile, "PREMIUM_INTERNSHIP_PROGRAM");
});
