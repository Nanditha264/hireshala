import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  rangeStart,
  rangeEnd,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 max-sm:justify-center max-sm:text-center">
      <span className="text-xs text-gray-500">
        Showing {rangeStart} to {rangeEnd} of {totalItems} recruiters.
      </span>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          className="flex h-7.5 w-7.5 items-center justify-center rounded border border-gray-200 bg-white text-xs font-semibold text-gray-500 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft strokeWidth={2} className="h-3.75 w-3.75" />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            className={`flex h-7.5 w-7.5 items-center justify-center rounded border text-xs font-semibold ${
              page === currentPage
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-gray-200 bg-white text-gray-500'
            }`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          className="flex h-7.5 w-7.5 items-center justify-center rounded border border-gray-200 bg-white text-xs font-semibold text-gray-500 disabled:cursor-not-allowed disabled:opacity-40"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
        >
          <ChevronRight strokeWidth={2} className="h-3.75 w-3.75" />
        </button>
      </div>

      <div className="flex items-center gap-2 text-xs text-gray-500">
        <span>Rows per page:</span>
        <select
          value={rowsPerPage}
          onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
          className="rounded border border-gray-200 bg-white px-2 py-1 text-xs text-gray-800 focus:outline-none"
        >
          {[10, 20, 30].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}