import React from "react";
import { Search, Download } from "lucide-react";
import StatusDropdown from "./StatusDropdown";

export default function Toolbar({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  onExport,
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
      {/* Search Bar */}
      <div className="relative flex-1">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name, email, phone...."
          className="w-full h-10 pl-9 pr-3 rounded-xl border border-gray-200 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300"
        />
      </div>

      {/* Aligned Status Dropdown & Export Button for Mobile */}
      <div className="grid grid-cols-2 sm:flex gap-3 w-full sm:w-auto">
        <StatusDropdown value={statusFilter} onChange={onStatusChange} />
        <button
          type="button"
          onClick={onExport}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-[13.5px] font-semibold text-blue-600 transition hover:border-blue-600 hover:bg-blue-50 hover:text-blue-600"
        >
          <Download size={16} className="text-blue-500" />
          <span>Export</span>
        </button>
      </div>
    </div>
  );
}