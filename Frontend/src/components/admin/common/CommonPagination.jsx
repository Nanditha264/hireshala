import React, { useMemo } from "react";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

const PAGE_SIZES = [10, 25, 50, 100, 500, 1000];

const CommonPagination = ({
  currentPage = 1,
  totalPages = 0,
  totalItems = 0,
  rowsPerPage = 10,
  onPageChange,
  onRowsPerPageChange,
  pageSizeOptions = PAGE_SIZES,
  className = "",
}) => {
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;
  const endItem = Math.min(currentPage * rowsPerPage, totalItems);

  const pages = useMemo(() => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    if (currentPage <= 3) {
      return [1, 2, 3, 4, "...", totalPages];
    }

    if (currentPage >= totalPages - 2) {
      return [1, "...", totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }

    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
  }, [currentPage, totalPages]);

  const canGoPrevious = currentPage > 1;
  const canGoNext = totalPages > 0 && currentPage < totalPages;

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    onPageChange(page);
  };

  const handleRowsChange = (event) => {
    if (onRowsPerPageChange) {
      onRowsPerPageChange(Number(event.target.value));
    }
  };

  return (
    <div
      className={`flex w-full flex-col gap-2.5 border-t border-slate-200/80 bg-white px-3.5 py-2.5 sm:px-4 md:flex-row md:items-center md:justify-between font-['Inter',sans-serif] ${className}`}
    >
      {/* Results Count Text - Compact & Clear */}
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
              {totalItems.toLocaleString()}
            </span>{" "}
            results
          </>
        )}
      </p>

      {/* Pagination Controls - Refined Text Size & Alignment */}
      <div className="flex w-full items-center justify-center gap-1.5 sm:gap-2 md:w-auto">
        {/* Previous Button */}
        <button
          type="button"
          disabled={!canGoPrevious}
          onClick={() => handlePageChange(currentPage - 1)}
          aria-label="Previous page"
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft size={14} strokeWidth={1.8} />
        </button>

        {/* Page Number Buttons */}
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

            const isActive = currentPage === page;

            return (
              <button
                key={page}
                type="button"
                onClick={() => handlePageChange(page)}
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

        {/* Next Button */}
        <button
          type="button"
          disabled={!canGoNext}
          onClick={() => handlePageChange(currentPage + 1)}
          aria-label="Next page"
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronRight size={14} strokeWidth={1.8} />
        </button>

        {/* Rows per page selector */}
        {onRowsPerPageChange && (
          <div className="flex shrink-0 items-center ml-1 sm:ml-2">
            <span className="mr-1.5 hidden text-[11px] text-slate-400 lg:block font-normal select-none">
              per page
            </span>

            <div className="relative">
              <select
                value={rowsPerPage}
                onChange={handleRowsChange}
                aria-label="Rows per page"
                className="h-7 cursor-pointer appearance-none rounded-md border border-slate-200 bg-white px-2 pr-6 text-[11px] text-slate-600 outline-none transition-all hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/20 font-normal"
              >
                {pageSizeOptions.map((size) => (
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