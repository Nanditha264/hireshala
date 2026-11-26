import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import StudentPostLoginDashboard from "./Dashboard";

/* ───────────── Mocks ───────────── */

const mockOutletContext = vi.fn();
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useOutletContext: () => mockOutletContext(),
  };
});

vi.mock("../../../hooks/useTokenValidation", () => ({
  useTokenValidation: vi.fn(),
}));

vi.mock("./component/ProfileCompletionCard", () => ({
  default: ({ percentage }) => (
    <div data-testid="profile-card">Profile {percentage}</div>
  ),
}));

vi.mock("./component/AnimatedPromoBanner", () => ({
  default: () => <div data-testid="promo-banner">Banner</div>,
}));

vi.mock("../../../components/cards/OpportunityCard/OpportunityCard", () => ({
  default: ({ opportunity, type }) => (
    <div data-testid={`card-${type}`}>{opportunity.title}</div>
  ),
}));

vi.mock("../../../components/cards/OpportunityCard/opportunityUtils", () => ({
  getOpportunityGridConfig: () => ({
    gridCols: "grid-cols-3",
    gridGap: "gap-4",
    cardFix: "card-fix",
  }),
}));

const tokenStorageMock = vi.hoisted(() => ({
  getCandidateFirstName: vi.fn(),
  getUserName: vi.fn(),
}));
vi.mock("../../../utils/helper/tokenStorage", () => ({
  tokenStorage: tokenStorageMock,
}));

const servicesMock = vi.hoisted(() => ({
  getCandidateProfile: vi.fn(),
  getCandidateDashboard: vi.fn(),
}));
vi.mock("../../../services/candidate/candidateServices", () => servicesMock);

const jobsState = vi.hoisted(() => ({ allJobs: [] }));
vi.mock("../../../features/jobs/hooks/useJobs", () => ({
  useJobs: () => jobsState,
}));

const internshipsState = vi.hoisted(() => ({ allInternships: [] }));
vi.mock("../../../features/internships/hooks/useInternships", () => ({
  useInternships: () => internshipsState,
}));

vi.mock("../../../utils/helper/opportunityFormatter", () => ({
  isDeadlineExpired: (item) => item.expired === true,
  isManagedOpportunity: (item) => item.managed === true,
}));

/* ───────────── Helpers ───────────── */

const renderDashboard = () =>
  render(
    <MemoryRouter>
      <StudentPostLoginDashboard />
    </MemoryRouter>
  );

const ONE_MONTH_MS = 30 * 24 * 60 * 60 * 1000;

describe("StudentPostLoginDashboard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    mockOutletContext.mockReturnValue({ isSidebarOpen: true });
    tokenStorageMock.getCandidateFirstName.mockReturnValue("");
    tokenStorageMock.getUserName.mockReturnValue("");
    servicesMock.getCandidateDashboard.mockResolvedValue({ success: false });
    servicesMock.getCandidateProfile.mockResolvedValue({ success: false });
    jobsState.allJobs = [];
    internshipsState.allInternships = [];
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  /* ── Greeting / name ── */

  it("shows fallback name 'Candidate' when no name is available", async () => {
    renderDashboard();
    expect(screen.getByText(/Welcome back, Candidate/)).toBeInTheDocument();
    await waitFor(() => expect(servicesMock.getCandidateProfile).toHaveBeenCalled());
  });

  it("uses first name from tokenStorage.getCandidateFirstName", async () => {
    tokenStorageMock.getCandidateFirstName.mockReturnValue("Asha");
    renderDashboard();
    expect(screen.getByText(/Welcome back, Asha/)).toBeInTheDocument();
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
  });

  it("uses first word of stored user name when no candidate first name", async () => {
    tokenStorageMock.getUserName.mockReturnValue("Ravi Kumar");
    renderDashboard();
    expect(screen.getByText(/Welcome back, Ravi/)).toBeInTheDocument();
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
  });

  it("handles tokenStorage helpers not being functions", async () => {
    tokenStorageMock.getCandidateFirstName = undefined;
    tokenStorageMock.getUserName = undefined;
    renderDashboard();
    expect(screen.getByText(/Welcome back, Candidate/)).toBeInTheDocument();
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
    tokenStorageMock.getCandidateFirstName = vi.fn().mockReturnValue("");
    tokenStorageMock.getUserName = vi.fn().mockReturnValue("");
  });

  it("updates first name from profile response", async () => {
    servicesMock.getCandidateProfile.mockResolvedValue({
      success: true,
      data: { data: { firstName: "Priya" } },
    });
    renderDashboard();
    expect(await screen.findByText(/Welcome back, Priya/)).toBeInTheDocument();
  });

  it("updates first name from dashboard response", async () => {
    servicesMock.getCandidateDashboard.mockResolvedValue({
      success: true,
      data: { firstName: "Neha", profileCompleted: false },
    });
    renderDashboard();
    expect(await screen.findByText(/Welcome back, Neha/)).toBeInTheDocument();
  });

  it("updates first name from profile.userId.firstName", async () => {
    servicesMock.getCandidateProfile.mockResolvedValue({
      success: true,
      data: { userId: { firstName: "Karan" } },
    });
    renderDashboard();
    expect(await screen.findByText(/Welcome back, Karan/)).toBeInTheDocument();
  });

  /* ── Static sections ── */

  it("renders promo banner and all three section headings", async () => {
    renderDashboard();
    expect(screen.getByTestId("promo-banner")).toBeInTheDocument();
    expect(screen.getByText("Internships for you")).toBeInTheDocument();
    expect(screen.getByText("Jobs for you")).toBeInTheDocument();
    expect(screen.getByText("Premium Opportunities for you")).toBeInTheDocument();
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
  });

  it("renders correct View All links", async () => {
    renderDashboard();
    const links = screen.getAllByText("View All").map((el) => el.closest("a"));
    expect(links[0]).toHaveAttribute("href", "/student/opportunities/internships");
    expect(links[1]).toHaveAttribute("href", "/student/opportunities/job-openings");
    expect(links[2]).toHaveAttribute("href", "/student/premium-opportunities");
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
  });

  /* ── Empty states ── */

  it("shows empty state for internships, jobs and opportunities", async () => {
    renderDashboard();
    expect(screen.getByText(/No internships available right now/)).toBeInTheDocument();
    expect(screen.getByText(/No jobs available right now/)).toBeInTheDocument();
    expect(screen.getByText(/No opportunities available right now/)).toBeInTheDocument();
    expect(screen.getByText(/Explore all internships/)).toBeInTheDocument();
    expect(screen.getByText(/Explore all jobs/)).toBeInTheDocument();
    expect(screen.getByText(/Explore all opportunities/)).toBeInTheDocument();
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
  });

  it("treats non-array hook data as empty", async () => {
    jobsState.allJobs = null;
    internshipsState.allInternships = undefined;
    renderDashboard();
    expect(screen.getByText(/No jobs available right now/)).toBeInTheDocument();
    expect(screen.getByText(/No internships available right now/)).toBeInTheDocument();
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
  });

  /* ── Opportunity filtering and rendering ── */

  it("filters expired and managed items into correct sections", async () => {
    internshipsState.allInternships = [
      { id: 1, title: "Intern A" },
      { id: 2, title: "Intern Expired", expired: true },
      { id: 3, title: "Intern Managed", managed: true },
    ];
    jobsState.allJobs = [
      { _id: "j1", title: "Job A" },
      { slug: "j2", title: "Job Expired", expired: true },
      { title: "Job Managed", managed: true },
    ];
    renderDashboard();

   const uniqueText = (testId) => [
  ...new Set(screen.getAllByTestId(testId).map((n) => n.textContent)),
];

expect(uniqueText("card-internship")).toEqual(["Intern A"]);
expect(uniqueText("card-job")).toEqual(["Job A"]);


    const managed = screen.getAllByTestId("card-managed").map((n) => n.textContent);
    expect(managed).toEqual(expect.arrayContaining(["Intern Managed", "Job Managed"]));
    expect(screen.queryByText("Intern Expired")).not.toBeInTheDocument();
    expect(screen.queryByText("Job Expired")).not.toBeInTheDocument();
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
  });

  it("renders items without id fields using index fallback keys", async () => {
    internshipsState.allInternships = [{ title: "No Id" }, { title: "No Id 2" }];
    renderDashboard();
    expect(screen.getAllByText("No Id").length).toBeGreaterThan(0);
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
  });

  it("limits desktop cards to 3 when sidebar is open (mobile shows up to 4)", async () => {
    mockOutletContext.mockReturnValue({ isSidebarOpen: true });
    internshipsState.allInternships = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      title: `Intern ${i}`,
    }));
    renderDashboard();
    // 4 mobile + 3 desktop
    expect(screen.getAllByTestId("card-internship")).toHaveLength(7);
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
  });

  it("limits desktop cards to 4 when sidebar is collapsed", async () => {
    mockOutletContext.mockReturnValue({ isSidebarOpen: false });
    internshipsState.allInternships = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      title: `Intern ${i}`,
    }));
    renderDashboard();
    // 4 mobile + 4 desktop
    expect(screen.getAllByTestId("card-internship")).toHaveLength(8);
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
  });

  it("defaults sidebar to open when outlet context is missing", async () => {
    mockOutletContext.mockReturnValue(undefined);
    internshipsState.allInternships = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      title: `Intern ${i}`,
    }));
    renderDashboard();
    expect(screen.getAllByTestId("card-internship")).toHaveLength(7);
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
  });

  /* ── Profile completion percentage ── */

  it("takes completion percentage from dashboard.profileCompletionPercentage", async () => {
    servicesMock.getCandidateDashboard.mockResolvedValue({
      success: true,
      data: { data: { profileCompleted: true, profileCompletionPercentage: 85 } },
    });
    renderDashboard();
    expect(await screen.findByText("Profile 85")).toBeInTheDocument();
  });

  it("falls back to dashboard.completionPercentage", async () => {
    servicesMock.getCandidateDashboard.mockResolvedValue({
      success: true,
      data: { profileCompleted: true, completionPercentage: 70 },
    });
    renderDashboard();
    expect(await screen.findByText("Profile 70")).toBeInTheDocument();
  });

  it("falls back to dashboard.percentage", async () => {
    servicesMock.getCandidateDashboard.mockResolvedValue({
      success: true,
      data: { profileCompleted: true, percentage: 60 },
    });
    renderDashboard();
    expect(await screen.findByText("Profile 60")).toBeInTheDocument();
  });

  it("falls back to profile percentages", async () => {
    servicesMock.getCandidateProfile.mockResolvedValue({
      success: true,
      data: { profileCompletionPercentage: 40 },
    });
    servicesMock.getCandidateDashboard.mockResolvedValue({
      success: true,
      data: { profileCompleted: true },
    });
    renderDashboard();
    expect(await screen.findByText("Profile 40")).toBeInTheDocument();
  });

  it("falls back to profile.completionPercentage", async () => {
    servicesMock.getCandidateProfile.mockResolvedValue({
      success: true,
      data: { completionPercentage: 30 },
    });
    servicesMock.getCandidateDashboard.mockResolvedValue({
      success: true,
      data: { profileCompleted: true },
    });
    renderDashboard();
    expect(await screen.findByText("Profile 30")).toBeInTheDocument();
  });

  it("coerces invalid percentage to 0", async () => {
    servicesMock.getCandidateDashboard.mockResolvedValue({
      success: true,
      data: { profileCompleted: true, profileCompletionPercentage: "abc" },
    });
    renderDashboard();
    expect(await screen.findByText("Profile 0")).toBeInTheDocument();
  });

  /* ── Profile card visibility (localStorage logic) ── */

  it("hides the profile card while profile is incomplete and clears saved timestamp", async () => {
    localStorage.setItem("profileCompletedAt", "123");
    servicesMock.getCandidateDashboard.mockResolvedValue({
      success: true,
      data: { profileCompleted: false },
    });
    renderDashboard();
    await waitFor(() =>
      expect(localStorage.getItem("profileCompletedAt")).toBeNull()
    );
    expect(screen.queryByTestId("profile-card")).not.toBeInTheDocument();
  });

  it("stores completion timestamp and shows bottom card on first completion", async () => {
    servicesMock.getCandidateDashboard.mockResolvedValue({
      success: true,
      data: { profileCompleted: true, profileCompletionPercentage: 100 },
    });
    renderDashboard();
    expect(await screen.findByTestId("profile-card")).toBeInTheDocument();
    expect(localStorage.getItem("profileCompletedAt")).not.toBeNull();
  });

  it("shows bottom card when completed less than a month ago", async () => {
    localStorage.setItem("profileCompletedAt", String(Date.now() - 1000));
    servicesMock.getCandidateDashboard.mockResolvedValue({
      success: true,
      data: { profileCompleted: true },
    });
    renderDashboard();
    expect(await screen.findByTestId("profile-card")).toBeInTheDocument();
  });

  it("hides bottom card when completed more than a month ago", async () => {
    localStorage.setItem(
      "profileCompletedAt",
      String(Date.now() - ONE_MONTH_MS - 1000)
    );
    servicesMock.getCandidateDashboard.mockResolvedValue({
      success: true,
      data: { profileCompleted: true },
    });
    renderDashboard();
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
    await waitFor(() =>
      expect(screen.queryByTestId("profile-card")).not.toBeInTheDocument()
    );
  });

  it("does not crash when localStorage throws", async () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    servicesMock.getCandidateDashboard.mockResolvedValue({
      success: true,
      data: { profileCompleted: true },
    });
    renderDashboard();
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
    expect(await screen.findByTestId("profile-card")).toBeInTheDocument();
  });

  /* ── Error handling ── */

  it("logs an error when fetching progress throws", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    servicesMock.getCandidateDashboard.mockImplementation(() => {
      throw new Error("sync failure");
    });
    renderDashboard();
    await waitFor(() =>
      expect(errorSpy).toHaveBeenCalledWith(
        "Failed to fetch profile completion:",
        expect.any(Error)
      )
    );
  });

  it("handles rejected API calls gracefully", async () => {
    servicesMock.getCandidateDashboard.mockRejectedValue(new Error("fail"));
    servicesMock.getCandidateProfile.mockRejectedValue(new Error("fail"));
    renderDashboard();
    await waitFor(() => expect(servicesMock.getCandidateDashboard).toHaveBeenCalled());
    expect(screen.getByText(/Welcome back, Candidate/)).toBeInTheDocument();
    expect(screen.queryByTestId("profile-card")).not.toBeInTheDocument();
  });
});
