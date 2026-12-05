// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";

vi.mock("../DashboardPrimitives", async (importOriginal) => {
  const { withMockCard } = await import("./testUtils");
  return withMockCard(await importOriginal());
});
// TODO: change the path if your component file is named differently
import LiveVacanciesSection from "../LiveVacanciesSection";

afterEach(cleanup);

const BAR_LABELS = ["Full-Time", "Internship", "Fresher", "Experienced", "Premium"];

// The fill div sits inside the track div, which is the 2nd child of the bar column.
const barFillHeight = (label) =>
  screen.getByText(label).parentElement.children[1].firstChild.style.height;

// Work mode: label span -> row header div -> row wrapper -> progress bar fill.
const modeBarWidth = (mode) =>
  screen.getByText(mode).parentElement.parentElement.querySelector("[style]").style.width;

describe("LiveVacanciesSection", () => {
  it("renders the section with its id, heading and description", () => {
    const { container } = render(<LiveVacanciesSection />);
    expect(container.querySelector("section#sec-live-vacancies")).not.toBeNull();
    expect(screen.getByText("05. Live Vacancies on Hireshala")).toBeTruthy();
    expect(
      screen.getByText("Open seat counts by experience level, vacancy type, and work mode")
    ).toBeTruthy();
  });

  describe("KPI row", () => {
    it("renders all 6 KPI labels", () => {
      render(<LiveVacanciesSection />);
      [
        "Total Live Vacancies",
        "Full-Time Vacancies",
        "Internship Vacancies",
        "Freshers Vacancies",
        "Experienced Vacancies",
        "Premium Opps Vacancies",
      ].forEach((label) => expect(screen.getByText(label)).toBeTruthy());
    });

    it("renders the total live vacancies value", () => {
      render(<LiveVacanciesSection />);
      expect(screen.getByText("4,680")).toBeTruthy();
    });

    it("shows each KPI value (also repeated in the bar chart)", () => {
      render(<LiveVacanciesSection />);
      ["3,110", "1,570", "2,140", "970", "645"].forEach((v) =>
        expect(screen.getAllByText(v)).toHaveLength(2)
      );
    });

    it("KPI numbers are consistent: full-time + internship = total, fresher + experienced = full-time", () => {
      render(<LiveVacanciesSection />);
      expect(screen.getAllByText("3,110")).toHaveLength(2);
      expect(screen.getAllByText("2,140")).toHaveLength(2);
      expect(screen.getAllByText("970")).toHaveLength(2);
    });
  });

  describe("Vacancy Type Distribution", () => {
    it("renders the card title and subtitle", () => {
      render(<LiveVacanciesSection />);
      expect(screen.getByText("Vacancy Type Distribution")).toBeTruthy();
      expect(
        screen.getByText("Full-Time, Internship, Fresher, Experienced & Premium Opportunities")
      ).toBeTruthy();
    });

    it("renders a bar for each of the 5 vacancy types", () => {
      render(<LiveVacanciesSection />);
      BAR_LABELS.forEach((label) => expect(screen.getByText(label)).toBeTruthy());
    });

    it("scales bar heights relative to the largest count (Full-Time = 100%)", () => {
      render(<LiveVacanciesSection />);
      expect(barFillHeight("Full-Time")).toBe("100%");
      expect(barFillHeight("Internship")).toBe("50%");
      expect(barFillHeight("Fresher")).toBe("69%");
      expect(barFillHeight("Experienced")).toBe("31%");
      expect(barFillHeight("Premium")).toBe("21%");
    });

    it("never renders a bar shorter than 10%", () => {
      render(<LiveVacanciesSection />);
      BAR_LABELS.forEach((label) => {
        expect(parseInt(barFillHeight(label), 10)).toBeGreaterThanOrEqual(10);
      });
    });

    it("applies the configured bar colors", () => {
      render(<LiveVacanciesSection />);
      const fill = (label) => screen.getByText(label).parentElement.children[1].firstChild;
      expect(fill("Full-Time").style.backgroundColor).toBe("rgb(28, 41, 78)"); // #1c294e
      expect(fill("Internship").style.backgroundColor).toBe("rgb(9, 127, 76)"); // #097f4c
    });
  });

  describe("Work Mode Vacancy Distribution", () => {
    it("renders the card title and subtitle", () => {
      render(<LiveVacanciesSection />);
      expect(screen.getByText("Work Mode Vacancy Distribution")).toBeTruthy();
      expect(
        screen.getByText("On-site, Remote, and Hybrid open seats across live roles")
      ).toBeTruthy();
    });

    it("renders each mode with its count and percentage", () => {
      render(<LiveVacanciesSection />);
      expect(screen.getByText("On-site")).toBeTruthy();
      expect(screen.getByText("2,430 (51.9%)")).toBeTruthy();
      expect(screen.getByText("Remote")).toBeTruthy();
      expect(screen.getByText("860 (18.4%)")).toBeTruthy();
      expect(screen.getByText("Hybrid")).toBeTruthy();
      expect(screen.getByText("1,390 (29.7%)")).toBeTruthy();
    });

    it("sets progress bar widths from the percent values", () => {
      render(<LiveVacanciesSection />);
      expect(modeBarWidth("On-site")).toBe("51.9%");
      expect(modeBarWidth("Remote")).toBe("18.4%");
      expect(modeBarWidth("Hybrid")).toBe("29.7%");
    });

    it("work mode percentages add up to 100 and counts add up to the total", () => {
      render(<LiveVacanciesSection />);
      const widths = ["On-site", "Remote", "Hybrid"].map((m) => parseFloat(modeBarWidth(m)));
      expect(widths.reduce((a, b) => a + b, 0)).toBeCloseTo(100, 5);

      const countLabels = screen.getAllByText(/^\d[\d,]* \(\d+\.\d+%\)$/);
      const renderedCounts = countLabels.map((label) =>
        Number(label.textContent.split(" ")[0].replaceAll(",", ""))
      );
      expect(renderedCounts.reduce((a, b) => a + b, 0)).toBe(4680);
    });
  });

  it("renders two dashboard cards", () => {
    render(<LiveVacanciesSection />);
    expect(screen.getAllByTestId("dashboard-card")).toHaveLength(2);
  });
});