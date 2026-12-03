import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Banner1 from "./Banner1";
import useProgramPricing from "../../../../hooks/useProgramPricing";

vi.mock("../../../../hooks/useProgramPricing", () => ({
  default: vi.fn(),
}));

vi.mock("./BannerCTA", () => ({
  default: ({ to, onClick, label }) => (
    <button data-testid="banner-cta" data-to={to} onClick={onClick}>
      {label}
    </button>
  ),
}));

vi.mock("../../../../components/ProgramDisabledModal", () => ({
  default: ({ isOpen, onClose, programName, message }) =>
    isOpen ? (
      <div data-testid="disabled-modal">
        <span data-testid="modal-name">{programName}</span>
        <span data-testid="modal-message">{message}</span>
        <button onClick={onClose}>close-modal</button>
      </div>
    ) : null,
}));

const setProgram = (corporateLaunchpad) =>
  useProgramPricing.mockReturnValue({ corporateLaunchpad });

describe("Banner1 (Corporate Launchpad)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    setProgram(undefined);
  });

  describe("static content", () => {
    it("renders headings and section titles", () => {
      render(<Banner1 />);
      expect(screen.getByText("CORPORATE")).toBeInTheDocument();
      expect(screen.getByText("LAUNCHPAD")).toBeInTheDocument();
      expect(screen.getByText("Launch Your Career.")).toBeInTheDocument();
      expect(screen.getByText("Make Real Impact.")).toBeInTheDocument();
      expect(screen.getByText("Real Work")).toBeInTheDocument();
      expect(screen.getByText("Real Impact.")).toBeInTheDocument();
      expect(screen.getByText("Program Highlights")).toBeInTheDocument();
    });

    it("renders all four highlight items with icons", () => {
      render(<Banner1 />);
      expect(screen.getByText("Career Accelerator")).toBeInTheDocument();
      expect(screen.getByText("Corporate Environment")).toBeInTheDocument();
      expect(screen.getByText("Exposure")).toBeInTheDocument();
      expect(screen.getByText("Practical Workspace")).toBeInTheDocument();
      expect(screen.getByText("Experience")).toBeInTheDocument();
      expect(screen.getByText("Career Growth &")).toBeInTheDocument();
      expect(screen.getByText("Professional Development")).toBeInTheDocument();

      expect(screen.getByAltText("Corporate Environment")).toBeInTheDocument();
      expect(screen.getByAltText("Practical Workspace")).toBeInTheDocument();
      expect(screen.getByAltText("Career Growth")).toBeInTheDocument();
    });

    it("renders background graphics", () => {
      render(<Banner1 />);
      expect(
        screen.getByAltText("Corporate Launchpad Background Vector")
      ).toBeInTheDocument();
      expect(
        screen.getByAltText("Dark Blue Background Accent")
      ).toBeInTheDocument();
    });

    it("renders the 42-dot decorative grid", () => {
      const { container } = render(<Banner1 />);
      const dots = container.querySelectorAll('span[class*="rounded-full"]');
      expect(dots).toHaveLength(42);
    });
  });

  describe("duration formatting", () => {
    it("falls back to 12-month when no program data exists", () => {
      render(<Banner1 />);
      expect(screen.getByText(/career acceleration journey/)).toHaveTextContent(
        /^A 12-month career acceleration journey/
      );
      expect(screen.getByText("12-month")).toBeInTheDocument();
    });

    it("falls back to 12-month when programDuration is empty", () => {
      setProgram({ programDuration: "" });
      render(<Banner1 />);
      expect(screen.getByText("12-month")).toBeInTheDocument();
    });

    it("keeps duration as-is when it already contains 'month'", () => {
      setProgram({ programDuration: "6 Months" });
      render(<Banner1 />);
      expect(screen.getByText("6 Months")).toBeInTheDocument();
      expect(screen.getByText(/career acceleration journey/)).toHaveTextContent(
        /^A 6 Months career/
      );
    });

    it("appends month suffix when duration is a bare number", () => {
      setProgram({ programDuration: 9 });
      render(<Banner1 />);
      // title uses "9 - Month", description uses "9-month"
      expect(screen.getByText("9 - Month")).toBeInTheDocument();
      expect(screen.getByText(/career acceleration journey/)).toHaveTextContent(
        /^A 9-month career/
      );
    });
  });

  describe("availability", () => {
    it("treats missing program data as available", () => {
      render(<Banner1 />);
      const cta = screen.getByTestId("banner-cta");
      expect(cta).toHaveTextContent("START YOUR JOURNEY");
      expect(cta).toHaveAttribute(
        "data-to",
        "/student/go-premium/corporate-launchpad"
      );
    });

    it("treats isActive undefined as available", () => {
      setProgram({ name: "CL" });
      render(<Banner1 />);
      expect(screen.getByTestId("banner-cta")).toHaveTextContent(
        "START YOUR JOURNEY"
      );
    });

    it("does not open the modal when available and CTA is clicked", () => {
      setProgram({ isActive: true });
      render(<Banner1 />);
      fireEvent.click(screen.getByTestId("banner-cta"));
      expect(screen.queryByTestId("disabled-modal")).not.toBeInTheDocument();
    });

    it("shows 'PROGRAM NOTICE' when program is inactive", () => {
      setProgram({ isActive: false });
      render(<Banner1 />);
      expect(screen.getByTestId("banner-cta")).toHaveTextContent(
        "PROGRAM NOTICE"
      );
    });

    it("opens the modal with program data when inactive CTA is clicked", () => {
      setProgram({
        isActive: false,
        name: "Launchpad 2027",
        disabledDescription: "Closed for maintenance.",
      });
      render(<Banner1 />);
      expect(screen.queryByTestId("disabled-modal")).not.toBeInTheDocument();

      fireEvent.click(screen.getByTestId("banner-cta"));

      expect(screen.getByTestId("disabled-modal")).toBeInTheDocument();
      expect(screen.getByTestId("modal-name")).toHaveTextContent(
        "Launchpad 2027"
      );
      expect(screen.getByTestId("modal-message")).toHaveTextContent(
        "Closed for maintenance."
      );
    });

    it("uses default modal name and message when none are provided", () => {
      setProgram({ isActive: false });
      render(<Banner1 />);
      fireEvent.click(screen.getByTestId("banner-cta"));
      expect(screen.getByTestId("modal-name")).toHaveTextContent(
        "Corporate Launchpad"
      );
      expect(screen.getByTestId("modal-message")).toHaveTextContent(
        "Corporate Launchpad registrations are currently paused for this cohort."
      );
    });

    it("closes the modal via onClose", () => {
      setProgram({ isActive: false });
      render(<Banner1 />);
      fireEvent.click(screen.getByTestId("banner-cta"));
      expect(screen.getByTestId("disabled-modal")).toBeInTheDocument();

      fireEvent.click(screen.getByText("close-modal"));
      expect(screen.queryByTestId("disabled-modal")).not.toBeInTheDocument();
    });
  });
});