import { describe, it, expect, vi, beforeEach } from "vitest";
import PrivateApi from "../../../utils/privateApi";
import { loginWithCredentials } from "../../constants/constantServices";
import { adminLogin } from "../admin-auth";
import { getRoleDashboard, getUserRole } from "../../../routes/authUtils";

vi.mock("../../../utils/privateApi", () => ({
  default: { get: vi.fn() },
}));

vi.mock("../../constants/constantServices", async () => {
  const actual = await vi.importActual("../../constants/constantServices");
  return {
    ...actual,
    loginWithCredentials: vi.fn(),
  };
});

describe("adminLogin role-based authentication", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("authenticates admin and resolves /admin/dashboard", async () => {
    loginWithCredentials.mockResolvedValue({
      data: {
        data: {
          accessToken: "admin-tok",
          user: { email: "admin@hireshala.com", role: "admin" },
        },
      },
    });

    const result = await adminLogin({
      email: "admin@hireshala.com",
      password: "Password@123",
    });

    expect(result.success).toBe(true);
    expect(getUserRole()).toBe("admin");
    expect(getRoleDashboard(getUserRole())).toBe("/admin/dashboard");
  });

  it("authenticates manager and resolves /premium-job-manager", async () => {
    loginWithCredentials.mockResolvedValue({
      data: {
        data: {
          accessToken: "mgr-tok",
          user: { email: "manager@hireshala.com", role: "manager" },
        },
      },
    });

    const result = await adminLogin({
      email: "manager@hireshala.com",
      password: "Password@123",
    });

    expect(result.success).toBe(true);
    expect(getUserRole()).toBe("manager");
    expect(getRoleDashboard(getUserRole())).toBe("/premium-job-manager");
  });

  it("authenticates managed/premium recruiter and resolves /premium-hr-recruiter/dashboard", async () => {
    loginWithCredentials.mockResolvedValue({
      data: {
        data: {
          accessToken: "rec-tok",
          user: { email: "premium@hireshala.com", role: "recruiter", isManagedHiring: true },
        },
      },
    });
    PrivateApi.get.mockResolvedValue({
      data: {
        data: {
          email: "premium@hireshala.com",
          isManagedHiringHr: true,
        },
      },
    });

    const result = await adminLogin({
      email: "premium@hireshala.com",
      password: "Password@123",
    });

    expect(result.success).toBe(true);
    expect(localStorage.getItem("recruiterPortalMode")).toBe("managed_hiring");
    expect(getRoleDashboard(getUserRole())).toBe("/premium-hr-recruiter/dashboard");
  });

  it("blocks regular non-managed recruiters on admin login", async () => {
    loginWithCredentials.mockResolvedValue({
      data: {
        data: {
          accessToken: "rec-tok",
          user: { email: "hr@acme.com", role: "recruiter" },
        },
      },
    });
    PrivateApi.get.mockResolvedValue({
      data: {
        data: {
          email: "hr@acme.com",
          isManagedHiringHr: false,
        },
      },
    });

    const result = await adminLogin({
      email: "hr@acme.com",
      password: "Password@123",
    });

    expect(result.success).toBe(false);
    expect(result.message).toMatch(/Recruiter Login portal/i);
    expect(localStorage.getItem("userRole")).toBeNull();
  });

  it("blocks candidate accounts on admin login", async () => {
    loginWithCredentials.mockResolvedValue({
      data: {
        data: {
          accessToken: "cand-tok",
          user: { email: "student@example.com", role: "candidate" },
        },
      },
    });

    const result = await adminLogin({
      email: "student@example.com",
      password: "Password@123",
    });

    expect(result.success).toBe(false);
    expect(result.message).toMatch(/restricted to administrator, manager, and premium recruiter/i);
  });
});
