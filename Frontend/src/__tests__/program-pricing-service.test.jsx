import { describe, it, expect, beforeEach, vi } from "vitest";

vi.mock("../utils/api", () => ({ default: { get: vi.fn() } }));
vi.mock("../utils/privateApi", () => ({ default: { get: vi.fn(), patch: vi.fn() } }));

import API from "../utils/api";
import PrivateApi from "../utils/privateApi";
import {
  getPublicProgramPricing,
  getAdminPricingModels,
  updateAdminPricingModel,
} from "../services/programPricing.service";

describe("programPricing.service", () => {
  beforeEach(() => vi.clearAllMocks());

  it("reads public pricing data and falls back to an empty list", async () => {
    API.get.mockResolvedValueOnce({ data: { data: [{ key: "A" }] } });
    expect(await getPublicProgramPricing()).toEqual([{ key: "A" }]);

    API.get.mockResolvedValueOnce({ data: {} });
    expect(await getPublicProgramPricing()).toEqual([]);
    expect(API.get).toHaveBeenCalledWith("/premium/program-pricing");
  });

  it("calls admin GET and PATCH endpoints with the expected arguments", async () => {
    PrivateApi.get.mockResolvedValueOnce({ data: { data: [{ _id: "1" }] } });
    PrivateApi.patch.mockResolvedValueOnce({ data: { data: { _id: "1", price: 99 } } });

    expect(await getAdminPricingModels()).toEqual([{ _id: "1" }]);
    expect(await updateAdminPricingModel("1", { price: 99 })).toEqual({ _id: "1", price: 99 });
    expect(PrivateApi.get).toHaveBeenCalledWith("/admin/content-management/pricing-models");
    expect(PrivateApi.patch).toHaveBeenCalledWith("/admin/content-management/pricing-models/1", { price: 99 });
  });
});
