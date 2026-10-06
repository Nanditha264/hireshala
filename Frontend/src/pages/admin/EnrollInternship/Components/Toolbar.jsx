import React from "react";
import { Download } from "lucide-react";
import StatusDropdown from "./StatusDropdown";
import AdminSearchBar from "../../../../components/admin/common/AdminSearchBar";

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
      <AdminSearchBar
        value={search}
        onChange={(e) => onSearchChange(e.target ? e.target.value : e)}
        onClear={() => onSearchChange("")}
        placeholder="Search by name, email, phone...."
        className="flex-1"
      />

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