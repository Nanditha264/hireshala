import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import CommonPagination from "./CommonPagination";

// Helpers ---------------------------------------------------------------
const pageButtons = () =>
  screen.queryAllByRole("button", { name: /^Page \d+$/ });

const pageLabels = () =>
  pageButtons().map((b) => b.getAttribute("aria-label").replace("Page ", ""));

// Sequence of visible items, with "..." where an ellipsis is rendered.
const sequence = (container) => {
  const wrapper = container.querySelector(".flex.items-center.gap-1");
  return Array.from(wrapper.children).map((el) =>
    el.tagName === "SPAN" ? "..." : el.textContent
  );
};

const renderPagination = (props = {}) =>
  render(
    <CommonPagination
      currentPage={1}
      totalPages={5}
      totalItems={50}
      rowsPerPage={10}
      onPageChange={vi.fn()}
      {...props}
    />
  );

describe("CommonPagination", () => {
  describe("results text", () => {
    it("shows the visible range and total", () => {
      const { container } = renderPagination();
      expect(container.querySelector("p")).toHaveTextContent("Showing 1–10 of 50 results");
    });

    it("clamps the end of the range to the total on the last page", () => {
      const { container } = renderPagination({
        currentPage: 3,
        totalPages: 3,
        totalItems: 23,
      });
      expect(container.querySelector("p")).toHaveTextContent("Showing 21–23 of 23 results");
    });

    it("shows 'No results found' when there are no items", () => {
      const { container } = renderPagination({ totalItems: 0, totalPages: 0 });
      expect(container.querySelector("p")).toHaveTextContent("No results found");
      expect(pageButtons()).toHaveLength(0);
      expect(screen.getByLabelText("Previous page")).toBeDisabled();
      expect(screen.getByLabelText("Next page")).toBeDisabled();
    });

    it("uses a custom item label", () => {
      const { container } = renderPagination({ itemLabel: "enquiries" });
      expect(container.querySelector("p")).toHaveTextContent("of 50 enquiries");
    });

    it("formats large totals with toLocaleString", () => {
      const { container } = renderPagination({ totalItems: 12345, totalPages: 5 });
      expect(container.querySelector("p")).toHaveTextContent(
        `of ${(12345).toLocaleString()} results`
      );
    });

    it("prefers totalDisplayItems for the displayed total", () => {
      const { container } = renderPagination({ totalDisplayItems: 80 });
      expect(container.querySelector("p")).toHaveTextContent("of 80 results");
    });

    it("applies a custom className to the root element", () => {
      const { container } = renderPagination({ className: "my-custom-class" });
      expect(container.firstChild).toHaveClass("my-custom-class");
    });
  });

  describe("safe values", () => {
    it("falls back to 10 rows per page for 0 or non-numeric values", () => {
      const { container, rerender } = renderPagination({ rowsPerPage: 0 });
      expect(container.querySelector("p")).toHaveTextContent("Showing 1–10");

      rerender(
        <CommonPagination currentPage={1} totalPages={5} totalItems={50} rowsPerPage="abc" />
      );
      expect(container.querySelector("p")).toHaveTextContent("Showing 1–10");
    });

    it("never goes below 1 row per page", () => {
      const { container } = renderPagination({ rowsPerPage: -5 });
      expect(container.querySelector("p")).toHaveTextContent("Showing 1–1");
    });

    it("derives total pages from items when totalPages is not provided", () => {
      renderPagination({ totalPages: 0, totalItems: 25, rowsPerPage: 10 });
      expect(pageLabels()).toEqual(["1", "2", "3"]);
    });

    it("clamps a current page that is too high", () => {
      renderPagination({ currentPage: 99, totalPages: 3, totalItems: 30 });
      expect(screen.getByLabelText("Page 3")).toHaveAttribute("aria-current", "page");
    });

    it("clamps a current page that is too low", () => {
      renderPagination({ currentPage: 0, totalPages: 3, totalItems: 30 });
      expect(screen.getByLabelText("Page 1")).toHaveAttribute("aria-current", "page");
    });

    it("renders with all default props", () => {
      const { container } = render(<CommonPagination />);
      expect(container.querySelector("p")).toHaveTextContent("No results found");
    });
  });

  describe("page list (default layout)", () => {
    it("shows every page when there are 5 or fewer", () => {
      const { container } = renderPagination({ totalPages: 5 });
      expect(sequence(container)).toEqual(["1", "2", "3", "4", "5"]);
    });

    it.each([1, 3])("near the start (page %i) shows first pages then the last", (page) => {
      const { container } = renderPagination({
        currentPage: page,
        totalPages: 10,
        totalItems: 100,
      });
      expect(sequence(container)).toEqual(["1", "2", "3", "4", "...", "10"]);
    });

    it.each([8, 10])("near the end (page %i) shows the last pages", (page) => {
      const { container } = renderPagination({
        currentPage: page,
        totalPages: 10,
        totalItems: 100,
      });
      expect(sequence(container)).toEqual(["1", "...", "7", "8", "9", "10"]);
    });

    it("in the middle shows a window with two ellipses", () => {
      const { container } = renderPagination({
        currentPage: 5,
        totalPages: 10,
        totalItems: 100,
      });
      expect(sequence(container)).toEqual(["1", "...", "4", "5", "6", "...", "10"]);
    });
  });

  describe("page list (compact layout)", () => {
    const compactProps = { compact: true, totalPages: 10, totalItems: 100 };

    it("shows every page when there are 5 or fewer", () => {
      const { container } = renderPagination({ compact: true, totalPages: 4, totalItems: 40 });
      expect(sequence(container)).toEqual(["1", "2", "3", "4"]);
    });

    it.each([1, 2])("page %i shows the first three then the last", (page) => {
      const { container } = renderPagination({ ...compactProps, currentPage: page });
      expect(sequence(container)).toEqual(["1", "2", "3", "...", "10"]);
    });

    it("page 3 shows four pages then the last", () => {
      const { container } = renderPagination({ ...compactProps, currentPage: 3 });
      expect(sequence(container)).toEqual(["1", "2", "3", "4", "...", "10"]);
    });

    it("third from the end shows four trailing pages", () => {
      const { container } = renderPagination({ ...compactProps, currentPage: 8 });
      expect(sequence(container)).toEqual(["1", "...", "7", "8", "9", "10"]);
    });

    it.each([9, 10])("page %i shows the last three pages", (page) => {
      const { container } = renderPagination({ ...compactProps, currentPage: page });
      expect(sequence(container)).toEqual(["1", "...", "8", "9", "10"]);
    });

    it("in the middle shows a window with two ellipses", () => {
      const { container } = renderPagination({ ...compactProps, currentPage: 5 });
      expect(sequence(container)).toEqual(["1", "...", "4", "5", "6", "...", "10"]);
    });
  });

  describe("navigation", () => {
    it("disables Previous on the first page and Next on the last", () => {
      const { unmount } = renderPagination({ currentPage: 1, totalPages: 5 });
      expect(screen.getByLabelText("Previous page")).toBeDisabled();
      expect(screen.getByLabelText("Next page")).not.toBeDisabled();
      unmount();

      renderPagination({ currentPage: 5, totalPages: 5 });
      expect(screen.getByLabelText("Previous page")).not.toBeDisabled();
      expect(screen.getByLabelText("Next page")).toBeDisabled();
    });

    it("goes to the next page", () => {
      const onPageChange = vi.fn();
      renderPagination({ currentPage: 2, onPageChange });
      fireEvent.click(screen.getByLabelText("Next page"));
      expect(onPageChange).toHaveBeenCalledWith(3);
    });

    it("goes to the previous page", () => {
      const onPageChange = vi.fn();
      renderPagination({ currentPage: 3, onPageChange });
      fireEvent.click(screen.getByLabelText("Previous page"));
      expect(onPageChange).toHaveBeenCalledWith(2);
    });

    it("goes to a clicked page number", () => {
      const onPageChange = vi.fn();
      renderPagination({ currentPage: 1, onPageChange });
      fireEvent.click(screen.getByLabelText("Page 4"));
      expect(onPageChange).toHaveBeenCalledWith(4);
    });

    it("does nothing when the current page is clicked", () => {
      const onPageChange = vi.fn();
      renderPagination({ currentPage: 2, onPageChange });
      fireEvent.click(screen.getByLabelText("Page 2"));
      expect(onPageChange).not.toHaveBeenCalled();
    });

    it("does not throw when no onPageChange handler is given", () => {
      renderPagination({ onPageChange: undefined });
      expect(() => fireEvent.click(screen.getByLabelText("Page 2"))).not.toThrow();
    });

    it("marks only the active page with aria-current", () => {
      renderPagination({ currentPage: 2 });
      expect(screen.getByLabelText("Page 2")).toHaveAttribute("aria-current", "page");
      expect(screen.getByLabelText("Page 1")).not.toHaveAttribute("aria-current");
    });
  });

  describe("rows per page selector", () => {
    const sizes = () =>
      Array.from(screen.getByLabelText("Rows per page").options).map((o) => Number(o.value));

    it("is hidden without an onRowsPerPageChange handler", () => {
      renderPagination();
      expect(screen.queryByLabelText("Rows per page")).not.toBeInTheDocument();
    });

    it("is hidden when showPageSize is false", () => {
      renderPagination({ onRowsPerPageChange: vi.fn(), showPageSize: false });
      expect(screen.queryByLabelText("Rows per page")).not.toBeInTheDocument();
    });

    it("shows the default sizes with the current value selected", () => {
      renderPagination({ onRowsPerPageChange: vi.fn() });
      expect(sizes()).toEqual([5, 10, 25, 50, 100, 500, 1000]);
      expect(screen.getByLabelText("Rows per page")).toHaveValue("10");
    });

    it("adds a non-standard current size to the options in order", () => {
      renderPagination({ onRowsPerPageChange: vi.fn(), rowsPerPage: 7 });
      expect(sizes()).toEqual([5, 7, 10, 25, 50, 100, 500, 1000]);
      expect(screen.getByLabelText("Rows per page")).toHaveValue("7");
    });

    it("uses custom page size options", () => {
      renderPagination({
        onRowsPerPageChange: vi.fn(),
        pageSizeOptions: [5, 10, 25],
      });
      expect(sizes()).toEqual([5, 10, 25]);
    });

    it("calls onRowsPerPageChange with a number", () => {
      const onRowsPerPageChange = vi.fn();
      renderPagination({ onRowsPerPageChange });
      fireEvent.change(screen.getByLabelText("Rows per page"), {
        target: { value: "25" },
      });
      expect(onRowsPerPageChange).toHaveBeenCalledWith(25);
    });
  });
});