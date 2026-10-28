import React, { useMemo } from "react";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

const PAGE_SIZES = [5, 10, 25, 50, 100, 500];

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
    onRowsPerPageChange(Number(event.target.value));
  };

  return (
    <div className={`flex w-full flex-col gap-4 border-t border-[#E5E7EB] bg-white px-4 py-4 sm:px-5 md:flex-row md:items-center md:justify-between ${className}`}>
      <p className="whitespace-nowrap text-sm text-gray-500 md:text-left">
        Showing <span className="font-medium  text-gray-700">{startItem}-{endItem}</span> of <span className="font-medium text-gray-700">{totalItems.toLocaleString()}</span> results
      </p>

      <div className="flex w-full items-center justify-center gap-2 sm:gap-3 md:w-auto">
        <button
          type="button"
          disabled={!canGoPrevious}
          onClick={() => handlePageChange(currentPage - 1)}
          aria-label="Previous page"
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={18} strokeWidth={2} />
        </button>

        <div className="flex items-center gap-1">
          {pages.map((page, index) => {
            if (page === "...") {
              return (
                <span key={`dots-${index}`} className="flex h-9 w-7 items-center justify-center text-sm text-gray-400 sm:w-9">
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
                className={`flex h-9 min-w-9 items-center justify-center cursor-pointer rounded-lg px-2 text-sm font-medium transition sm:px-3 ${isActive ? "bg-[#2563EB] text-white" : "text-gray-600 hover:bg-gray-100"}`}
              >
                {page}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!canGoNext}
          onClick={() => handlePageChange(currentPage + 1)}
          aria-label="Next page"
          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition-all duration-200 hover:border-[#8DB4FF] hover:bg-[#EFF5FF] hover:text-[#2563EB] hover:shadow-[0_3px_8px_rgba(37,99,235,0.12)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-gray-200 disabled:hover:bg-white disabled:hover:text-gray-600 disabled:hover:shadow-none"
        >
          <ChevronRight size={18} strokeWidth={2} />
        </button>

        <div className="flex shrink-0 items-center">
          <span className="mr-2 hidden text-sm text-gray-500 lg:block">per page</span>

          <div className="relative">
            <select
              value={rowsPerPage}
              onChange={handleRowsChange}
              aria-label="Rows per page"
              className="h-9 cursor-pointer appearance-none rounded-lg border border-gray-200 bg-white px-2 pr-7 text-sm text-gray-600 outline-none transition-all duration-200 hover:border-[#8DB4FF] hover:bg-[#F8FAFF] hover:text-[#2563EB] focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] sm:px-3"
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size} className="cursor-pointer">
                  {size}
                </option>
              ))}
            </select>

            <ChevronDown size={14} className="pointer-events-none  absolute right-2 top-1/2 -translate-y-1/2 text-gray-500" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(CommonPagination);