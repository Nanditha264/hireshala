import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import ExpiryDatePicker from "./ExpiryDatePicker";

describe("ExpiryDatePicker", () => {
  const onChange = vi.fn();

  it("accepts an ISO timestamp value", () => {
    renderPicker({ value: "2026-12-31T00:00:00.000Z" });
    expect(screen.getByText("31 Dec 2026")).toBeTruthy();
  });

  it("treats an unreadable or missing value as empty", () => {
    renderPicker({ value: "No expiry" });
    expect(screen.getByText("Select expiry date")).toBeTruthy();
    cleanup();

    renderPicker({ value: undefined });
    expect(screen.getByText("Select expiry date")).toBeTruthy();
  });

  beforeEach(() => {
    // Fake only Date: "today" is 15 Dec 2026
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date(2026, 11, 15, 10, 0, 0));
    onChange.mockClear();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  const renderPicker = (props = {}) =>
    render(<ExpiryDatePicker value="" onChange={onChange} {...props} />);

  const openPicker = () => fireEvent.click(screen.getByText("Select expiry date"));

  it("shows the placeholder when no date is set", () => {
    renderPicker();
    screen.getByText("Select expiry date");
    expect(screen.queryByText("Select Expiry Date")).toBeNull();
  });

  it("shows the formatted date when a value is set", () => {
    renderPicker({ value: "2026-12-31" });
    expect(screen.getByText("31 Dec 2026")).toBeTruthy();
  });

  it("opens and closes from the trigger", () => {
    renderPicker();
    openPicker();
    screen.getByText("Select Expiry Date");
    fireEvent.click(screen.getByText("Select expiry date"));
    expect(screen.queryByText("Select Expiry Date")).toBeNull();
  });

  it("closes with the X button", () => {
    renderPicker();
    openPicker();
    fireEvent.click(screen.getByLabelText("Close"));
    expect(screen.queryByText("Select Expiry Date")).toBeNull();
  });

  it("closes with Cancel without calling onChange", () => {
    renderPicker();
    openPicker();
    fireEvent.click(screen.getByText("Cancel"));
    expect(screen.queryByText("Select Expiry Date")).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("closes when clicking outside but not when clicking inside", () => {
    renderPicker();
    openPicker();
    fireEvent.mouseDown(screen.getByText("Select Expiry Date"));
    screen.getByText("Select Expiry Date");
    fireEvent.mouseDown(document.body);
    expect(screen.queryByText("Select Expiry Date")).toBeNull();
  });

    const mockTriggerRect = (top) =>
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      top,
      bottom: top + 44,
      left: 500,
      right: 900,
      width: 400,
      height: 44,
      x: 500,
      y: top,
    });

  const placementOf = () =>
    screen
      .getByText("Select Expiry Date")
      .closest("[data-placement]")
      .getAttribute("data-placement");

  it("opens below the field when there is room", () => {
    const spy = mockTriggerRect(100);
    renderPicker();
    openPicker();
    expect(placementOf()).toBe("bottom");
    spy.mockRestore();
  });

  it("opens above the field when placement is top and there is room", () => {
    const spy = mockTriggerRect(700);
    renderPicker({ placement: "top" });
    openPicker();
    expect(placementOf()).toBe("top");
    spy.mockRestore();
  });

  it("falls back below when placement is top but there is no room above", () => {
    const spy = mockTriggerRect(100);
    renderPicker({ placement: "top" });
    openPicker();
    expect(placementOf()).toBe("bottom");
    spy.mockRestore();
  });

  it("flips above when there is no room below and repositions on resize", () => {
    const spy = mockTriggerRect(700);
    renderPicker();
    openPicker();
    expect(placementOf()).toBe("top");
    fireEvent(window, new Event("resize"));
    expect(placementOf()).toBe("top");
    spy.mockRestore();
  });

  it.each([
    ["1 Month", "2027-01-15"],
    ["3 Months", "2027-03-15"],
    ["6 Months", "2027-06-15"],
    ["1 Year", "2027-12-15"],
    ["2 Years", "2028-12-15"],
    ["Lifetime", "2036-12-15"],
  ])("applies the %s option", (label, expected) => {
    renderPicker();
    openPicker();
    fireEvent.click(screen.getByText(label));
    fireEvent.click(screen.getByText("Apply"));
    expect(onChange).toHaveBeenCalledWith(expected);
    expect(screen.queryByText("Select Expiry Date")).toBeNull();
  });

  it("moves the calendar to the month of the chosen option", () => {
    renderPicker();
    openPicker();
    fireEvent.click(screen.getByText("1 Month"));
    expect(screen.getByText("January 2027")).toBeTruthy();
    expect(screen.getByText("15 Jan 2027")).toBeTruthy();
  });

  it("picks a day from the calendar", () => {
    renderPicker();
    openPicker();
    screen.getByText("December 2026");
    fireEvent.click(screen.getByText("20"));
    screen.getByText("20 Dec 2026");
    fireEvent.click(screen.getByText("Apply"));
    expect(onChange).toHaveBeenCalledWith("2026-12-20");
  });

  it("disables past days and keeps today enabled", () => {
    renderPicker();
    openPicker();
    expect(screen.getByText("10").closest("button").disabled).toBe(true);
    expect(screen.getByText("15").closest("button").disabled).toBe(false);
    fireEvent.click(screen.getByText("10"));
    screen.getByText("Not set");
  });

  it("navigates between months", () => {
    renderPicker();
    openPicker();
    fireEvent.click(screen.getByLabelText("Next month"));
    expect(screen.getByText("January 2027")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Previous month"));
    fireEvent.click(screen.getByLabelText("Previous month"));
    expect(screen.getByText("November 2026")).toBeTruthy();
  });

  it("Custom opens on today's month when nothing is selected", () => {
    renderPicker();
    openPicker();
    fireEvent.click(screen.getByLabelText("Next month"));
    fireEvent.click(screen.getByText("Custom"));
    expect(screen.getByText("December 2026")).toBeTruthy();
  });

  it("Custom jumps back to the selected date's month", () => {
    renderPicker({ value: "2027-03-10" });
    fireEvent.click(screen.getByText("10 Mar 2027"));
    expect(screen.getByText("March 2027")).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Next month"));
    expect(screen.getByText("April 2027")).toBeTruthy();
    fireEvent.click(screen.getByText("Custom"));
    expect(screen.getByText("March 2027")).toBeTruthy();
  });

  it("Clear removes the selected date and disables Apply", () => {
    renderPicker({ value: "2026-12-31" });
    fireEvent.click(screen.getByText("31 Dec 2026"));
    fireEvent.click(screen.getByText("Clear"));
    screen.getByText("Not set");
    expect(screen.getByText("Apply").closest("button").disabled).toBe(true);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("discards changes on Cancel and starts fresh when reopened", () => {
    renderPicker({ value: "2027-03-10" });
    fireEvent.click(screen.getByText("10 Mar 2027"));
    fireEvent.click(screen.getByLabelText("Next month"));
    fireEvent.click(screen.getByText("Cancel"));
    fireEvent.click(screen.getByText("10 Mar 2027"));
    expect(screen.getByText("March 2027")).toBeTruthy();
  });
});