import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../services/programPricing.service", () => ({
  getPublicProgramPricing: vi.fn(),
}));

const premium = (price, extra = {}) => [
  { key: "PREMIUM_OPPORTUNITY", name: "Premium Opportunities", price, isActive: true, ...extra },
];

// The hook keeps its prices in module-level memory, so every test starts from a fresh copy.
const load = async () => {
  vi.resetModules();
  const hook = await import("../hooks/useProgramPricing");
  const service = await import("../services/programPricing.service");
  return { ...hook, getPrices: service.getPublicProgramPricing };
};

const settle = (ms = 0) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });

class FakeChannel {
  static instances = [];

  constructor(name) {
    this.name = name;
    this.posted = [];
    this.closed = false;
    FakeChannel.instances.push(this);
  }

  postMessage(message) {
    this.posted.push(message);
  }

  close() {
    this.closed = true;
  }
}

describe("live pricing", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(console, "error").mockImplementation(() => {});
    FakeChannel.instances = [];
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("returns the Premium Opportunities price, or nothing when there is no such record", async () => {
    const { default: useProgramPricing, getPrices } = await load();
    getPrices.mockResolvedValueOnce(premium(211));

    const { result, unmount } = renderHook(() => useProgramPricing());
    await settle();

    expect(result.current.premiumOpportunity.price).toBe(211);
    unmount();

    const fresh = await load();
    fresh.getPrices.mockResolvedValueOnce([]);
    const empty = renderHook(() => fresh.default());
    await settle();

    expect(empty.result.current.premiumOpportunity).toBeNull();
    empty.unmount();
  });

  it("picks up a price the admin changes while the page stays open", async () => {
    const { default: useProgramPricing, getPrices, PRICING_REFRESH_MS } = await load();
    getPrices.mockResolvedValueOnce(premium(199)).mockResolvedValueOnce(premium(211));

    const { result, unmount } = renderHook(() => useProgramPricing());
    await settle();
    expect(result.current.premiumOpportunity.price).toBe(199);

    await settle(PRICING_REFRESH_MS);

    expect(result.current.premiumOpportunity.price).toBe(211);
    unmount();
  });

  it("asks again when the tab is opened again", async () => {
    const { default: useProgramPricing, getPrices } = await load();
    getPrices.mockResolvedValue(premium(199));

    const { unmount } = renderHook(() => useProgramPricing());
    await settle();
    expect(getPrices).toHaveBeenCalledTimes(1);

    getPrices.mockResolvedValue(premium(250));
    await act(async () => {
      window.dispatchEvent(new Event("focus"));
    });
    await settle();

    expect(getPrices).toHaveBeenCalledTimes(2);

    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await settle();

    expect(getPrices).toHaveBeenCalledTimes(3);
    unmount();
  });

  it("does not ask while the tab is hidden", async () => {
    const { default: useProgramPricing, getPrices, PRICING_REFRESH_MS } = await load();
    getPrices.mockResolvedValue(premium(199));

    const { unmount } = renderHook(() => useProgramPricing());
    await settle();
    vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");

    await settle(PRICING_REFRESH_MS * 3);
    await act(async () => {
      window.dispatchEvent(new Event("focus"));
    });

    expect(getPrices).toHaveBeenCalledTimes(1);
    unmount();
  });

  it("stops asking once no page is showing prices any more", async () => {
    const { default: useProgramPricing, getPrices, PRICING_REFRESH_MS } = await load();
    getPrices.mockResolvedValue(premium(199));

    const { unmount } = renderHook(() => useProgramPricing());
    await settle();
    unmount();

    await settle(PRICING_REFRESH_MS * 3);
    await act(async () => {
      window.dispatchEvent(new Event("focus"));
    });

    expect(getPrices).toHaveBeenCalledTimes(1);
  });

  it("keeps one timer for many pages and only stops it after the last one leaves", async () => {
    const { default: useProgramPricing, getPrices, PRICING_REFRESH_MS } = await load();
    getPrices.mockResolvedValue(premium(199));

    const first = renderHook(() => useProgramPricing());
    const second = renderHook(() => useProgramPricing());
    await settle();
    first.unmount();

    await settle(PRICING_REFRESH_MS);
    expect(getPrices).toHaveBeenCalledTimes(2); // one refresh, not two

    second.unmount();
  });

  it("does not redraw the pages when the prices did not change", async () => {
    const { default: useProgramPricing, getPrices, PRICING_REFRESH_MS } = await load();
    getPrices.mockImplementation(async () => premium(199));
    let renders = 0;

    const { unmount } = renderHook(() => {
      renders += 1;
      return useProgramPricing();
    });
    await settle();
    const afterFirstLoad = renders;

    await settle(PRICING_REFRESH_MS * 2);

    expect(getPrices).toHaveBeenCalledTimes(3);
    expect(renders).toBe(afterFirstLoad);
    unmount();
  });

  it("keeps showing the last prices when a refresh fails", async () => {
    const { default: useProgramPricing, getPrices, PRICING_REFRESH_MS } = await load();
    getPrices.mockResolvedValueOnce(premium(199)).mockRejectedValueOnce(new Error("offline"));

    const { result, unmount } = renderHook(() => useProgramPricing());
    await settle();
    await settle(PRICING_REFRESH_MS);

    expect(result.current.premiumOpportunity.price).toBe(199);
    unmount();
  });

  it("refreshes at once and tells the other open tabs when an admin saves a price", async () => {
    vi.stubGlobal("BroadcastChannel", FakeChannel);
    const { default: useProgramPricing, getPrices, announceProgramPricingChange } = await load();
    getPrices.mockResolvedValueOnce(premium(199)).mockResolvedValueOnce(premium(211));

    const { result, unmount } = renderHook(() => useProgramPricing());
    await settle();

    await act(async () => {
      announceProgramPricingChange();
    });
    await settle();

    const announcer = FakeChannel.instances.find((channel) => channel.posted.length > 0);
    expect(result.current.premiumOpportunity.price).toBe(211);
    expect(announcer.posted).toEqual(["pricing-changed"]);
    expect(announcer.closed).toBe(true);
    unmount();
  });

  it("refreshes when another tab announces a change, and closes its channel when done", async () => {
    vi.stubGlobal("BroadcastChannel", FakeChannel);
    const { default: useProgramPricing, getPrices } = await load();
    getPrices.mockResolvedValueOnce(premium(199)).mockResolvedValueOnce(premium(305));

    const { result, unmount } = renderHook(() => useProgramPricing());
    await settle();
    const [listener] = FakeChannel.instances;

    await act(async () => {
      listener.onmessage();
    });
    await settle();

    expect(result.current.premiumOpportunity.price).toBe(305);

    unmount();
    expect(listener.closed).toBe(true);
  });

  it("still works in a browser that has no cross-tab channel", async () => {
    vi.stubGlobal("BroadcastChannel", undefined);
    const { default: useProgramPricing, getPrices, announceProgramPricingChange } = await load();
    getPrices.mockResolvedValueOnce(premium(199)).mockResolvedValueOnce(premium(211));

    const { result, unmount } = renderHook(() => useProgramPricing());
    await settle();

    await act(async () => {
      announceProgramPricingChange();
    });
    await settle();

    expect(result.current.premiumOpportunity.price).toBe(211);
    unmount();
  });
});
