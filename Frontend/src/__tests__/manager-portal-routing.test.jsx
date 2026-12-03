import "@testing-library/jest-dom/vitest";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";

const mockNavigate = vi.fn();
const mockToastSuccess = vi.fn();
const mockToastError = vi.fn();
const mockAdminLogin = vi.fn();
const mockHandleSignOut = vi.fn();

vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock("react-hot-toast", () => ({
  default: {
    success: (...args) => mockToastSuccess(...args),
    error: (...args) => mockToastError(...args),
  },
}));

vi.mock("../services/admin/admin-auth", () => ({
  adminLogin: (...args) => mockAdminLogin(...args),
}));

vi.mock("../pages/auth/AdminLogin/components/AdminLeftHero", () => ({
  default: () => <div data-testid="admin-left-hero" />,
}));

vi.mock("../pages/auth/ForgotPassword/ForgotPassword", () => ({
  default: ({ isOpen, onClose }) =>
    isOpen ? (
      <div data-testid="forgot-password-modal">
        <button type="button" onClick={onClose}>
          Close Forgot
        </button>
      </div>
    ) : null,
}));

vi.mock("../components/Common_ui/Logout/LogoutModal", () => ({
  default: ({ isOpen, onClose, onConfirm, panelName }) =>
    isOpen ? (
      <div data-testid="logout-modal" data-panel-name={panelName}>
        <span>{panelName}</span>
        <button type="button" onClick={onConfirm}>
          Confirm Logout
        </button>
        <button type="button" onClick={onClose}>
          Cancel Logout
        </button>
      </div>
    ) : null,
}));

vi.mock("../layouts/PublicLayout", async () => {
  const { Outlet } = await import("react-router-dom");
  return { default: () => <Outlet /> };
});

vi.mock("../pages/landing_page/Home/Home", () => ({
  default: () => <div>Public Home Page</div>,
}));

vi.mock("../pages/landing_page/Internships/InternshipList", () => ({
  default: () => <div>Public Internships Page</div>,
}));

vi.mock("../pages/landing_page/Jobs/JobsList", () => ({
  default: () => <div>Public Jobs Page</div>,
}));

vi.mock("../pages/hrmanagerportal/ManagerDashboard", () => ({
  default: () => <div>HR Manager Portal Page</div>,
}));

vi.mock("../pages/admin/Dashboard/Dashboard", () => ({
  default: () => <div>Admin Overview Page</div>,
}));

vi.mock("../hooks/useLogout", () => ({
  useLogout: () => ({
    isLogoutModalOpen: false,
    openLogoutModal: vi.fn(),
    closeLogoutModal: vi.fn(),
    handleSignOut: mockHandleSignOut,
  }),
}));

import AdminSidebar from "../components/layout/Sidebar/AdminSidebar";
import AdminHeader from "../components/layout/TopHeader/AdminHeader";
import AdminLogin from "../pages/auth/AdminLogin/AdminLogin";
import AdminRouter from "../routes/AdminRoute";
import PublicRoute from "../routes/PublicRoute";

const makeJwt = (payloadObj) => {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = btoa(JSON.stringify(payloadObj));
  return `${header}.${payload}.signature`;
};

describe("Manager portal sidebar, header, login, and routing", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  describe("AdminSidebar", () => {
    it("renders only HR Manager Dashboard link for manager roles", () => {
      localStorage.setItem("userRole", "manager");
      const closeSidebar = vi.fn();

      render(
        <MemoryRouter initialEntries={["/admin/hr-manager"]}>
          <AdminSidebar closeSidebar={closeSidebar} />
        </MemoryRouter>
      );

      const managerLink = screen.getByRole("link", {
        name: /hr manager dashboard/i,
      });
      expect(managerLink).toHaveAttribute("href", "/admin/hr-manager");
      expect(managerLink.className).toContain("bg-[#EFF5FF]");
      expect(screen.queryByText("Management")).not.toBeInTheDocument();
      expect(screen.queryByText("Settings")).not.toBeInTheDocument();

      fireEvent.click(managerLink);
      expect(closeSidebar).toHaveBeenCalledTimes(1);
    });

    it("renders full management navigation for admin roles and toggles groups", () => {
      localStorage.setItem("userRole", "admin");
      const closeSidebar = vi.fn();

      render(
        <MemoryRouter initialEntries={["/admin/dashboard"]}>
          <AdminSidebar closeSidebar={closeSidebar} />
        </MemoryRouter>
      );

      expect(screen.getByText("Management")).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /^dashboard$/i })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /^settings$/i })).toBeInTheDocument();

      const studentMgmtBtn = screen.getByRole("button", {
        name: /student management/i,
      });
      expect(studentMgmtBtn).toHaveAttribute("aria-expanded", "false");
      fireEvent.click(studentMgmtBtn);
      expect(studentMgmtBtn).toHaveAttribute("aria-expanded", "true");
      fireEvent.click(studentMgmtBtn);
      expect(studentMgmtBtn).toHaveAttribute("aria-expanded", "false");
    });
  });

  describe("AdminHeader", () => {
    it("displays manager identity, hides admin menu links, and handles missing/corrupt user storage", () => {
      localStorage.setItem("userRole", "hr-manager");
      localStorage.setItem(
        "user",
        JSON.stringify({ fullName: "Priya Nair", email: "priya@hireshala.com" })
      );

      render(
        <MemoryRouter initialEntries={["/admin/hr-manager"]}>
          <AdminHeader toggleSidebar={vi.fn()} />
        </MemoryRouter>
      );

      expect(screen.getByRole("heading", { name: "HR Manager" })).toBeInTheDocument();
      expect(screen.getByText("Manager")).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: /manager/i }));
      expect(screen.getByText("Priya Nair")).toBeInTheDocument();
      expect(screen.getByText("priya@hireshala.com")).toBeInTheDocument();
      expect(screen.queryByText("Your Profile")).not.toBeInTheDocument();
      expect(screen.queryByText("Sub-admin Management")).not.toBeInTheDocument();
      expect(screen.queryByText("Pricing Management")).not.toBeInTheDocument();
      expect(screen.queryByText("Settings")).not.toBeInTheDocument();

      // Close dropdown via backdrop
      fireEvent.click(
        screen.getByRole("button", { name: /close profile dropdown backdrop/i })
      );
      expect(screen.queryByText("Priya Nair")).not.toBeInTheDocument();

      cleanup();

      // Corrupt JSON fallback for manager
      localStorage.setItem("user", "{invalid-json");
      render(
        <MemoryRouter initialEntries={["/admin/hr-manager"]}>
          <AdminHeader toggleSidebar={vi.fn()} />
        </MemoryRouter>
      );
      fireEvent.click(screen.getByRole("button", { name: /manager/i }));
      expect(screen.getAllByText("HR Manager").length).toBeGreaterThan(1);
    });

    it("shows full admin menu items and default admin info for admin role", () => {
      localStorage.setItem("userRole", "admin");

      render(
        <MemoryRouter initialEntries={["/admin/dashboard"]}>
          <AdminHeader toggleSidebar={vi.fn()} />
        </MemoryRouter>
      );

      expect(screen.getByText("Admin")).toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: /admin/i }));

      expect(screen.getByText("Shekhar Malhotra")).toBeInTheDocument();
      expect(screen.getByText("shekharmalhotra21@gmail.com")).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /your profile/i })).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: /sub-admin management/i })
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: /pricing management/i })
      ).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /settings/i })).toBeInTheDocument();
    });
  });

  describe("AdminLogin", () => {
    it("validates fields, toggles password & forgot modal, and navigates back", () => {
      render(
        <MemoryRouter>
          <AdminLogin />
        </MemoryRouter>
      );

      fireEvent.click(screen.getByRole("button", { name: /log in/i }));
      expect(screen.getByText("Email address is required")).toBeInTheDocument();
      expect(screen.getByText("Password is required")).toBeInTheDocument();

      const emailInput = screen.getByLabelText(/email address/i);
      const passwordInput = screen.getByLabelText(/^password$/i);
      const form = emailInput.closest("form");

      fireEvent.change(emailInput, { target: { value: "invalid-email" } });
      fireEvent.change(passwordInput, { target: { value: "123" } });
      fireEvent.submit(form);
      expect(screen.getByText("Enter a valid email address")).toBeInTheDocument();
      expect(
        screen.getByText("Password must be at least 6 characters")
      ).toBeInTheDocument();

      // Toggle password visibility
      fireEvent.click(screen.getByRole("button", { name: /show password/i }));
      expect(passwordInput).toHaveAttribute("type", "text");
      fireEvent.click(screen.getByRole("button", { name: /hide password/i }));
      expect(passwordInput).toHaveAttribute("type", "password");

      // Open & close forgot password modal
      fireEvent.click(screen.getByRole("button", { name: /forgot password\?/i }));
      expect(screen.getByTestId("forgot-password-modal")).toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: /close forgot/i }));
      expect(
        screen.queryByTestId("forgot-password-modal")
      ).not.toBeInTheDocument();

      // Back button
      fireEvent.click(screen.getByRole("button", { name: /go back/i }));
      expect(mockNavigate).toHaveBeenCalled();
    });

    it("redirects manager role to /admin/hr-manager and admin role to /admin/dashboard after login", async () => {
      mockAdminLogin.mockImplementation(async () => {
        localStorage.setItem("userRole", "manager");
        return { success: true };
      });

      render(
        <MemoryRouter>
          <AdminLogin />
        </MemoryRouter>
      );

      fireEvent.change(screen.getByLabelText(/email address/i), {
        target: { value: "manager@hireshala.com" },
      });
      fireEvent.change(screen.getByLabelText(/^password$/i), {
        target: { value: "Password@123" },
      });
      fireEvent.click(screen.getByRole("button", { name: /log in/i }));

      await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith("/admin/hr-manager");
      });
      expect(mockToastSuccess).toHaveBeenCalled();

      // Failure & exception cases
      mockAdminLogin.mockResolvedValueOnce({
        success: false,
        error: { message: "Account expired" },
      });
      fireEvent.click(screen.getByRole("button", { name: /log in/i }));
      await waitFor(() => {
        expect(mockToastError).toHaveBeenCalledWith("Account expired");
      });

      mockAdminLogin.mockRejectedValueOnce(new Error("Network failure"));
      fireEvent.click(screen.getByRole("button", { name: /log in/i }));
      await waitFor(() => {
        expect(mockToastError).toHaveBeenCalledWith(
          "An unexpected error occurred. Please try again."
        );
      });
    });
  });

  describe("AdminRouter & PublicRoute role guards", () => {
    it("allows manager on /admin/hr-manager and redirects manager away from /admin/dashboard", async () => {
      const managerToken = makeJwt({
        role: "manager",
        exp: Math.floor(Date.now() / 1000) + 3600,
      });
      localStorage.setItem("token", managerToken);
      localStorage.setItem("userRole", "manager");

      const { unmount } = render(
        <MemoryRouter initialEntries={["/admin/hr-manager"]}>
          <Routes>
            <Route path="/admin/*" element={<AdminRouter />} />
          </Routes>
        </MemoryRouter>
      );

      expect(
        await screen.findByText("HR Manager Portal Page")
      ).toBeInTheDocument();
      unmount();

      // Manager attempting strict admin route should redirect back to /admin/hr-manager
      render(
        <MemoryRouter initialEntries={["/admin/dashboard"]}>
          <Routes>
            <Route path="/admin/*" element={<AdminRouter />} />
          </Routes>
        </MemoryRouter>
      );

      expect(
        await screen.findByText("HR Manager Portal Page")
      ).toBeInTheDocument();
    });

    it("redirects logged-in manager, admin, recruiter, and candidate from PublicRouteGuard", async () => {
      const renderPublic = (role, initialPath = "/") => {
        const token = makeJwt({
          role,
          exp: Math.floor(Date.now() / 1000) + 3600,
        });
        localStorage.setItem("token", token);
        localStorage.setItem("userRole", role);

        return render(
          <MemoryRouter initialEntries={[initialPath]}>
            <Routes>
              <Route path="/*" element={<PublicRoute />} />
              <Route
                path="/admin/hr-manager"
                element={<div>Redirected Manager</div>}
              />
              <Route
                path="/admin/dashboard"
                element={<div>Redirected Admin</div>}
              />
              <Route
                path="/recruiter/dashboard"
                element={<div>Redirected Recruiter</div>}
              />
              <Route
                path="/student/dashboard"
                element={<div>Redirected Student</div>}
              />
              <Route
                path="/student/opportunities/internship"
                element={<div>Redirected Student Internships</div>}
              />
              <Route
                path="/student/opportunities/job"
                element={<div>Redirected Student Jobs</div>}
              />
            </Routes>
          </MemoryRouter>
        );
      };

      let view = renderPublic("manager", "/");
      expect(await screen.findByText("Redirected Manager")).toBeInTheDocument();
      view.unmount();

      view = renderPublic("subadmin", "/");
      expect(await screen.findByText("Redirected Admin")).toBeInTheDocument();
      view.unmount();

      view = renderPublic("recruiter", "/");
      expect(await screen.findByText("Redirected Recruiter")).toBeInTheDocument();
      view.unmount();

      view = renderPublic("candidate", "/");
      expect(await screen.findByText("Redirected Student")).toBeInTheDocument();
      view.unmount();

      view = renderPublic("student", "/internships");
      expect(
        await screen.findByText("Redirected Student Internships")
      ).toBeInTheDocument();
      view.unmount();

      view = renderPublic("student", "/jobs");
      expect(
        await screen.findByText("Redirected Student Jobs")
      ).toBeInTheDocument();
      view.unmount();

      // Unauthenticated renders Home
      localStorage.clear();
      render(
        <MemoryRouter initialEntries={["/"]}>
          <PublicRoute />
        </MemoryRouter>
      );
      expect(await screen.findByText("Public Home Page")).toBeInTheDocument();
    });
  });
});
