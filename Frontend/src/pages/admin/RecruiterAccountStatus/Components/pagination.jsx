import React from 'react';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
export default function Pagination({ from, to, total, page, pageCount, onPageChange, rowsPerPage, onRowsPerPageChange, rowsPerPageOptions = [10, 13, 25, 50], }) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-4">
      <p className="text-sm text-gray-500"> Showing {from} to {to} of {total} recruiters. </p>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          <button
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page === 1}
            className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-200 text-gray-400 disabled:opacity-50 hover:bg-gray-50"
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={`w-8 h-8 flex items-center justify-center rounded-md text-sm font-medium ${
                p === page ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              {p}
            </button>
          ))}

          <button
            onClick={() => onPageChange(Math.min(pageCount, page + 1))}
            disabled={page === pageCount}
            className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-200 text-gray-400 disabled:opacity-50 hover:bg-gray-50"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          Rows per page:
          <div className="relative">
            <select
              value={rowsPerPage}
              onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
              className="appearance-none border border-gray-200 rounded-md pl-2 pr-6 py-1 text-sm text-gray-700 bg-white focus:outline-none"
            >
              {rowsPerPageOptions.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
          </div> </div> </div> </div> ); }