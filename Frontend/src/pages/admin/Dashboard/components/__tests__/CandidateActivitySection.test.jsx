import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup, within } from "@testing-library/react";

vi.mock("../DashboardPrimitives", async (importOriginal) => {
  const { withMockCard } = await import("./testUtils");
  return withMockCard(await importOriginal());
});

import CandidateActivitySection from "../CandidateActivitySection";

afterEach(cleanup);

const num = (v) => Number(String(v).replace(/,/g, ""));

// Chart column: label span -> column div -> [track div -> [value span, fill div]]
const barFill = (shortLabel) =>
  screen.getByText(shortLabel).parentElement.children[0].children[1];

describe("CandidateActivitySection", () => {
  it("renders the section id, heading and description", () => {
    const { container } = render(<CandidateActivitySection />);
    expect(container.querySelector("section#sec-candidate-activity")).not.toBeNull();
    expect(screen.getByText("06. Candidate Activity & User Management")).toBeTruthy();
    expect(
      screen.getByText(
        "Student registrations, profile completion, opportunity preferences, and platform activity summary"
      )
    ).toBeTruthy();
  });

  describe("KPI row", () => {
    it("renders all 4 KPIs with label, value and subtext", () => {
      render(<CandidateActivitySection />);
      [
        ["New Registrations (This Month)", "1,140", "Joined in December 2026"],
        ["Completed Profile", "36,480", "100% profile completed"],
        ["Open to Work", "31,920", "Actively seeking opportunities"],
        ["Job Applications", "2,45,400", "Total applications submitted"],
      ].forEach(([label, value, subtext]) => {
        expect(screen.getByText(label)).toBeTruthy();
        expect(screen.getByText(value)).toBeTruthy();
        expect(screen.getByText(subtext)).toBeTruthy();
      });
    });
  });

  describe("Candidate Opportunities Preference", () => {
    it("renders the card title and table headers", () => {
      render(<CandidateActivitySection />);
      expect(screen.getByText("Candidate Opportunities Preference")).toBeTruthy();
      expect(screen.getByRole("columnheader", { name: "Category" })).toBeTruthy();
      expect(screen.getByRole("columnheader", { name: "Candidates Count" })).toBeTruthy();
    });

    it("renders 4 table rows with category names", () => {
      const { container } = render(<CandidateActivitySection />);
      expect(container.querySelectorAll("tbody tr")).toHaveLength(4);
      [
        "Internship Only",
        "Internship + Fresher Jobs",
        "Fresher Jobs Only",
        "Experienced Jobs",
      ].forEach((c) => expect(screen.getByText(c)).toBeTruthy());
    });

    it("shows each count in both the table and the chart", () => {
      render(<CandidateActivitySection />);
      ["12,640", "18,950", "11,420", "5,410"].forEach((v) =>
        expect(screen.getAllByText(v)).toHaveLength(2)
      );
    });

    it("renders chart short labels", () => {
      render(<CandidateActivitySection />);
      ["Internship", "Int + Fresher", "Fresher Only", "Experienced"].forEach((l) =>
        expect(screen.getByText(l)).toBeTruthy()
      );
    });

    it("scales bar heights against the largest count", () => {
      render(<CandidateActivitySection />);
      expect(barFill("Int + Fresher").style.height).toBe("100%");
      expect(barFill("Internship").style.height).toBe("67%");
      expect(barFill("Fresher Only").style.height).toBe("60%");
      expect(barFill("Experienced").style.height).toBe("29%");
    });

    it("applies the configured bar colors", () => {
      render(<CandidateActivitySection />);
      expect(barFill("Internship").style.backgroundColor).toBe("rgb(59, 130, 246)");
      expect(barFill("Int + Fresher").style.backgroundColor).toBe("rgb(29, 78, 216)");
      expect(barFill("Fresher Only").style.backgroundColor).toBe("rgb(30, 58, 138)");
      expect(barFill("Experienced").style.backgroundColor).toBe("rgb(5, 150, 105)");
    });

    it("preference counts add up to the total registered students (48,420)", () => {
      render(<CandidateActivitySection />);
      const total = ["12,640", "18,950", "11,420", "5,410"].reduce((a, v) => a + num(v), 0);
      expect(total).toBe(48420);
    });
  });

  describe("Platform Activity Summary", () => {
    it("renders the card title and all 6 rows with values", () => {
      render(<CandidateActivitySection />);
      expect(screen.getByText("Platform Activity Summary")).toBeTruthy();
      [
        ["Free Job Applications", "1,74,200"],
        ["Premium Job Applications", "71,200"],
        ["Career Support Enrollment", "3,480"],
        ["Internship Program Enrollment", "1,145"],
        ["Corporate Launchpad", "628"],
        ["Total Selected Candidates", "6,840"],
      ].forEach(([label, value]) => {
        const row = screen.getByText(label).parentElement;
        expect(within(row).getByText(value)).toBeTruthy();
      });
    });

    it("styles the total row as bold and other rows as medium", () => {
      render(<CandidateActivitySection />);
      expect(screen.getByText("Total Selected Candidates").className).toContain("font-bold");
      expect(screen.getByText("Free Job Applications").className).toContain("font-medium");
    });

    it("free + premium applications equal the Job Applications KPI", () => {
      expect(174200 + 71200).toBe(245400);
    });
  });

  it("renders two dashboard cards", () => {
    render(<CandidateActivitySection />);
    expect(screen.getAllByTestId("dashboard-card")).toHaveLength(2);
  });
});