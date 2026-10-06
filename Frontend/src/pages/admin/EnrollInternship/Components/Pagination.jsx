import React from "react";
import { ChevronDown } from "lucide-react";

export default function Pagination({
  currentPage,
  totalPages,
  totalRows,
  startIdx,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  rowsPerPageOptions = [10, 20, 50],
}) {
  const endIdx = Math.min(startIdx + rowsPerPage, totalRows);
  const showingStart = totalRows === 0 ? 0 : startIdx + 1;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4 pt-3 border-t border-gray-50">
      <p className="text-xs text-gray-400">
        Showing {showingStart} to {endIdx} of {totalRows} Recruiters
      </p>

      <div className="flex items-center gap-2">
        {/* Previous Page Button */}
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-200 text-gray-400 disabled:opacity-40 hover:bg-gray-50"
        >
          <ChevronDown size={14} className="rotate-90" />
        </button>

        {/* Page Number Buttons */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={`w-8 h-8 flex items-center justify-center rounded-md text-xs font-medium transition-colors ${
              p === currentPage
                ? "bg-blue-600 text-white"
                : "text-gray-500 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            {p}
          </button>
        ))}

        {/* Next Page Button */}
        <button
          type="button"
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-200 text-gray-400 disabled:opacity-40 hover:bg-gray-50"
        >
          <ChevronDown size={14} className="-rotate-90" />
        </button>

        {/* Rows Per Page Selector */}
        <div className="flex items-center gap-1.5 ml-2 text-xs text-gray-400">
          <span className="hidden sm:inline">Rows per page:</span>
          <select
            value={rowsPerPage}
            onChange={(e) => {
              onRowsPerPageChange(Number(e.target.value));
              onPageChange(1); // reset to page 1 on rows change
            }}
            className="border border-gray-200 rounded-md h-8 px-2 text-gray-500 bg-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            {rowsPerPageOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}