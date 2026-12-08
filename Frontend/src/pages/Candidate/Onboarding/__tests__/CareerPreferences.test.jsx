import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const { mockNavigate, mockGetCandidateProfile, mockUpdateCandidatePreferences } = vi.hoisted(
  () => ({
    mockNavigate: vi.fn(),
    mockGetCandidateProfile: vi.fn(),
    mockUpdateCandidatePreferences: vi.fn(),
  }),
);

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return { ...actual, useNavigate: () => mockNavigate };
});

vi.mock("../../../../services/candidate/candidateServices", () => ({
  getCandidateProfile: (...args) => mockGetCandidateProfile(...args),
  updateCandidatePreferences: (...args) => mockUpdateCandidatePreferences(...args),
}));

vi.mock("react-hot-toast", () => ({
  default: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }),
}));

import CareerPreferencesEdit from "../steps/CareerPreferences";
import CareerPreferencesView from "../../Profile/components/CareerPreferences";

const buildProfileResponse = (preferences = {}) => ({
  success: true,
  data: {
    data: {
      firstName: "Asha",
      lastName: "Rao",
      profileCompletionPercentage: 80,
      preferences: {
        preferredJobTypes: ["Internship"],
        workMode: "Remote",
        preferredRoles: ["Frontend Developer"],
        preferredDomains: ["Frontend Developer"],
        preferredLocations: ["Pune"],
        skills: ["React", "JavaScript"],
        availabilityToJoin: "Within a Month",
        willingToRelocate: true,
        openToWork: true,
        ...preferences,
      },
    },
  },
});

describe("CareerPreferences Edit & View", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    mockUpdateCandidatePreferences.mockResolvedValue({
      success: true,
      message: "Career preferences updated successfully!",
      data: { profileCompletionPercentage: 100 },
    });
  });

  afterEach(() => {
    cleanup();
  });

  it("populates Availability to Join and Willing to Relocate without displaying Skills in Career Preferences edit form", async () => {
    mockGetCandidateProfile.mockResolvedValue(buildProfileResponse());

    render(
      <MemoryRouter>
        <CareerPreferencesEdit />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText("Within a Month")).toBeInTheDocument();
    });

    expect(screen.queryByLabelText("Skills")).not.toBeInTheDocument();
    expect(screen.queryByText("React")).not.toBeInTheDocument();
    expect(screen.getByRole("radio", { name: "Yes" })).toHaveAttribute("aria-checked", "true");
    expect(screen.getByRole("radio", { name: "No" })).toHaveAttribute("aria-checked", "false");
  });

  it("displays all 4 Availability to Join options including Within 15 Days and persists Within 15 Days", async () => {
    mockGetCandidateProfile.mockResolvedValue(
      buildProfileResponse({
        availabilityToJoin: "Immediate",
        willingToRelocate: false,
      }),
    );

    render(
      <MemoryRouter>
        <CareerPreferencesEdit />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText("Immediate")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Availability to Join/i }));

    const options = screen.getAllByRole("option").map((el) => el.textContent);
    expect(options).toEqual([
      "Immediate",
      "Within 15 Days",
      "Within a Month",
      "2-3 Months",
    ]);

    fireEvent.click(screen.getByRole("option", { name: "Within 15 Days" }));
    fireEvent.click(screen.getByRole("radio", { name: "Yes" }));
    fireEvent.click(screen.getByRole("button", { name: /Save & Continue/i }));

    await waitFor(() => {
      expect(mockUpdateCandidatePreferences).toHaveBeenCalledTimes(1);
    });

    const payload = mockUpdateCandidatePreferences.mock.calls[0][0];
    expect(payload).toEqual({
      preferredJobTypes: ["Internship"],
      workMode: "Remote",
      preferredRoles: ["Frontend Developer"],
      preferredDomains: ["Frontend Developer"],
      preferredLocations: ["Pune"],
      availabilityToJoin: "Within 15 Days",
      willingToRelocate: true,
      openToWork: true,
    });
    expect("skills" in payload).toBe(false);
    expect(mockNavigate).toHaveBeenCalledWith("/resume-upload");
  });

  it("correctly displays Willing to Relocate as No when backend value is false and toggles Yes to No", async () => {
    mockGetCandidateProfile.mockResolvedValue(
      buildProfileResponse({
        availabilityToJoin: "Within 15 Days",
        willingToRelocate: true,
      }),
    );

    render(
      <MemoryRouter>
        <CareerPreferencesEdit />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText("Within 15 Days")).toBeInTheDocument();
      expect(screen.getByRole("radio", { name: "Yes" })).toHaveAttribute("aria-checked", "true");
    });

    fireEvent.click(screen.getByRole("radio", { name: "No" }));
    fireEvent.click(screen.getByRole("button", { name: /Save & Continue/i }));

    await waitFor(() => {
      expect(mockUpdateCandidatePreferences).toHaveBeenCalledTimes(1);
    });

    expect(mockUpdateCandidatePreferences.mock.calls[0][0].willingToRelocate).toBe(false);
  });

  it("handles incomplete profiles without null/undefined issues and overrides stale localStorage values", async () => {
    localStorage.setItem(
      "careerPreferences",
      JSON.stringify({
        data: {
          availabilityToJoin: "2-3 Months",
          willingToRelocate: true,
        },
      }),
    );

    mockGetCandidateProfile.mockResolvedValue({
      success: true,
      data: {
        data: {
          preferences: {
            preferredJobTypes: ["Internship"],
            workMode: "Remote",
            preferredRoles: ["Developer"],
            preferredLocations: ["Pune"],
            availabilityToJoin: null,
            willingToRelocate: null,
          },
        },
      },
    });

    render(
      <MemoryRouter>
        <CareerPreferencesEdit />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByText("Select availability")).toBeInTheDocument();
    });

    expect(screen.getByRole("radio", { name: "Yes" })).toHaveAttribute("aria-checked", "false");
    expect(screen.getByRole("radio", { name: "No" })).toHaveAttribute("aria-checked", "false");

    fireEvent.click(screen.getByRole("button", { name: /Save & Continue/i }));

    await waitFor(() => {
      expect(mockUpdateCandidatePreferences).toHaveBeenCalledTimes(1);
    });

    const payload = mockUpdateCandidatePreferences.mock.calls[0][0];
    expect("availabilityToJoin" in payload).toBe(false);
    expect("willingToRelocate" in payload).toBe(false);
  });

  it("renders Availability to Join (including Within 15 Days) and Willing to Relocate without Skills in CareerPreferences Profile View", () => {
    render(
      <MemoryRouter>
        <CareerPreferencesView
          profileData={{
            preferences: {
              preferredJobTypes: ["Internship"],
              preferredRoles: ["Frontend Developer"],
              preferredLocations: ["Pune"],
              workMode: "Remote",
              skills: ["React", "TypeScript"],
              availabilityToJoin: "Within 15 Days",
              willingToRelocate: false,
              openToWork: true,
            },
          }}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText("Within 15 Days")).toBeInTheDocument();
    expect(screen.getByText("No")).toBeInTheDocument();
    expect(screen.queryByText("Skills")).not.toBeInTheDocument();
    expect(screen.queryByText("React, TypeScript")).not.toBeInTheDocument();
  });
});
