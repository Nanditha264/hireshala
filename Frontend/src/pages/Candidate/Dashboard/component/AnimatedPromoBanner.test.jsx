import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, act, fireEvent } from "@testing-library/react";
import AnimatedPromoBanner from "./AnimatedPromoBanner";

vi.mock("./Banner1", () => ({ default: () => <div data-testid="banner1" /> }));
vi.mock("./Banner2", () => ({ default: () => <div data-testid="banner2" /> }));

const advance = (ms) => act(() => { vi.advanceTimersByTime(ms); });
const dot = (n) => screen.getByRole("button", { name: `Go to slide ${n}` });
const getTrack = () => screen.getAllByTestId("banner1")[0].parentElement.parentElement;

describe("AnimatedPromoBanner", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("renders three slides and two dots", () => {
    render(<AnimatedPromoBanner />);
    expect(screen.getAllByTestId("banner1")).toHaveLength(2);
    expect(screen.getAllByTestId("banner2")).toHaveLength(1);
    expect(dot(1)).toHaveClass("w-4");
    expect(dot(2)).not.toHaveClass("w-4");
  });

  it("auto-advances to the next slide", () => {
    render(<AnimatedPromoBanner />);
    advance(4500);
    expect(dot(2)).toHaveClass("w-4");
    expect(dot(1)).not.toHaveClass("w-4");
  });

  it("jumps to a slide when a dot is clicked", () => {
    render(<AnimatedPromoBanner />);
    fireEvent.click(dot(2));
    expect(dot(2)).toHaveClass("w-4");
    fireEvent.click(dot(1));
    expect(dot(1)).toHaveClass("w-4");
  });

  it("pauses on hover and resumes on leave", () => {
    const { container } = render(<AnimatedPromoBanner />);
    fireEvent.mouseEnter(container.firstChild);
    advance(10000);
    expect(dot(1)).toHaveClass("w-4");

    fireEvent.mouseLeave(container.firstChild);
    advance(4500);
    expect(dot(2)).toHaveClass("w-4");
  });

  it("resets to slide 0 on transition end after the clone slide", () => {
    render(<AnimatedPromoBanner />);
    advance(9000); // slide 2 (the cloned first banner)
    expect(getTrack().className).toContain("transition-transform");

    fireEvent.transitionEnd(getTrack());
    expect(getTrack().className).not.toContain("transition-transform");
    expect(dot(1)).toHaveClass("w-4");
  });

  it("ignores transition end on other slides", () => {
    render(<AnimatedPromoBanner />);
    fireEvent.transitionEnd(getTrack());
    expect(getTrack().className).toContain("transition-transform");
  });

  it("falls back to a timer reset when transitionend never fires", () => {
    render(<AnimatedPromoBanner />);
    advance(9000);
    advance(850);
    expect(getTrack().className).not.toContain("transition-transform");
    expect(dot(1)).toHaveClass("w-4");
  });

  it("clears the interval on unmount", () => {
    const { unmount } = render(<AnimatedPromoBanner />);
    unmount();
    expect(() => advance(10000)).not.toThrow();
  });
});