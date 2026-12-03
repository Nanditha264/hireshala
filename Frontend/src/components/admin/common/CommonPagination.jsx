import React, { useMemo, useCallback } from "react";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

const PAGE_SIZES = [5, 10, 25, 50, 100, 500, 1000];

const CommonPagination = ({
  currentPage = 1,
  totalPages = 0,
  totalItems = 0,
  rowsPerPage = 10,
  onPageChange,
  onRowsPerPageChange,
  pageSizeOptions = PAGE_SIZES,
  className = "",
  itemLabel = "results",
  showPageSize = true,
  compact = false,
  totalDisplayItems,
}) => {
  const safeRowsPerPage = Math.max(1, Number(rowsPerPage) || 10);
  const safeTotalPages =
    totalItems === 0
      ? 0
      : Math.max(1, totalPages || Math.ceil(totalItems / safeRowsPerPage));
  const safeCurrentPage =
    safeTotalPages === 0
      ? 1
      : Math.min(Math.max(1, currentPage), safeTotalPages);

  const startItem =
    totalItems === 0 ? 0 : (safeCurrentPage - 1) * safeRowsPerPage + 1;
  const endItem = Math.min(safeCurrentPage * safeRowsPerPage, totalItems);

  const normalizedPageSizes = useMemo(() => {
    if (pageSizeOptions.includes(safeRowsPerPage)) return pageSizeOptions;
    return [...pageSizeOptions, safeRowsPerPage].sort((a, b) => a - b);
  }, [pageSizeOptions, safeRowsPerPage]);

  const pages = useMemo(() => {
    if (safeTotalPages <= 0) return [];
    if (safeTotalPages <= 5) {
      return Array.from({ length: safeTotalPages }, (_, index) => index + 1);
    }

    if (compact) {
      if (safeCurrentPage <= 2) {
        return [1, 2, 3, "...", safeTotalPages];
      }
      if (safeCurrentPage === 3) {
        return [1, 2, 3, 4, "...", safeTotalPages];
      }
      if (safeCurrentPage === safeTotalPages - 2) {
        return [
          1,
          "...",
          safeTotalPages - 3,
          safeTotalPages - 2,
          safeTotalPages - 1,
          safeTotalPages,
        ];
      }
      if (safeCurrentPage >= safeTotalPages - 1) {
        return [
          1,
          "...",
          safeTotalPages - 2,
          safeTotalPages - 1,
          safeTotalPages,
        ];
      }
      return [
        1,
        "...",
        safeCurrentPage - 1,
        safeCurrentPage,
        safeCurrentPage + 1,
        "...",
        safeTotalPages,
      ];
    }

    if (safeCurrentPage <= 3) {
      return [1, 2, 3, 4, "...", safeTotalPages];
    }

    if (safeCurrentPage >= safeTotalPages - 2) {
      return [
        1,
        "...",
        safeTotalPages - 3,
        safeTotalPages - 2,
        safeTotalPages - 1,
        safeTotalPages,
      ];
    }

    return [
      1,
      "...",
      safeCurrentPage - 1,
      safeCurrentPage,
      safeCurrentPage + 1,
      "...",
      safeTotalPages,
    ];
  }, [safeCurrentPage, safeTotalPages, compact]);

  const canGoPrevious = safeCurrentPage > 1;
  const canGoNext = safeTotalPages > 0 && safeCurrentPage < safeTotalPages;

  const handlePageChange = useCallback(
    (page) => {
      if (
        !onPageChange ||
        page < 1 ||
        page > safeTotalPages ||
        page === safeCurrentPage
      ) {
        return;
      }
      onPageChange(page);
    },
    [onPageChange, safeTotalPages, safeCurrentPage]
  );

  const handleRowsChange = useCallback(
    (event) => {
      if (onRowsPerPageChange) {
        onRowsPerPageChange(Number(event.target.value));
      }
    },
    [onRowsPerPageChange]
  );

  const displayTotal = totalDisplayItems ?? totalItems;

  return (
    <div
      className={`flex w-full flex-col gap-2.5 border-t border-slate-200/80 bg-white px-3.5 py-2.5 sm:px-4 md:flex-row md:items-center md:justify-between font-['Inter',sans-serif] ${className}`}
    >
      {/* Results Count Text */}
      <p className="whitespace-nowrap text-[11px] text-slate-500 md:text-left font-normal select-none">
        {totalItems === 0 ? (
          "No results found"
        ) : (
          <>
            Showing{" "}
            <span className="font-medium text-slate-700">
              {startItem}–{endItem}
            </span>{" "}
            of{" "}
            <span className="font-medium text-slate-700">
              {displayTotal.toLocaleString()}
            </span>{" "}
            {itemLabel}
          </>
        )}
      </p>

      {/* Pagination Controls */}
      <div className="flex w-full items-center justify-center gap-1.5 sm:gap-2 md:w-auto">
        <button
          type="button"
          disabled={!canGoPrevious}
          onClick={() => handlePageChange(safeCurrentPage - 1)}
          aria-label="Previous page"
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft size={14} strokeWidth={1.8} />
        </button>

        <div className="flex items-center gap-1">
          {pages.map((page, index) => {
            if (page === "...") {
              return (
                <span
                  key={`dots-${index}`}
                  className="flex h-7 w-5 items-center justify-center text-[11px] text-slate-400 select-none"
                >
                  ...
                </span>
              );
            }

            const isActive = safeCurrentPage === page;

            return (
              <button
                key={page}
                type="button"
                onClick={() => handlePageChange(page)}
                aria-label={`Page ${page}`}
                aria-current={isActive ? "page" : undefined}
                className={`flex h-7 min-w-7 items-center justify-center cursor-pointer rounded-md px-1.5 text-[11px] transition-all select-none ${
                  isActive
                    ? "bg-[#005DF6] text-white shadow-2xs font-medium"
                    : "text-slate-600 font-normal hover:bg-slate-100/80 hover:text-slate-800"
                }`}
              >
                {page}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!canGoNext}
          onClick={() => handlePageChange(safeCurrentPage + 1)}
          aria-label="Next page"
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronRight size={14} strokeWidth={1.8} />
        </button>

        {showPageSize && onRowsPerPageChange && (
          <div className="flex shrink-0 items-center ml-1 sm:ml-2">
            <span className="mr-1.5 hidden text-[11px] text-slate-400 lg:block font-normal select-none">
              per page
            </span>

            <div className="relative">
              <select
                value={safeRowsPerPage}
                onChange={handleRowsChange}
                aria-label="Rows per page"
                className="h-7 cursor-pointer appearance-none rounded-md border border-slate-200 bg-white px-2 pr-6 text-[11px] text-slate-600 outline-none transition-all hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/20 font-normal"
              >
                {normalizedPageSizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={12}
                className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(CommonPagination);
