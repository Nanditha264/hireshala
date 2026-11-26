import "@testing-library/jest-dom/vitest";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const hookMock = vi.fn();
vi.mock("../hooks/useProgramPricing", () => ({ default: () => hookMock() }));
vi.mock("../services/candidate/careerGuidanceApi", () => ({
  getCareerDashboardData: vi.fn(),
}));
vi.mock("../utils/api", () => ({ default: { get: vi.fn() } }));
vi.mock("../components/ProgramDisabledModal", () => ({
  default: ({ isOpen, programName, message, onClose }) => isOpen ? (
    <div data-testid="disabled-modal"><span>{programName}</span><span>{message}</span><button onClick={onClose}>close</button></div>
  ) : null,
}));

import HireShalaServices from "../pages/Candidate/Applications/components/HireShalaServices";
import { getCareerDashboardData } from "../services/candidate/careerGuidanceApi";
import apiClient from "../utils/api";

const renderPage = () => render(<MemoryRouter><HireShalaServices /></MemoryRouter>);

describe("HireShalaServices", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, "error").mockImplementation(() => {});
    localStorage.removeItem("careerSupportEnrolled");
    getCareerDashboardData.mockResolvedValue({
      success: true,
      data: { data: { plan: null } },
    });
    apiClient.get.mockResolvedValue({ data: { data: { alreadyPaid: false } } });
  });

  it("renders fallback pricing when program data is missing", () => {
    hookMock.mockReturnValue({ internshipProgram: null, corporateLaunchpad: null });
    renderPage();
    expect(screen.getByText("₹10,000 Program Service Charge")).toBeInTheDocument();
    expect(screen.getByText("₹1,20,000 · 12 Months")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /explore/i })).toHaveLength(2);
  });

  it("renders API pricing and opens the disabled notice for inactive programs", () => {
    hookMock.mockReturnValue({
      internshipProgram: { name: "Internship Plus", price: 15000, description: "Custom internship", isActive: false, disabledDescription: "Internship paused" },
      corporateLaunchpad: { name: "Launchpad Pro", price: 90000, programDuration: 18, description: "Custom launchpad", isActive: false, disabledDescription: "Launchpad paused" },
    });
    renderPage();
    expect(screen.getByText("Internship Plus")).toBeInTheDocument();
    expect(screen.getByText("₹15,000 Program Service Charge")).toBeInTheDocument();
    expect(screen.getByText("₹90,000 · 18 Months")).toBeInTheDocument();

    const noticeLinks = screen.getAllByRole("link", { name: /notice/i });
    fireEvent.click(noticeLinks[0]);
    expect(screen.getByTestId("disabled-modal")).toHaveTextContent("Internship paused");
    fireEvent.click(screen.getByRole("button", { name: "close" }));
    expect(screen.queryByTestId("disabled-modal")).not.toBeInTheDocument();
    fireEvent.click(noticeLinks[1]);
    expect(screen.getByTestId("disabled-modal")).toHaveTextContent("Launchpad paused");
  });

  it("shows the active Career Support plan returned by the dashboard API", async () => {
    getCareerDashboardData.mockResolvedValue({
      success: true,
      data: { data: { plan: { isActive: true, amount: "₹349" } } },
    });
    hookMock.mockReturnValue({ internshipProgram: null, corporateLaunchpad: null });
    renderPage();
    await waitFor(() => {
      expect(screen.getByText("Enrolled")).toBeInTheDocument();
      expect(screen.getByText("₹349 · Active Plan")).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /dashboard/i })).toBeInTheDocument();
    });
  });

  it("uses active internship enrollment and available Career Support pricing", async () => {
    apiClient.get.mockResolvedValue({ data: { data: { alreadyPaid: true } } });
    hookMock.mockReturnValue({
      internshipProgram: { name: "Internship Plus", price: 15000 },
      corporateLaunchpad: null,
      careerSupport: {
        plans: {
          available: { price: 800, isAvailable: true },
          unavailable: { price: 300, isAvailable: false },
          invalid: { price: "not-a-price", isAvailable: true },
        },
      },
    });
    renderPage();

    await waitFor(() => {
      expect(screen.getByText("Active Enrollment")).toBeInTheDocument();
      expect(screen.getByText("Starting at ₹800")).toBeInTheDocument();
    });
    expect(screen.getByRole("link", { name: /dashboard/i })).toHaveAttribute(
      "href",
      "/student/go-premium/internship-program/enrolled",
    );
    expect(localStorage.getItem("internshipProgramEnrolled")).toBe("true");
  });

  it("handles failed enrollment checks without falsely showing an active plan", async () => {
    getCareerDashboardData.mockRejectedValue(new Error("offline"));
    apiClient.get.mockRejectedValue(new Error("offline"));
    renderPage();

    await waitFor(() => {
      expect(console.error).toHaveBeenCalledWith(
        "Could not verify Career Support enrollment:",
        expect.any(Error),
      );
      expect(console.error).toHaveBeenCalledWith(
        "Could not verify internship enrollment:",
        expect.any(Error),
      );
    });
    expect(screen.getAllByText("Not Enrolled")).toHaveLength(2);
  });
});
