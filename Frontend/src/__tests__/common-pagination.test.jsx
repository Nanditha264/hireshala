
import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom/vitest";

import {
  render,
  screen,
  fireEvent,
  renderHook,
  act,
} from "@testing-library/react";

import CommonPagination from "../components/admin/common/CommonPagination";
import { usePagination } from "../components/admin/common/usePagination";

describe("CommonPagination", () => {
  it("renders the empty results state", () => {
    render(<CommonPagination totalItems={0} totalPages={0} />);

    expect(screen.getByText("No results found")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous page" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();
  });

  it("renders the correct result range and page numbers", () => {
    render(
      <CommonPagination
        currentPage={2}
        totalPages={3}
        totalItems={25}
        rowsPerPage={10}
      />
    );

    expect(screen.getByText("11–20")).toBeInTheDocument();
    expect(screen.getByText("25")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 2" })).toHaveAttribute(
      "aria-current",
      "page"
    );
  });

  it("uses the fallback total page calculation when totalPages is zero", () => {
    render(
      <CommonPagination
        currentPage={1}
        totalPages={0}
        totalItems={25}
        rowsPerPage={10}
      />
    );

    expect(screen.getByRole("button", { name: "Page 1" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 3" })).toBeInTheDocument();
  });

  it("renders all page numbers when there are five or fewer pages", () => {
    render(
      <CommonPagination currentPage={1} totalPages={5} totalItems={50} />
    );

    for (let page = 1; page <= 5; page++) {
      expect(
        screen.getByRole("button", { name: `Page ${page}` })
      ).toBeInTheDocument();
    }

    expect(screen.queryByText("...")).not.toBeInTheDocument();
  });

  it("renders the first-page pagination layout with an ellipsis", () => {
    render(
      <CommonPagination currentPage={1} totalPages={10} totalItems={100} />
    );

    expect(screen.getByRole("button", { name: "Page 1" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 4" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 10" })).toBeInTheDocument();
    expect(screen.getByText("...")).toBeInTheDocument();
  });

  it("renders the middle-page pagination layout with two ellipses", () => {
    render(
      <CommonPagination currentPage={5} totalPages={10} totalItems={100} />
    );

    expect(screen.getByRole("button", { name: "Page 4" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 5" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByRole("button", { name: "Page 6" })).toBeInTheDocument();
    expect(screen.getAllByText("...")).toHaveLength(2);
  });

  it("renders the last-page pagination layout", () => {
    render(
      <CommonPagination currentPage={10} totalPages={10} totalItems={100} />
    );

    expect(screen.getByRole("button", { name: "Page 7" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Page 10" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getAllByText("...")).toHaveLength(1);
  });

  it("calls onPageChange when next and previous buttons are clicked", () => {
    const onPageChange = vi.fn();

    render(
      <CommonPagination
        currentPage={2}
        totalPages={5}
        totalItems={50}
        onPageChange={onPageChange}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPageChange).toHaveBeenLastCalledWith(3);

    fireEvent.click(screen.getByRole("button", { name: "Previous page" }));
    expect(onPageChange).toHaveBeenLastCalledWith(1);
  });

  it("calls onPageChange when a different page number is clicked", () => {
    const onPageChange = vi.fn();

    render(
      <CommonPagination
        currentPage={1}
        totalPages={5}
        totalItems={50}
        onPageChange={onPageChange}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Page 3" }));

    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it("does not call onPageChange for the active page", () => {
    const onPageChange = vi.fn();

    render(
      <CommonPagination
        currentPage={2}
        totalPages={5}
        totalItems={50}
        onPageChange={onPageChange}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Page 2" }));

    expect(onPageChange).not.toHaveBeenCalled();
  });

  it("does not call onPageChange when no callback is provided", () => {
    render(
      <CommonPagination currentPage={1} totalPages={5} totalItems={50} />
    );

    fireEvent.click(screen.getByRole("button", { name: "Page 2" }));
    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(screen.getByRole("button", { name: "Page 1" })).toHaveAttribute(
      "aria-current",
      "page"
    );
  });

  it("does not navigate beyond the first or last page", () => {
    const onPageChange = vi.fn();

    const { rerender } = render(
      <CommonPagination
        currentPage={1}
        totalPages={5}
        totalItems={50}
        onPageChange={onPageChange}
      />
    );

    expect(
      screen.getByRole("button", { name: "Previous page" })
    ).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Previous page" }));
    expect(onPageChange).not.toHaveBeenCalled();

    rerender(
      <CommonPagination
        currentPage={5}
        totalPages={5}
        totalItems={50}
        onPageChange={onPageChange}
      />
    );

    expect(screen.getByRole("button", { name: "Next page" })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Next page" }));
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it("supports changing rows per page", () => {
    const onRowsPerPageChange = vi.fn();

    render(
      <CommonPagination
        currentPage={1}
        totalPages={10}
        totalItems={100}
        rowsPerPage={10}
        onRowsPerPageChange={onRowsPerPageChange}
      />
    );

    fireEvent.change(
      screen.getByRole("combobox", { name: "Rows per page" }),
      { target: { value: "25" } }
    );

    expect(onRowsPerPageChange).toHaveBeenCalledWith(25);
  });

  it("does not render the page-size selector without its callback", () => {
    render(<CommonPagination totalPages={3} totalItems={30} />);

    expect(
      screen.queryByRole("combobox", { name: "Rows per page" })
    ).not.toBeInTheDocument();
  });

  it("adds a custom current page size to the available options", () => {
    render(
      <CommonPagination
        totalPages={5}
        totalItems={50}
        rowsPerPage={15}
        pageSizeOptions={[10, 25, 50]}
        onRowsPerPageChange={vi.fn()}
      />
    );

    const selector = screen.getByRole("combobox", {
      name: "Rows per page",
    });

    expect(selector).toHaveValue("15");
    expect(selector.querySelectorAll("option")).toHaveLength(4);
  });

  it("uses default values for invalid rows per page", () => {
    render(
      <CommonPagination
        totalPages={3}
        totalItems={25}
        rowsPerPage={0}
      />
    );

    expect(screen.getByText("1–10")).toBeInTheDocument();
  });

  it("clamps an out-of-range current page to the last page", () => {
    render(
      <CommonPagination
        currentPage={20}
        totalPages={5}
        totalItems={50}
      />
    );

    expect(screen.getByRole("button", { name: "Page 5" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByText("41–50")).toBeInTheDocument();
  });

  it("applies the supplied custom class name", () => {
    const { container } = render(
      <CommonPagination
        totalPages={2}
        totalItems={20}
        className="custom-pagination"
      />
    );

    expect(container.firstChild).toHaveClass("custom-pagination");
  });
});

describe("usePagination", () => {
  const items = Array.from({ length: 25 }, (_, index) => index + 1);

  it("returns the initial pagination state", () => {
    const { result } = renderHook(() => usePagination(items));

    expect(result.current.paginatedItems).toEqual(items.slice(0, 10));
    expect(result.current.currentPage).toBe(1);
    expect(result.current.totalPages).toBe(3);
    expect(result.current.totalItems).toBe(25);
    expect(result.current.rowsPerPage).toBe(10);
  });

  it("supports a custom initial rows-per-page value", () => {
    const { result } = renderHook(() => usePagination(items, 5));

    expect(result.current.rowsPerPage).toBe(5);
    expect(result.current.totalPages).toBe(5);
    expect(result.current.paginatedItems).toEqual(items.slice(0, 5));
  });

  it("changes the current page and returns the corresponding items", () => {
    const { result } = renderHook(() => usePagination(items));

    act(() => {
      result.current.setCurrentPage(2);
    });

    expect(result.current.currentPage).toBe(2);
    expect(result.current.paginatedItems).toEqual(items.slice(10, 20));
  });

  it("clamps page changes below the first page", () => {
    const { result } = renderHook(() => usePagination(items));

    act(() => {
      result.current.setCurrentPage(0);
    });

    expect(result.current.currentPage).toBe(1);
  });

  it("clamps page changes above the last page", () => {
    const { result } = renderHook(() => usePagination(items));

    act(() => {
      result.current.setCurrentPage(100);
    });

    expect(result.current.currentPage).toBe(3);
    expect(result.current.paginatedItems).toEqual(items.slice(20, 25));
  });

  it("resets the current page when rows per page changes", () => {
    const { result } = renderHook(() => usePagination(items));

    act(() => {
      result.current.setCurrentPage(3);
    });

    act(() => {
      result.current.setRowsPerPage(5);
    });

    expect(result.current.currentPage).toBe(1);
    expect(result.current.rowsPerPage).toBe(5);
    expect(result.current.totalPages).toBe(5);
    expect(result.current.paginatedItems).toEqual(items.slice(0, 5));
  });

  it("resets the current page when resetPage is called", () => {
    const { result } = renderHook(() => usePagination(items));

    act(() => {
      result.current.setCurrentPage(3);
    });

    act(() => {
      result.current.resetPage();
    });

    expect(result.current.currentPage).toBe(1);
  });

  it("handles an empty items array", () => {
    const { result } = renderHook(() => usePagination([]));

    expect(result.current.paginatedItems).toEqual([]);
    expect(result.current.totalItems).toBe(0);
    expect(result.current.totalPages).toBe(1);
    expect(result.current.currentPage).toBe(1);
  });

  it("updates pagination when the items change", () => {
    const { result, rerender } = renderHook(
      ({ data }) => usePagination(data),
      { initialProps: { data: items } }
    );

    expect(result.current.totalItems).toBe(25);

    rerender({ data: items.slice(0, 5) });

    expect(result.current.totalItems).toBe(5);
    expect(result.current.totalPages).toBe(1);
    expect(result.current.paginatedItems).toEqual(items.slice(0, 5));
  });
});

