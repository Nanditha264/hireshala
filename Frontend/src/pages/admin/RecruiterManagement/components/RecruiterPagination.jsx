import React, { useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PAGE_SIZES = [10, 20, 50, 100];

const RecruiterPagination = ({
  currentPage = 1,
  totalPages = 0,
  totalItems = 0,
  rowsPerPage = 10,
  onPageChange,
  onRowsPerPageChange,
}) => {
  const startItem =
    totalItems === 0
      ? 0
      : (currentPage - 1) * rowsPerPage + 1;

  const endItem = Math.min(
    currentPage * rowsPerPage,
    totalItems
  );

  const pages = useMemo(() => {
    if (totalPages <= 5) {
      return Array.from(
        { length: totalPages },
        (_, index) => index + 1
      );
    }

    if (currentPage <= 3) {
      return [1, 2, 3, 4, "...", totalPages];
    }

    if (currentPage >= totalPages - 2) {
      return [
        1,
        "...",
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  }, [currentPage, totalPages]);

  const canGoPrevious = currentPage > 1;
  const canGoNext =
    totalPages > 0 && currentPage < totalPages;

  const handlePageChange = (page) => {
    if (
      page < 1 ||
      page > totalPages ||
      page === currentPage
    ) {
      return;
    }

    onPageChange(page);
  };

  const handleRowsChange = (event) => {
    onRowsPerPageChange(Number(event.target.value));
  };

  return (
    <div
      className="
        flex w-full flex-col gap-4
        border-t border-gray-200
        px-4 py-4
        sm:px-5
        md:flex-row
        md:items-center
        md:justify-between
      "
    >
      {/* ================= RESULT COUNT ================= */}
      <p
        className="
          whitespace-nowrap
           text-sm text-gray-500
          md:text-left
        "
      >
        Showing{" "}
        <span className="font-medium text-gray-700">
          {startItem}-{endItem}
        </span>{" "}
        of{" "}
        <span className="font-medium text-gray-700">
          {totalItems.toLocaleString()}
        </span>{" "}
        results
      </p>

      {/* ================= CONTROLS ================= */}
      <div
        className="
          flex w-full items-center justify-center gap-2
          sm:gap-3
          md:w-auto
        "
      >
        {/* Previous */}
        <button
          type="button"
          disabled={!canGoPrevious}
          onClick={() =>
            handlePageChange(currentPage - 1)
          }
          aria-label="Previous page"
          className="
            flex h-9 w-9 shrink-0
            items-center justify-center
            rounded-lg
            border border-gray-200
            text-gray-600
            transition
            hover:bg-gray-50
            disabled:cursor-not-allowed
            disabled:opacity-40
          "
        >
          <ChevronLeft size={18} strokeWidth={2} />
        </button>

        {/* Pages */}
        <div className="flex items-center gap-1">
          {pages.map((page, index) => {
            if (page === "...") {
              return (
                <span
                  key={`dots-${index}`}
                  className="
                    flex h-9 w-7
                    items-center justify-center
                    text:-[10px]
                    md:text-sm text-gray-400
                    sm:w-9
                  "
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
                onClick={() =>
                  handlePageChange(page)
                }
                aria-current={
                  isActive ? "page" : undefined
                }
                className={`
                  flex h-9 min-w-9
                  items-center justify-center
                  rounded-lg
                  px-2
                  text-sm font-medium
                  transition
                  sm:px-3
                  ${
                    isActive
                      ? "bg-[#2563EB] text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }
                `}
              >
                {page}
              </button>
            );
          })}
        </div>

        {/* Next */}
        <button
          type="button"
          disabled={!canGoNext}
          onClick={() =>
            handlePageChange(currentPage + 1)
          }
          aria-label="Next page"
          className="
            flex h-9 w-9 shrink-0
            items-center justify-center
            rounded-lg
            border border-gray-200
            text-gray-600
            transition
            hover:bg-gray-50
            disabled:cursor-not-allowed
            disabled:opacity-40
          "
        >
          <ChevronRight size={18} strokeWidth={2} />
        </button>

        {/* Rows per page */}
        <div className="flex shrink-0 items-center">
          <span className="mr-2 hidden text-sm text-gray-500 lg:block">
            per page
          </span>

          <select
            value={rowsPerPage}
            onChange={handleRowsChange}
            aria-label="Rows per page"
            className="
              h-9
              rounded-lg
              border border-gray-200
              bg-white
              px-2
              md:text-sm text-gray-600
              outline-none
              transition
              focus:border-[#2563EB]
              focus:ring-1
              focus:ring-[#2563EB]
              sm:px-3
            "
          >
            {PAGE_SIZES.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default React.memo(RecruiterPagination);