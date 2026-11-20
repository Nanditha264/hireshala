import { describe, it, expect, vi, beforeEach } from "vitest";

const mocks = vi.hoisted(() => ({
  requestHandlers: [],
  getToken: vi.fn(),
}));

vi.mock("axios", () => ({
  default: {
    create: vi.fn((config) => ({
      defaults: config,
      interceptors: {
        request: {
          use: (handler) => mocks.requestHandlers.push(handler),
        },
        response: {
          use: vi.fn(),
        },
      },
    })),
  },
}));

vi.mock("../utils/helper/tokenStorage", () => ({
  tokenStorage: {
    getToken: mocks.getToken,
  },
}));

vi.mock("../utils/error/errorHandler", () => ({
  handleApiError: vi.fn(),
}));

import API from "../utils/api";
import { tokenStorage } from "../utils/helper/tokenStorage";

describe("public API client", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("keeps credentials enabled for backend cookie authentication", () => {
    expect(API.defaults.withCredentials).toBe(true);
  });

  it("adds the stored token as a bearer authorization header", async () => {
    tokenStorage.getToken.mockReturnValue("token-123");

    const handler = mocks.requestHandlers[0];
    const config = await handler({ headers: {} });

    expect(config.headers.Authorization).toBe("Bearer token-123");
  });

  it("leaves headers untouched when no token is stored", async () => {
    tokenStorage.getToken.mockReturnValue(null);

    const handler = mocks.requestHandlers[0];
    const config = await handler({});

    expect(config.headers?.Authorization).toBeUndefined();
  });
});
