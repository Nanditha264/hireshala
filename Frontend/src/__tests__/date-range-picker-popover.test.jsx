
import React from "react";
import { describe, it, expect, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  within,
} from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

import DateRangePickerPopover from "../components/admin/common/DateRangePickerPopover";

const referenceDate = "2025-10-15T12:00:00";

function renderPicker(props = {}) {
  const onChange = vi.fn();
  const onClear = vi.fn();

  const result = render(
    <DateRangePickerPopover
      referenceDate={referenceDate}
      onChange={onChange}
      onClear={onClear}
      {...props}
    />
  );

  return { ...result, onChange, onClear };
}

function openPicker() {
  const trigger = document.querySelector(
    ".relative.w-full.text-left > button"
  );

  if (!trigger) {
    throw new Error("Date range picker trigger not found");
  }

  fireEvent.click(trigger);
}

function clickStartDateField() {
  const placeholder = screen.getByText("Select start date");
  fireEvent.click(placeholder.parentElement.parentElement);
}

function clickEndDateField() {
  const placeholder = screen.getByText("Select end date");
  fireEvent.click(placeholder.parentElement.parentElement);
}

function getCalendar() {
  const month = screen.getByText(
    /^(January|February|March|April|May|June|July|August|September|October|November|December)$/
  );

  return month.closest(".animate-in");
}

describe("DateRangePickerPopover", () => {
  it("renders the default placeholder", () => {
    renderPicker();

    expect(
      screen.getByRole("button", { name: /Select Date Range/i })
    ).toBeInTheDocument();
  });

  it("renders a custom placeholder", () => {
    renderPicker({ placeholder: "Choose a period" });

    expect(screen.getByText("Choose a period")).toBeInTheDocument();
  });

  it("uses the label as the placeholder when the default placeholder is used", () => {
    renderPicker({ label: "Date filter" });

    expect(screen.getByText("Date filter")).toBeInTheDocument();
  });

  it("renders a formatted date range when dates are supplied", () => {
    renderPicker({
      startDate: "2025-10-01",
      endDate: "2025-10-15",
    });

    expect(
      screen.getByText("1 Oct 2025 - 15 Oct 2025")
    ).toBeInTheDocument();
  });

  it("renders a single formatted date when start and end are equal", () => {
    renderPicker({
      startDate: "2025-10-15",
      endDate: "2025-10-15",
    });

    expect(screen.getByText("15 Oct 2025")).toBeInTheDocument();
  });

  it("renders the label above the selected range", () => {
    renderPicker({
      label: "Created date",
      startDate: "2025-10-01",
      endDate: "2025-10-15",
    });

    expect(screen.getByText("Created date")).toBeInTheDocument();
  });

  it("opens the popover when the trigger is clicked", () => {
    renderPicker();

    openPicker();

    expect(screen.getByText("Choose Start and End date")).toBeInTheDocument();
    expect(screen.getByText("Today")).toBeInTheDocument();
    expect(screen.getByText("Yesterday")).toBeInTheDocument();
  });

  it("closes the popover using the close button", () => {
    renderPicker();

    openPicker();
    fireEvent.click(screen.getByTitle("Close"));

    expect(
      screen.queryByText("Choose Start and End date")
    ).not.toBeInTheDocument();
  });

  it("closes the popover when Cancel is clicked", () => {
    renderPicker();

    openPicker();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(
      screen.queryByText("Choose Start and End date")
    ).not.toBeInTheDocument();
  });

  it("closes the popover when clicking outside", () => {
    renderPicker();

    openPicker();
    fireEvent.mouseDown(document.body);

    expect(
      screen.queryByText("Choose Start and End date")
    ).not.toBeInTheDocument();
  });

  it("does not close the popover when clicking inside it", () => {
    renderPicker();

    openPicker();
    fireEvent.mouseDown(screen.getByText("Today"));

    expect(screen.getByText("Choose Start and End date")).toBeInTheDocument();
  });

  it("selects the Today preset and applies it", () => {
    const { onChange } = renderPicker();

    openPicker();
    fireEvent.click(screen.getByRole("button", { name: "Today" }));
    fireEvent.click(screen.getByRole("button", { name: /Apply/i }));

    expect(onChange).toHaveBeenCalledWith({
      startDate: "2025-10-15",
      endDate: "2025-10-15",
      label: "15 Oct 2025",
    });
  });

  it("selects the Yesterday preset and applies it", () => {
    const { onChange } = renderPicker();

    openPicker();
    fireEvent.click(screen.getByRole("button", { name: "Yesterday" }));
    fireEvent.click(screen.getByRole("button", { name: /Apply/i }));

    expect(onChange).toHaveBeenCalledWith({
      startDate: "2025-10-14",
      endDate: "2025-10-14",
      label: "14 Oct 2025",
    });
  });

  it("selects the Last 7 Days preset and applies it", () => {
    const { onChange } = renderPicker();

    openPicker();
    fireEvent.click(screen.getByRole("button", { name: "Last 7 Days" }));
    fireEvent.click(screen.getByRole("button", { name: /Apply/i }));

    expect(onChange).toHaveBeenCalledWith({
      startDate: "2025-10-09",
      endDate: "2025-10-15",
      label: "9 Oct 2025 - 15 Oct 2025",
    });
  });

  it("selects the Last 30 Days preset and applies it", () => {
    const { onChange } = renderPicker();

    openPicker();
    fireEvent.click(screen.getByRole("button", { name: "Last 30 Days" }));
    fireEvent.click(screen.getByRole("button", { name: /Apply/i }));

    expect(onChange).toHaveBeenCalledWith({
      startDate: "2025-09-16",
      endDate: "2025-10-15",
      label: "16 Sep 2025 - 15 Oct 2025",
    });
  });

  it("selects the This Month preset and applies it", () => {
    const { onChange } = renderPicker();

    openPicker();
    fireEvent.click(screen.getByRole("button", { name: "This Month" }));
    fireEvent.click(screen.getByRole("button", { name: /Apply/i }));

    expect(onChange).toHaveBeenCalledWith({
      startDate: "2025-10-01",
      endDate: "2025-10-31",
      label: "1 Oct 2025 - 31 Oct 2025",
    });
  });

  it("selects the Last Month preset and applies it", () => {
    const { onChange } = renderPicker();

    openPicker();
    fireEvent.click(screen.getByRole("button", { name: "Last Month" }));
    fireEvent.click(screen.getByRole("button", { name: /Apply/i }));

    expect(onChange).toHaveBeenCalledWith({
      startDate: "2025-09-01",
      endDate: "2025-09-30",
      label: "1 Sep 2025 - 30 Sep 2025",
    });
  });

  it("selects the This Year preset and applies it", () => {
    const { onChange } = renderPicker();

    openPicker();
    fireEvent.click(screen.getByRole("button", { name: "This Year" }));
    fireEvent.click(screen.getByRole("button", { name: /Apply/i }));

    expect(onChange).toHaveBeenCalledWith({
      startDate: "2025-01-01",
      endDate: "2025-12-31",
      label: "1 Jan 2025 - 31 Dec 2025",
    });
  });

  it("applies All Time using onClear when provided", () => {
    const { onClear, onChange } = renderPicker();

    openPicker();
    fireEvent.click(screen.getByRole("button", { name: "All Time" }));
    fireEvent.click(screen.getByRole("button", { name: /Apply/i }));

    expect(onClear).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("applies All Time through onChange when onClear is not provided", () => {
    const onChange = vi.fn();

    render(
      <DateRangePickerPopover
        referenceDate={referenceDate}
        onChange={onChange}
      />
    );

    openPicker();
    fireEvent.click(screen.getByRole("button", { name: "All Time" }));
    fireEvent.click(screen.getByRole("button", { name: /Apply/i }));

    expect(onChange).toHaveBeenCalledWith({
      startDate: "",
      endDate: "",
      label: "All Dates",
    });
  });

  it("clears the selection using the footer Clear button", () => {
    const { onClear } = renderPicker({
      startDate: "2025-10-01",
      endDate: "2025-10-15",
    });

    openPicker();
    fireEvent.click(
  screen.getByRole("button", { name: "Clear", exact: true })
);

    expect(onClear).toHaveBeenCalledTimes(1);
    expect(
      screen.queryByText("Choose Start and End date")
    ).not.toBeInTheDocument();
  });

  it("uses onChange when clearing and onClear is not supplied", () => {
    const onChange = vi.fn();

    render(
      <DateRangePickerPopover
        referenceDate={referenceDate}
        startDate="2025-10-01"
        endDate="2025-10-15"
        onChange={onChange}
      />
    );

    openPicker();
    fireEvent.click(
  screen.getByRole("button", { name: "Clear", exact: true })
);

    expect(onChange).toHaveBeenCalledWith({
      startDate: "",
      endDate: "",
      label: "All Dates",
    });
  });

  it("clears the selected range using the trigger clear control", () => {
    const { onClear } = renderPicker({
      startDate: "2025-10-01",
      endDate: "2025-10-15",
    });

    fireEvent.click(screen.getByTitle("Clear date range"));

    expect(onClear).toHaveBeenCalledTimes(1);
  });

  it("uses onChange when trigger clear is clicked and onClear is absent", () => {
    const onChange = vi.fn();

    render(
      <DateRangePickerPopover
        startDate="2025-10-01"
        endDate="2025-10-15"
        onChange={onChange}
      />
    );

    fireEvent.click(screen.getByTitle("Clear date range"));

    expect(onChange).toHaveBeenCalledWith({
      startDate: "",
      endDate: "",
      label: "All Dates",
    });
  });

  it("opens the start date calendar when the start field is clicked", () => {
    renderPicker();

    openPicker();
    clickStartDateField();

    expect(screen.getByText("October")).toBeInTheDocument();
    expect(screen.getByText("Start Date")).toBeInTheDocument();
  });

  it("opens the end date calendar when the end field is clicked", () => {
    renderPicker();

    openPicker();
    clickEndDateField();

    expect(screen.getByText("October")).toBeInTheDocument();
    expect(screen.getByText("End Date")).toBeInTheDocument();
  });

  it("closes the active start calendar when its field is clicked again", () => {
    renderPicker();

    openPicker();
    clickStartDateField();

    expect(screen.getByText("October")).toBeInTheDocument();

    clickStartDateField();

    expect(screen.queryByText("October")).not.toBeInTheDocument();
  });

  it("selects a start date and automatically activates the end field", () => {
    renderPicker();

    openPicker();
    clickStartDateField();

    const calendar = getCalendar();

    expect(calendar).toBeInTheDocument();

    fireEvent.click(
      within(calendar).getByRole("button", { name: "10", exact: true })
    );

    expect(screen.getByText("10 Oct 2025")).toBeInTheDocument();
    expect(screen.getByText("Select end date")).toBeInTheDocument();
  });

  it("selects an end date and closes the calendar", () => {
    renderPicker({
      startDate: "2025-10-01",
      endDate: "",
    });

    openPicker();
    clickEndDateField();

    const calendar = getCalendar();

    fireEvent.click(
      within(calendar).getByRole("button", { name: "15", exact: true })
    );

    expect(screen.getByText("15 Oct 2025")).toBeInTheDocument();
    expect(screen.queryByText("October")).not.toBeInTheDocument();
  });

  it("clears only the temporary start date using its field clear button", () => {
    renderPicker({
      startDate: "2025-10-01",
      endDate: "2025-10-15",
    });

    openPicker();

    const startField = screen.getByText("Start Date").parentElement;
    fireEvent.click(within(startField).getByTitle("Clear this date"));

    expect(screen.getByText("Select start date")).toBeInTheDocument();
    expect(screen.getByText("15 Oct 2025")).toBeInTheDocument();
  });

  it("clears only the temporary end date using its field clear button", () => {
    renderPicker({
      startDate: "2025-10-01",
      endDate: "2025-10-15",
    });

    openPicker();

    const endField = screen.getByText("End Date").parentElement;
    fireEvent.click(within(endField).getByTitle("Clear this date"));

    expect(screen.getByText("1 Oct 2025")).toBeInTheDocument();
    expect(screen.getByText("Select end date")).toBeInTheDocument();
  });

  it("applies a single selected start date as both start and end", () => {
    const { onChange } = renderPicker();

    openPicker();
    clickStartDateField();

    const calendar = getCalendar();

    fireEvent.click(
      within(calendar).getByRole("button", { name: "12", exact: true })
    );

    fireEvent.click(screen.getByRole("button", { name: /Apply/i }));

    expect(onChange).toHaveBeenCalledWith({
      startDate: "2025-10-12",
      endDate: "2025-10-12",
      label: "12 Oct 2025",
    });
  });

  it("applies a single selected end date as both start and end", () => {
    const { onChange } = renderPicker();

    openPicker();
    clickEndDateField();

    const calendar = getCalendar();

    fireEvent.click(
      within(calendar).getByRole("button", { name: "12", exact: true })
    );

    fireEvent.click(screen.getByRole("button", { name: /Apply/i }));

    expect(onChange).toHaveBeenCalledWith({
      startDate: "2025-10-12",
      endDate: "2025-10-12",
      label: "12 Oct 2025",
    });
  });

  it("normalizes reversed dates before applying", () => {
    const { onChange } = renderPicker({
      startDate: "2025-10-20",
      endDate: "2025-10-10",
    });

    openPicker();
    fireEvent.click(screen.getByRole("button", { name: /Apply/i }));

    expect(onChange).toHaveBeenCalledWith({
      startDate: "2025-10-10",
      endDate: "2025-10-20",
      label: "10 Oct 2025 - 20 Oct 2025",
    });
  });

  it("updates temporary dates when external date props change", () => {
    const { rerender } = renderPicker({
      startDate: "2025-10-01",
      endDate: "2025-10-05",
    });

    rerender(
      <DateRangePickerPopover
        referenceDate={referenceDate}
        startDate="2025-10-10"
        endDate="2025-10-15"
        onChange={vi.fn()}
        onClear={vi.fn()}
      />
    );

    openPicker();

    expect(screen.getByText("10 Oct 2025")).toBeInTheDocument();
    expect(screen.getByText("15 Oct 2025")).toBeInTheDocument();
  });

  it("navigates to the previous month", () => {
    renderPicker();

    openPicker();
    clickStartDateField();

    fireEvent.click(screen.getByTitle("Previous month"));

    expect(screen.getByText("September")).toBeInTheDocument();
  });

  it("navigates to the next month", () => {
    renderPicker();

    openPicker();
    clickStartDateField();

    fireEvent.click(screen.getByTitle("Next month"));

    expect(screen.getByText("November")).toBeInTheDocument();
  });

  it("navigates from January to December of the previous year", () => {
    renderPicker({ referenceDate: "2025-01-15T12:00:00" });

    openPicker();
    clickStartDateField();

    fireEvent.click(screen.getByTitle("Previous month"));

    expect(screen.getByText("December")).toBeInTheDocument();
    expect(screen.getByText("2024")).toBeInTheDocument();
  });

  it("navigates from December to January of the next year", () => {
    renderPicker({ referenceDate: "2025-12-15T12:00:00" });

    openPicker();
    clickStartDateField();

    fireEvent.click(screen.getByTitle("Next month"));

    expect(screen.getByText("January")).toBeInTheDocument();
    expect(screen.getByText("2026")).toBeInTheDocument();
  });

  it("opens and selects a month from the month dropdown", () => {
    renderPicker();

    openPicker();
    clickStartDateField();

    fireEvent.click(screen.getByRole("button", { name: /October/i }));
    fireEvent.click(screen.getByRole("button", { name: "Jan", exact: true }));

    expect(screen.getByText("January")).toBeInTheDocument();
  });

  it("opens and selects a year from the year dropdown", () => {
    renderPicker();

    openPicker();
    clickStartDateField();

    fireEvent.click(screen.getByRole("button", { name: "2025" }));
    fireEvent.click(screen.getByRole("button", { name: "2024", exact: true }));

    expect(screen.getByText("2024")).toBeInTheDocument();
  });

  it("closes the month dropdown when its backdrop is clicked", () => {
    const { container } = renderPicker();

    openPicker();
    clickStartDateField();

    fireEvent.click(screen.getByRole("button", { name: /October/i }));

    const backdrop = container.querySelector(".fixed.inset-0.z-20");
    expect(backdrop).toBeInTheDocument();

    fireEvent.click(backdrop);

    expect(
      screen.queryByRole("button", { name: "Jan", exact: true })
    ).not.toBeInTheDocument();
  });

  it("closes the year dropdown when its backdrop is clicked", () => {
    const { container } = renderPicker();

    openPicker();
    clickStartDateField();

    fireEvent.click(screen.getByRole("button", { name: "2025" }));

    const backdrop = container.querySelector(".fixed.inset-0.z-20");
    expect(backdrop).toBeInTheDocument();

    fireEvent.click(backdrop);

    expect(
      screen.queryByRole("button", { name: "2024", exact: true })
    ).not.toBeInTheDocument();
  });

  it("supports the top placement option", () => {
    const { container } = renderPicker({ placement: "top" });

    openPicker();

    expect(container.querySelector(".bottom-full")).toBeInTheDocument();
  });

  it("supports the bottom placement option", () => {
    const { container } = renderPicker({ placement: "bottom" });

    openPicker();

    expect(container.querySelector(".top-full")).toBeInTheDocument();
  });

  it("supports right alignment", () => {
    const { container } = renderPicker({ align: "right" });

    openPicker();

    expect(container.querySelector(".right-0")).toBeInTheDocument();
  });

  it("supports left alignment", () => {
    const { container } = renderPicker({ align: "left" });

    openPicker();

    expect(container.querySelector(".left-0")).toBeInTheDocument();
  });

  it("applies a custom class name", () => {
    const { container } = renderPicker({ className: "custom-date-picker" });

    expect(container.firstChild).toHaveClass("custom-date-picker");
  });
});

