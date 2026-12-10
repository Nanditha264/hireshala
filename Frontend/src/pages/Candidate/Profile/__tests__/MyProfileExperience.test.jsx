import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

const mockGetCandidateProfile = vi.fn();
const mockUpdateCandidateExperience = vi.fn();

vi.mock("../../../../services/candidate/candidateServices", () => ({
  getCandidateProfile: (...args) => mockGetCandidateProfile(...args),
  updateCandidateExperience: (...args) => mockUpdateCandidateExperience(...args),
}));

vi.mock("../../Onboarding/Components/Header", () => ({
  default: () => <div data-testid="onboarding-header" />,
}));

vi.mock("../../Onboarding/Components/Stepper", () => ({
  default: () => <div data-testid="onboarding-stepper" />,
}));

vi.mock("../../Onboarding/hooks/useProfilePercentage", () => ({
  useProfilePercentage: () => ({
    percentage: 60,
    setPercentage: vi.fn(),
    isLoading: false,
  }),
}));

vi.mock("react-hot-toast", () => ({
  default: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }),
}));

import MyProfile from "../MyProfile";
import WorkExperience from "../../Onboarding/steps/WorkExperience";

describe("Student Profile & WorkExperience synchronization", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it("displays updated workingExperience in MyProfile even when no timeline entries are added", async () => {
    mockGetCandidateProfile.mockResolvedValue({
      success: true,
      data: {
        data: {
          firstName: "Riya",
          lastName: "Patel",
          email: "riya@example.com",
          personal: {},
          experience: {
            workingExperience: "2 years",
            totalExperience: "2 years",
            hasInternshipExperience: false,
            internshipExperiences: [],
            hasFullTimeExperience: false,
            fullTimeExperiences: [],
          },
        },
      },
    });

    render(
      <MemoryRouter>
        <MyProfile />
      </MemoryRouter>,
    );

    expect(await screen.findByText("Total / Working Experience")).toBeInTheDocument();
    expect(screen.getByText("2 years")).toBeInTheDocument();
    expect(screen.getByText("No experience entries added")).toBeInTheDocument();
    expect(screen.queryByText("Fresher (No Prior Experience)")).not.toBeInTheDocument();
  });

  it("commits pending full-time experience entry on Save & Continue and returns to /student/profile", async () => {
    mockGetCandidateProfile.mockResolvedValue({
      success: true,
      data: {
        data: {
          experience: {
            workingExperience: "1 year",
            totalExperience: "1 year",
            hasInternshipExperience: false,
            internshipExperiences: [],
            hasFullTimeExperience: false,
            fullTimeExperiences: [],
          },
        },
      },
    });
    mockUpdateCandidateExperience.mockResolvedValue({
      success: true,
      data: { profileCompletionPercentage: 80 },
    });

    render(
      <MemoryRouter
        initialEntries={[{ pathname: "/work-experience", state: { from: "/profile" } }]}
      >
        <Routes>
          <Route path="/work-experience" element={<WorkExperience />} />
          <Route path="/student/profile" element={<div>Student Profile Page</div>} />
        </Routes>
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText("1 year")).toBeInTheDocument();
    });

    // Change Working Experience from 1 year to 2 years
    fireEvent.click(screen.getByRole("button", { name: /working experience/i }));
    fireEvent.click(screen.getByRole("option", { name: "2 years" }));

    // Select Yes for Full-Time Work Experience and type entry without clicking "+ Add Experience"
    const fulltimeRadios = document.querySelectorAll('input[name="fulltime"]');
    fireEvent.click(fulltimeRadios[0]);

    fireEvent.change(screen.getByLabelText("Company / Organization Name"), {
      target: { value: "Acme Corp" },
    });
    fireEvent.change(screen.getByLabelText("Your Role / Job Title"), {
      target: { value: "Software Engineer" },
    });
    fireEvent.click(screen.getAllByRole("button", { name: "Select date" })[0]);
    fireEvent.click(screen.getByRole("button", { name: "1" }));
    fireEvent.click(screen.getByLabelText("Currently Working"));

    fireEvent.click(screen.getByRole("button", { name: /save & continue/i }));

    await waitFor(() => {
      expect(mockUpdateCandidateExperience).toHaveBeenCalledWith({
        workingExperience: "2 years",
        totalExperience: "2 years",
        hasInternshipExperience: false,
        internshipExperiences: [],
        hasFullTimeExperience: true,
        fullTimeExperiences: [
          {
            companyName: "Acme Corp",
            jobTitle: "Software Engineer",
            startDate: expect.stringMatching(/^\d{4}-\d{2}-01$/),
            currentlyWorking: true,
          },
        ],
      });
    });

    expect(await screen.findByText("Student Profile Page")).toBeInTheDocument();
  });
});
