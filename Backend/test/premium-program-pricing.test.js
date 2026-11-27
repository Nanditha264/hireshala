import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { default: PricingModel } = await import(
  "../src/modules/admin/content-management/models/pricing-model.model.js"
);
const { getProgramPricingController } = await import(
  "../src/modules/premium/controllers/programPricing.controller.js"
);

const run = async (records) => {
  const original = PricingModel.find;
  PricingModel.find = () => ({ select: () => ({ lean: async () => records }) });

  const res = {
    statusCode: 0,
    headers: {},
    body: null,
    set(name, value) {
      this.headers[name] = value;
      return this;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };

  try {
    await getProgramPricingController({}, res, (error) => {
      throw error;
    });
    return res;
  } finally {
    PricingModel.find = original;
  }
};

test("the public pricing list is never cached, so a price the admin changes shows up at once", async () => {
  const res = await run([{ key: "PREMIUM_OPPORTUNITY", price: 211 }]);

  assert.equal(res.statusCode, 200);
  assert.equal(res.headers["Cache-Control"], "no-store");
});

test("the public pricing list carries the current Premium Opportunities price", async () => {
  const res = await run([
    { key: "PAID_JOB_POST", price: 999 },
    { key: "PREMIUM_OPPORTUNITY", price: 211, isActive: true },
    { key: "INTERNSHIP_PROGRAM", price: 5000 },
  ]);

  const premium = res.body.data.find((record) => record.key === "PREMIUM_OPPORTUNITY");

  assert.equal(premium.price, 211);
  assert.deepEqual(
    res.body.data.map((record) => record.key),
    ["INTERNSHIP_PROGRAM", "PREMIUM_OPPORTUNITY", "PAID_JOB_POST"]
  );
});

test("records with an unknown key are listed last instead of being dropped", async () => {
  const res = await run([{ key: "SOMETHING_NEW", price: 1 }, { key: "CAREER_GUIDANCE", price: 2 }]);

  assert.deepEqual(res.body.data.map((record) => record.key), ["CAREER_GUIDANCE", "SOMETHING_NEW"]);
});
