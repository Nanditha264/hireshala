import "@testing-library/jest-dom/vitest";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { renderHook, waitFor as waitForHook } from "@testing-library/react";

vi.mock("../components/Common_ui/Modal/Modal", () => ({
  default: ({ isOpen, children, onClose }) =>
    isOpen ? <div data-testid="modal"><button onClick={onClose}>modal-close</button>{children}</div> : null,
}));

import ProgramDisabledModal from "../components/ProgramDisabledModal";

describe("ProgramDisabledModal", () => {
  it("renders nothing when closed", () => {
    const { container } = render(<ProgramDisabledModal isOpen={false} onClose={vi.fn()} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders custom content and closes from both actions", () => {
    const onClose = vi.fn();
    render(
      <ProgramDisabledModal
        isOpen
        onClose={onClose}
        programName="Corporate Launchpad"
        message="Registrations are paused."
      />
    );
    expect(screen.getByText("Corporate Launchpad Unavailable")).toBeInTheDocument();
    expect(screen.getByText("Registrations are paused.")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    fireEvent.click(screen.getByRole("button", { name: "Understood" }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("uses the fallback message when an empty message is supplied", () => {
    render(<ProgramDisabledModal isOpen onClose={vi.fn()} message="" />);
    expect(screen.getByText(/currently closed for new enrollments/i)).toBeInTheDocument();
  });
});

vi.mock("../services/programPricing.service", () => ({
  getPublicProgramPricing: vi.fn(),
}));

import { getPublicProgramPricing as getPublicPricingForHook } from "../services/programPricing.service";
import useProgramPricing, { fetchProgramPricingData } from "../hooks/useProgramPricing";

describe("useProgramPricing", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("maps keyed records, exposes both programs and caches the result", async () => {
    const records = [
      { key: "INTERNSHIP_PROGRAM", name: "Internship", price: 5000 },
      { key: "CAREER_LAUNCHPAD", name: "Launchpad", price: 10000 },
      { name: "ignored" },
    ];
    getPublicPricingForHook.mockResolvedValueOnce(records);

    const first = await fetchProgramPricingData(true);
    expect(first.INTERNSHIP_PROGRAM.name).toBe("Internship");
    expect(first.CAREER_LAUNCHPAD.price).toBe(10000);

    const cached = await fetchProgramPricingData();
    expect(cached).toEqual(first);
    expect(getPublicPricingForHook).toHaveBeenCalledTimes(1);

    const { result } = renderHook(() => useProgramPricing());
    await waitForHook(() => expect(result.current.loading).toBe(false));
    expect(result.current.internshipProgram.name).toBe("Internship");
    expect(result.current.corporateLaunchpad.name).toBe("Launchpad");
  });

  it("handles non-array responses and refresh failures without losing cached data", async () => {
    getPublicPricingForHook.mockResolvedValueOnce(null);
    const empty = await fetchProgramPricingData(true);
    expect(empty).toEqual({});

    getPublicPricingForHook.mockRejectedValueOnce(new Error("network"));
    const fallback = await fetchProgramPricingData(true);
    expect(fallback).toEqual({});
  });
});
