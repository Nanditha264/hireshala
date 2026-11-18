import "@testing-library/jest-dom/vitest";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const hookMock = vi.fn();
vi.mock("../hooks/useProgramPricing", () => ({ default: () => hookMock() }));
vi.mock("../components/ProgramDisabledModal", () => ({
  default: ({ isOpen, programName, message, onClose }) => isOpen ? (
    <div data-testid="disabled-modal"><span>{programName}</span><span>{message}</span><button onClick={onClose}>close</button></div>
  ) : null,
}));

import HireShalaServices from "../pages/Candidate/Applications/components/HireShalaServices";

const renderPage = () => render(<MemoryRouter><HireShalaServices /></MemoryRouter>);

describe("HireShalaServices", () => {
  beforeEach(() => vi.clearAllMocks());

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
      corporateLaunchpad: { name: "Launchpad Pro", price: 90000, programDuration: 18, description: "Custom launchpad", isActive: true },
    });
    renderPage();
    expect(screen.getByText("Internship Plus")).toBeInTheDocument();
    expect(screen.getByText("₹15,000 Program Service Charge")).toBeInTheDocument();
    expect(screen.getByText("₹90,000 · 18 Months")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("link", { name: /notice/i }));
    expect(screen.getByTestId("disabled-modal")).toHaveTextContent("Internship paused");
    fireEvent.click(screen.getByRole("button", { name: "close" }));
    expect(screen.queryByTestId("disabled-modal")).not.toBeInTheDocument();
  });

  it("shows Enrolled badge and Active Plan when candidate is enrolled in Career Support", () => {
    localStorage.setItem("careerSupportEnrolled", "true");
    hookMock.mockReturnValue({ internshipProgram: null, corporateLaunchpad: null });
    renderPage();
    expect(screen.getByText("Enrolled")).toBeInTheDocument();
    expect(screen.getByText(/Active Plan/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /dashboard/i })).toBeInTheDocument();
    localStorage.removeItem("careerSupportEnrolled");
  });
});
