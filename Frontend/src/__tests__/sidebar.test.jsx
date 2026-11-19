import "@testing-library/jest-dom/vitest";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

vi.mock("../utils/helper/tokenStorage", () => ({
  tokenStorage: { getCandidateUniqueId: vi.fn(() => "HS-123") },
}));
vi.mock("../components/ProgramDisabledModal", () => ({ default: () => null }));

import { tokenStorage } from "../utils/helper/tokenStorage";
import PostLoginSidebar from "../pages/Candidate/Dashboard/component/PostLoginSidebar";

Object.defineProperty(navigator, "clipboard", { value: { writeText: vi.fn() }, configurable: true });

describe("PostLoginSidebar", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    window.innerWidth = 1024;
  });

  it("renders navigation, active state, premium section and student id", () => {
    render(
      <MemoryRouter initialEntries={["/student/go-premium/internship-program"]}>
        <PostLoginSidebar isOpen />
      </MemoryRouter>
    );
    expect(screen.getByRole("link", { name: /dashboard/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /premium opportunities/i })).toBeInTheDocument();
    expect(screen.getByText("Premium Program")).toBeInTheDocument();
    expect(screen.getByText("HS-123")).toBeInTheDocument();
    const internshipProgramLink = screen.getByRole("link", { name: /internship program/i });
    expect(internshipProgramLink).toBeInTheDocument();
    expect(internshipProgramLink.className).toContain("text-[#FACC15]");

    // The regular "Internships" nav link should not be active when on "Internship Program"
    const internshipsLink = screen.getByRole("link", { name: /^internships$/i });
    expect(internshipsLink.className).not.toContain("bg-white/20");
  });

  it("checks internshipEnrollment fallback from localStorage", () => {
    localStorage.removeItem("internshipProgramEnrolled");
    localStorage.setItem("internshipEnrollment", "true");
    render(
      <MemoryRouter initialEntries={["/student/go-premium/internship-program"]}>
        <PostLoginSidebar isOpen />
      </MemoryRouter>
    );
    expect(screen.getByRole("link", { name: /internship program/i })).toHaveAttribute(
      "href",
      "/student/go-premium/internship-program/enrolled"
    );
  });

  it("supports internal toggle, custom toggle event and clipboard copy", () => {
    render(
      <MemoryRouter initialEntries={["/student/dashboard"]}>
        <PostLoginSidebar />
      </MemoryRouter>
    );

    // Initially collapsed.
    expect(screen.queryByText("Premium Program")).not.toBeInTheDocument();

    // Trigger the custom sidebar toggle inside act().
    act(() => {
      window.dispatchEvent(new Event("toggle-sidebar"));
    });

    // Copy Student ID from the expanded sidebar.
    fireEvent.click(screen.getByTitle("Copy Student ID"));

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("HS-123");
  });

  it("calls the provided onToggle callback and closes on mobile nav click", () => {
    const onToggle = vi.fn();
    window.innerWidth = 500;
    render(
      <MemoryRouter initialEntries={["/student/applications"]}>
        <PostLoginSidebar isOpen onToggle={onToggle} />
      </MemoryRouter>
    );
    fireEvent.click(screen.getByRole("link", { name: /applications/i }));
    expect(onToggle).toHaveBeenCalled();
  });
});
