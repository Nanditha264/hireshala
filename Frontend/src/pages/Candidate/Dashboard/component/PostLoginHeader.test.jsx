import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router-dom";
import PostLoginHeader from "./PostLoginHeader";

/* ───────────── Mocks ───────────── */

vi.mock("../../../../components/Common_ui/SearchBar/SearchBar", () => ({
  default: ({ value, onChange, placeholder }) => (
    <input data-testid="search" value={value} onChange={onChange} placeholder={placeholder} />
  ),
}));

vi.mock("../../Notifications/components/NotificationDrawer", () => ({
  default: ({ isOpen, onClose }) =>
    isOpen ? (
      <div data-testid="drawer">
        <button onClick={onClose}>close-drawer</button>
      </div>
    ) : null,
}));

vi.mock("./ContactSupport", () => ({
  default: ({ isOpen, onClose }) =>
    isOpen ? (
      <div data-testid="contact">
        <button onClick={onClose}>close-contact</button>
      </div>
    ) : null,
}));

vi.mock("../../../../components/Common_ui/Logout/LogoutModal", () => ({
  default: ({ isOpen, onClose, onConfirm }) =>
    isOpen ? (
      <div data-testid="logout-modal">
        <button onClick={onClose}>cancel-logout</button>
        <button onClick={onConfirm}>confirm-logout</button>
      </div>
    ) : null,
}));

vi.mock("../../../../components/Common_ui/Avatar/UserAvatar", () => ({
  default: ({ name }) => <span data-testid="avatar">{name}</span>,
}));

vi.mock("../../Onboarding/Components/Icons", () => ({
  MailIcon: () => <svg />,
  UserIcon: () => <svg />,
  SettingsIcon: () => <svg />,
  LogoutIcon: () => <svg />,
}));

const logoutMock = vi.hoisted(() => ({
  isLogoutModalOpen: false,
  openLogoutModal: vi.fn(),
  closeLogoutModal: vi.fn(),
  handleSignOut: vi.fn(),
}));
vi.mock("../../../../hooks/useLogout", () => ({ useLogout: () => logoutMock }));

const servicesMock = vi.hoisted(() => ({
  getCandidateProfile: vi.fn(),
  getUnreadNotificationCount: vi.fn(),
}));
vi.mock("../../../../services/candidate/candidateServices", () => servicesMock);

const tokenMock = vi.hoisted(() => ({
  getCandidateFirstName: vi.fn(),
  getCandidateLastName: vi.fn(),
  getCandidateEmail: vi.fn(),
  getCandidateUniqueId: vi.fn(),
  getUserName: vi.fn(),
  getUserEmail: vi.fn(),
  setCandidateSignupInfo: vi.fn(),
  setCandidateUniqueId: vi.fn(),
}));
vi.mock("../../../../utils/helper/tokenStorage", () => ({ tokenStorage: tokenMock }));

/* ───────────── Helpers ───────────── */

const Loc = () => <div data-testid="loc">{useLocation().search}</div>;

const renderHeader = async (props = {}, path = "/student/dashboard") => {
  const utils = render(
    <MemoryRouter initialEntries={[path]}>
      <PostLoginHeader {...props} />
      <Loc />
    </MemoryRouter>
  );
  await waitFor(() => expect(servicesMock.getUnreadNotificationCount).toHaveBeenCalled());
  return utils;
};

const profileButton = () => screen.getByTestId("avatar").closest("button");
const bellButton = () => screen.getByAltText("Notifications").closest("button");
const hasUnreadDot = () => bellButton().querySelector("span") !== null;

describe("PostLoginHeader", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    Object.keys(tokenMock).forEach((k) => tokenMock[k].mockReturnValue(""));
    servicesMock.getCandidateProfile.mockResolvedValue({ success: false });
    servicesMock.getUnreadNotificationCount.mockResolvedValue({ success: false });
    logoutMock.isLogoutModalOpen = false;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  /* ── Title and theme ── */

  it("shows the default and a custom title", async () => {
    const { unmount } = await renderHeader();
    expect(screen.getByRole("heading", { name: "Dashboard" })).toBeInTheDocument();
    unmount();

    await renderHeader({ title: "My Jobs" });
    expect(screen.getByRole("heading", { name: "My Jobs" })).toBeInTheDocument();
  });

  it("shows the Corporate Launchpad title and premium theme", async () => {
    const { container } = await renderHeader({}, "/student/corporate-launchpad");
    expect(screen.getByRole("heading", { name: "Corporate Launchpad" })).toBeInTheDocument();
    expect(container.querySelector("header")).toHaveClass("bg-[#06328A]");
  });

  it("shows the Internship Program title", async () => {
    await renderHeader({}, "/student/internship-program");
    expect(screen.getByRole("heading", { name: "Internship Program" })).toBeInTheDocument();
  });

  /* ── Sidebar toggle ── */

  it("calls onToggle when provided", async () => {
    const onToggle = vi.fn();
    const user = userEvent.setup();
    await renderHeader({ onToggle });
    await user.click(screen.getByRole("button", { name: "Toggle Navigation Menu" }));
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it("dispatches toggle-sidebar when no onToggle is given", async () => {
    const handler = vi.fn();
    window.addEventListener("toggle-sidebar", handler);
    const user = userEvent.setup();
    await renderHeader();
    await user.click(screen.getByRole("button", { name: "Toggle Navigation Menu" }));
    expect(handler).toHaveBeenCalledTimes(1);
    window.removeEventListener("toggle-sidebar", handler);
  });

  /* ── Search bar ── */

  it("only shows the search bar on the applications page", async () => {
    const { unmount } = await renderHeader();
    expect(screen.queryByTestId("search")).not.toBeInTheDocument();
    unmount();

    await renderHeader({}, "/student/applications");
    expect(screen.getByTestId("search")).toBeInTheDocument();
  });

  it("reads, updates and clears the search query in the URL", async () => {
    const user = userEvent.setup();
    await renderHeader({}, "/student/applications?search=abc");
    const search = screen.getByTestId("search");
    expect(search).toHaveValue("abc");

    await user.type(search, "x");
    expect(screen.getByTestId("loc")).toHaveTextContent("?search=abcx");

    await user.clear(search);
    expect(screen.getByTestId("loc").textContent).toBe("");
  });

  /* ── Names and fallbacks ── */

  it("uses stored candidate details and opens the dropdown", async () => {
    tokenMock.getCandidateFirstName.mockReturnValue("Asha");
    tokenMock.getCandidateLastName.mockReturnValue("Verma");
    tokenMock.getCandidateEmail.mockReturnValue("asha@x.com");
    tokenMock.getCandidateUniqueId.mockReturnValue("HS123");
    const user = userEvent.setup();
    await renderHeader();

    await user.click(profileButton());

    expect(screen.getByText("Asha Verma")).toBeInTheDocument();
    expect(screen.getByText("asha@x.com")).toBeInTheDocument();
    expect(screen.getByText("ID: HS123")).toBeInTheDocument();
  });

  it("falls back to the stored user name and email", async () => {
    tokenMock.getUserName.mockReturnValue("Ravi Kumar");
    tokenMock.getUserEmail.mockReturnValue("ravi@x.com");
    const user = userEvent.setup();
    await renderHeader();

    expect(screen.getByTestId("avatar")).toHaveTextContent("Ravi");
    await user.click(profileButton());
    expect(screen.getByText("Ravi Kumar")).toBeInTheDocument();
    expect(screen.getByText("ravi@x.com")).toBeInTheDocument();
  });

  it("falls back to 'Candidate' when there is no name", async () => {
    const user = userEvent.setup();
    await renderHeader();
    expect(screen.getByTestId("avatar")).toHaveTextContent("Candidate");

    await user.click(profileButton());
    expect(screen.getAllByText("Candidate").length).toBeGreaterThan(1);
  });

  it("does not crash when tokenStorage helpers are missing", async () => {
    const saved = { ...tokenMock };
    Object.keys(tokenMock).forEach((k) => {
      tokenMock[k] = undefined;
    });
    try {
      await renderHeader();
      expect(screen.getByTestId("avatar")).toHaveTextContent("Candidate");
    } finally {
      Object.assign(tokenMock, saved);
    }
  });

  /* ── Profile fetch ── */

  it("updates the name and saves details from the profile response", async () => {
    servicesMock.getCandidateProfile.mockResolvedValue({
      success: true,
      data: { data: { firstName: "Priya", lastName: "S", email: "p@x.com", uniqueId: "U1" } },
    });
    const user = userEvent.setup();
    await renderHeader();

    await waitFor(() => expect(tokenMock.setCandidateUniqueId).toHaveBeenCalledWith("U1"));
    expect(tokenMock.setCandidateSignupInfo).toHaveBeenCalledWith("Priya", "S", "p@x.com");

    await user.click(profileButton());
    expect(screen.getByText("Priya S")).toBeInTheDocument();
    expect(screen.getByText("ID: U1")).toBeInTheDocument();
  });

  it("accepts the alternate profile shape (res.data, first/last/studentId)", async () => {
    servicesMock.getCandidateProfile.mockResolvedValue({
      success: true,
      data: { first: "Sam", last: "Lee", studentId: "S9" },
    });
    await renderHeader();
    await waitFor(() => expect(tokenMock.setCandidateUniqueId).toHaveBeenCalledWith("S9"));
    expect(tokenMock.setCandidateSignupInfo).toHaveBeenCalledWith("Sam", "Lee", "");
  });

  it("skips saving names and uses the stored id when the profile has no names", async () => {
    tokenMock.getCandidateUniqueId.mockReturnValue("FALLBACK");
    servicesMock.getCandidateProfile.mockResolvedValue({
      success: true,
      data: { data: {} },
    });
    await renderHeader();
    await waitFor(() =>
      expect(tokenMock.setCandidateUniqueId).toHaveBeenCalledWith("FALLBACK")
    );
    expect(tokenMock.setCandidateSignupInfo).not.toHaveBeenCalled();
  });

  it("does nothing when the profile response has no data", async () => {
    servicesMock.getCandidateProfile.mockResolvedValue({ success: true, data: null });
    await renderHeader();
    await waitFor(() => expect(servicesMock.getCandidateProfile).toHaveBeenCalled());
    expect(tokenMock.setCandidateSignupInfo).not.toHaveBeenCalled();
    expect(tokenMock.setCandidateUniqueId).not.toHaveBeenCalled();
  });

  it("logs a profile fetch failure", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    servicesMock.getCandidateProfile.mockRejectedValue(new Error("fail"));
    await renderHeader();
    await waitFor(() =>
      expect(spy).toHaveBeenCalledWith(
        "Failed to fetch header candidate profile:",
        expect.any(Error)
      )
    );
  });

  /* ── Unread notifications ── */

  it.each([
    ["data.data.count", { data: { data: { count: 2 } } }],
    ["data.data.unreadCount", { data: { data: { unreadCount: 2 } } }],
    ["data.count", { data: { count: 2 } }],
    ["data.unreadCount", { data: { unreadCount: 2 } }],
  ])("shows the unread dot when the count is in %s", async (_label, payload) => {
    servicesMock.getUnreadNotificationCount.mockResolvedValue({ success: true, ...payload });
    await renderHeader();
    await waitFor(() => expect(hasUnreadDot()).toBe(true));
  });

  it("hides the unread dot when the count is zero", async () => {
    servicesMock.getUnreadNotificationCount.mockResolvedValue({ success: true, data: {} });
    await renderHeader();
    expect(hasUnreadDot()).toBe(false);
  });

  it("logs an unread count failure", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    servicesMock.getUnreadNotificationCount.mockRejectedValue(new Error("fail"));
    await renderHeader();
    await waitFor(() =>
      expect(spy).toHaveBeenCalledWith(
        "Failed to fetch unread notification count:",
        expect.any(Error)
      )
    );
  });

  it("refetches on the notification-updated event and stops after unmount", async () => {
    const { unmount } = await renderHeader();
    expect(servicesMock.getUnreadNotificationCount).toHaveBeenCalledTimes(1);

    act(() => {
      window.dispatchEvent(new Event("notification-updated"));
    });
    await waitFor(() =>
      expect(servicesMock.getUnreadNotificationCount).toHaveBeenCalledTimes(2)
    );

    unmount();
    window.dispatchEvent(new Event("notification-updated"));
    expect(servicesMock.getUnreadNotificationCount).toHaveBeenCalledTimes(2);
  });

  it("opens and closes the notification drawer", async () => {
    const user = userEvent.setup();
    await renderHeader();

    await user.click(bellButton());
    expect(screen.getByTestId("drawer")).toBeInTheDocument();
    await waitFor(() =>
      expect(servicesMock.getUnreadNotificationCount).toHaveBeenCalledTimes(2)
    );

    await user.click(screen.getByText("close-drawer"));
    expect(screen.queryByTestId("drawer")).not.toBeInTheDocument();

    await user.click(bellButton());
    await user.click(bellButton());
    expect(screen.queryByTestId("drawer")).not.toBeInTheDocument();
  });

  /* ── Profile dropdown ── */

  it("shows menu links with the right destinations", async () => {
    const user = userEvent.setup();
    await renderHeader();
    await user.click(profileButton());

    expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute("href", "/student/dashboard");
    expect(screen.getByRole("link", { name: "Your Profile" })).toHaveAttribute("href", "/student/profile");
    expect(screen.getByRole("link", { name: "Settings" })).toHaveAttribute("href", "/candidate/settings");
  });

  it("closes the dropdown after clicking a link", async () => {
    const user = userEvent.setup();
    await renderHeader();
    await user.click(profileButton());
    await user.click(screen.getByRole("link", { name: "Your Profile" }));
    expect(screen.queryByText("Sign Out")).not.toBeInTheDocument();
  });

  it("closes the dropdown from the overlay and the toggle button", async () => {
    const user = userEvent.setup();
    await renderHeader();

    await user.click(profileButton());
    await user.click(screen.getByRole("button", { name: "Close profile menu" }));
    expect(screen.queryByText("Sign Out")).not.toBeInTheDocument();

    await user.click(profileButton());
    expect(screen.getByText("Sign Out")).toBeInTheDocument();
    await user.click(profileButton());
    expect(screen.queryByText("Sign Out")).not.toBeInTheDocument();
  });

  it("opens and closes Contact Us from the menu", async () => {
    const user = userEvent.setup();
    await renderHeader();
    await user.click(profileButton());

    await user.click(screen.getByRole("button", { name: /contact us/i }));
    expect(screen.getByTestId("contact")).toBeInTheDocument();
    expect(screen.queryByText("Sign Out")).not.toBeInTheDocument();

    await user.click(screen.getByText("close-contact"));
    expect(screen.queryByTestId("contact")).not.toBeInTheDocument();
  });

  /* ── Logout ── */

  it("Sign Out opens the logout modal and closes the dropdown", async () => {
    const user = userEvent.setup();
    await renderHeader();
    await user.click(profileButton());

    await user.click(screen.getByRole("button", { name: /sign out/i }));

    expect(logoutMock.openLogoutModal).toHaveBeenCalledTimes(1);
    expect(screen.queryByText("Sign Out")).not.toBeInTheDocument();
  });

  it("links the mobile Hireshala logo to /student/dashboard", async () => {
    await renderHeader({}, "/student/opportunities/internship");
    const logoLink = screen.getByRole("link", { name: /go to candidate dashboard/i });
    expect(logoLink).toHaveAttribute("href", "/student/dashboard");
  });

  it("wires the logout modal cancel and confirm actions", async () => {
    logoutMock.isLogoutModalOpen = true;
    const user = userEvent.setup();
    await renderHeader();

    await user.click(screen.getByText("cancel-logout"));
    expect(logoutMock.closeLogoutModal).toHaveBeenCalledTimes(1);

    await user.click(screen.getByText("confirm-logout"));
    expect(logoutMock.handleSignOut).toHaveBeenCalledTimes(1);
  });
});