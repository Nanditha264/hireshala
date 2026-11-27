import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({ post: vi.fn() }));

vi.mock("../utils/privateApi", () => ({ default: { post: h.post, get: vi.fn() } }));

import { createPaymentOrder } from "../services/candidate/careerGuidanceApi";
import { buildDynamicPlans } from "../pages/Candidate/CareerGuidance/Components/careerSupportPlans";

describe("Career Support payment order request", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    h.post.mockResolvedValue({ data: { data: { id: "order_1" } } });
  });

  it("sends the price the candidate was looking at", async () => {
    const result = await createPaymentOrder("c1", "oneMonth", 299);

    expect(h.post).toHaveBeenCalledWith("/career-guidance/payment/order", {
      consultationId: "c1",
      planId: "oneMonth",
      expectedAmount: 299,
    });
    expect(result.success).toBe(true);
  });

  it.each([[undefined], [null], [0], [-1], [Number.NaN], ["299"]])(
    "leaves the price out when it is %s, instead of sending a wrong one",
    async (value) => {
      await createPaymentOrder("c1", "oneMonth", value);

      expect(h.post).toHaveBeenCalledWith("/career-guidance/payment/order", {
        consultationId: "c1",
        planId: "oneMonth",
      });
    }
  );

  it("reports the server's code when the price has changed", async () => {
    h.post.mockRejectedValue({
      response: { data: { message: "The price of this plan has changed to ₹349.", code: "PRICE_CHANGED" } },
    });

    const result = await createPaymentOrder("c1", "oneMonth", 299);

    expect(result.success).toBe(false);
    expect(result.error.code).toBe("PRICE_CHANGED");
    expect(result.message).toMatch(/changed to ₹349/);
  });
});

describe("Career Support plan prices", () => {
  it("keeps the number next to the text shown on screen", () => {
    const [plan] = buildDynamicPlans([
      { planId: "oneYear", name: "One Year", durationMonths: 12, price: 2999 },
    ]);

    expect(plan.price).toBe("₹2,999");
    expect(plan.priceAmount).toBe(2999);
  });
});
