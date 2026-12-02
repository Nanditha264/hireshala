import { describe, it, expect, beforeEach, vi } from "vitest";
import { normalizeRole } from "../roleUtils";

describe("normalizeRole", () => {
  it("normalizes sub-admin variants to subadmin", () => {
    expect(normalizeRole("subadmin")).toBe("subadmin");
    expect(normalizeRole("sub-admin")).toBe("subadmin");
    expect(normalizeRole("sub_admin")).toBe("subadmin");
    expect(normalizeRole("  SUB-ADMIN ")).toBe("subadmin");
  });

  it("handles empty and non-string values safely", () => {
    expect(normalizeRole("")).toBe("");
    expect(normalizeRole(null)).toBe("");
    expect(normalizeRole(undefined)).toBe("");
  });

  it("preserves distinct non-subadmin roles", () => {
    expect(normalizeRole("admin")).toBe("admin");
    expect(normalizeRole("super-admin")).toBe("superadmin");
    expect(normalizeRole("recruiter")).toBe("recruiter");
  });
});

describe("role normalization in authUtils, admin-auth, and privateApi", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
    vi.resetModules();
  });

  it("routes subadmin, sub-admin, and sub_admin to /admin/dashboard in getRoleDashboard", async () => {
    const { getRoleDashboard } = await import("../../../routes/authUtils");
    expect(getRoleDashboard("subadmin")).toBe("/admin/dashboard");
    expect(getRoleDashboard("sub-admin")).toBe("/admin/dashboard");
    expect(getRoleDashboard("sub_admin")).toBe("/admin/dashboard");
    expect(getRoleDashboard("admin")).toBe("/admin/dashboard");
    expect(getRoleDashboard("candidate")).toBe("/student/dashboard");
  });

  it("matches subadmin against allowedRoles=['admin', 'sub-admin'] in hasRequiredRole", async () => {
    const { hasRequiredRole } = await import("../../../routes/authUtils");
    localStorage.setItem("userRole", "subadmin");
    expect(hasRequiredRole(["admin", "sub-admin", "super-admin"])).toBe(true);
    expect(hasRequiredRole(["recruiter"])).toBe(false);
  });

  it("allows backend subadmin role in adminLogin", async () => {
    const mockPost = vi.fn().mockResolvedValue({
      data: {
        data: {
          accessToken:
            "eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoic3ViYWRtaW4ifQ.signature",
          user: { id: "u1", role: "subadmin" },
        },
      },
    });
    vi.doMock("../../api", () => ({ default: { post: mockPost } }));

    const { adminLogin } = await import("../../../services/admin/admin-auth");
    const res = await adminLogin({
      email: "subadmin@example.com",
      password: "Password@123",
    });

    expect(res.success).toBe(true);
    expect(localStorage.getItem("userRole")).toBe("subadmin");
  });

  it("redirects subadmin and admin to admin login (not candidate-login) in privateApi", async () => {
    vi.doMock("../storageHelper", async (importOriginal) => {
      const actual = await importOriginal();
      return { ...actual, clearAuthStorage: vi.fn() };
    });

    localStorage.setItem("userRole", "subadmin");
    const replaceSpy = vi.fn();
    Object.defineProperty(window, "location", {
      writable: true,
      value: { ...window.location, pathname: "/", replace: replaceSpy },
    });

    vi.useFakeTimers();
    const { default: PrivateApi } = await import("../../privateApi");
    const requestInterceptor =
      PrivateApi.interceptors.request.handlers[0].fulfilled;

    await expect(requestInterceptor({ headers: {} })).rejects.toThrow(
      "No authentication token found"
    );
    vi.advanceTimersByTime(1200);
    expect(replaceSpy).toHaveBeenCalledWith("/hs-secure-root-9874/login");
    vi.useRealTimers();
  });

  it("includes subadmin in AdminRouter allowedRoles", async () => {
    let capturedAllowedRoles = [];
    vi.doMock("../../../routes/ProtectedRoute", () => ({
      default: ({ allowedRoles }) => {
        capturedAllowedRoles = allowedRoles;
        return null;
      },
    }));

    const React = await import("react");
    const { render } = await import("@testing-library/react");
    const { MemoryRouter } = await import("react-router-dom");
    const { default: AdminRouter } = await import("../../../routes/AdminRoute");

    render(
      React.createElement(
        MemoryRouter,
        { initialEntries: ["/dashboard"] },
        React.createElement(AdminRouter)
      )
    );

    expect(capturedAllowedRoles).toContain("subadmin");
    expect(capturedAllowedRoles).toContain("sub-admin");
  });
});
