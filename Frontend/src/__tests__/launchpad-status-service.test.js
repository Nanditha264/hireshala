import { describe, it, expect, vi, beforeEach } from "vitest";

const get = vi.hoisted(() => vi.fn());
const post = vi.hoisted(() => vi.fn());

vi.mock("../utils/privateApi", () => ({ default: { get, post, patch: vi.fn() } }));

import { getCorporateLaunchpadStatus } from "../services/candidate/corporateLaunchpadServices";
import { createCareerLaunchpadOrder } from "../services/student/corporateLaunchpadPayment.service";

describe("getCorporateLaunchpadStatus", () => {
  beforeEach(() => {
    get.mockReset();
  });

  it("asks for the status without ever showing an error toast", async () => {
    get.mockResolvedValue({ data: { data: { registered: true } } });

    const result = await getCorporateLaunchpadStatus();

    expect(get).toHaveBeenCalledWith("/premium/corporate-launchpad/status", { skipToast: true });
    expect(result.success).toBe(true);
    expect(result.data.data.registered).toBe(true);
  });

  it("returns a failed result instead of throwing when the request fails", async () => {
    get.mockRejectedValue(new Error("Route Not Found"));

    const result = await getCorporateLaunchpadStatus();

    expect(result.success).toBe(false);
  });
});

describe("createCareerLaunchpadOrder", () => {
  beforeEach(() => {
    post.mockReset();
    post.mockResolvedValue({ data: { success: true } });
  });

  it("sends the chosen profile and candidate type with the order", async () => {
    await createCareerLaunchpadOrder({ profile: "Data Science", candidateType: "Student" });

    expect(post).toHaveBeenCalledWith("/premium/corporate-launchpad/payment/order", {
      profile: "Data Science",
      candidateType: "Student",
    });
  });

  it("leaves out anything that was not chosen instead of sending blanks", async () => {
    await createCareerLaunchpadOrder({ profile: "", candidateType: "" });

    expect(post).toHaveBeenCalledWith("/premium/corporate-launchpad/payment/order", {
      profile: undefined,
      candidateType: undefined,
    });
  });

  it("still works when called with nothing at all", async () => {
    await createCareerLaunchpadOrder();

    expect(post).toHaveBeenCalledTimes(1);
  });
});
