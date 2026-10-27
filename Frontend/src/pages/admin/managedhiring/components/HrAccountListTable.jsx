import React, { memo, useState, useMemo, useEffect } from "react";
import { Search, Download, ChevronDown, RotateCcw, X, Trash2 } from "lucide-react";
import CommonPagination from "../../../../components/admin/common/CommonPagination";
import { HR_STATUS_OPTIONS } from "../data/mockManagedHiringData";

const HrAccountListTable = memo(function HrAccountListTable({
  hrAccounts = [],
  onView,
  onEdit,
  onDelete,
  onExport,
}) {
  // Local isolated table filters
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All statuses");

  // Selection state
  const [selectedIds, setSelectedIds] = useState([]);

  // Local pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const hasActiveFilters = Boolean(
    searchQuery.trim() || statusFilter !== "All statuses"
  );

  // Filtering isolated strictly to this table
  const filteredAccounts = useMemo(() => {
    return hrAccounts.filter((hr) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          hr.name.toLowerCase().includes(q) ||
          hr.hrId.toLowerCase().includes(q) ||
          hr.email.toLowerCase().includes(q) ||
          hr.mobile.replace(/\s+/g, "").includes(q);
        if (!matches) return false;
      }

      if (statusFilter !== "All statuses" && hr.status !== statusFilter) {
        return false;
      }

      return true;
    });
  }, [hrAccounts, searchQuery, statusFilter]);

  // Reset page and selection when filters change
  useEffect(() => {
    setCurrentPage(1);
    setSelectedIds([]);
  }, [searchQuery, statusFilter]);

  // Clean, proper filter reset
  const handleReset = () => {
    setSearchQuery("");
    setStatusFilter("All statuses");
    setCurrentPage(1);
    setSelectedIds([]);
  };

  // Pagination calculation
  const totalItems = filteredAccounts.length;
  const totalPages = Math.ceil(totalItems / rowsPerPage) || 1;
  const paginatedAccounts = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredAccounts.slice(start, start + rowsPerPage);
  }, [filteredAccounts, currentPage, rowsPerPage]);

  // Selection handlers
  const isAllSelected =
    paginatedAccounts.length > 0 &&
    paginatedAccounts.every((hr) => selectedIds.includes(hr.id));

  const isSomeSelected =
    paginatedAccounts.some((hr) => selectedIds.includes(hr.id)) && !isAllSelected;

  const handleToggleAll = () => {
    if (isAllSelected) {
      const pageIds = new Set(paginatedAccounts.map((hr) => hr.id));
      setSelectedIds((prev) => prev.filter((id) => !pageIds.has(id)));
    } else {
      const pageIds = paginatedAccounts.map((hr) => hr.id);
      setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
    }
  };

  const handleToggleRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDeleteSelected = () => {
    const selectedHrs = hrAccounts.filter((h) => selectedIds.includes(h.id));
    if (onDelete && selectedHrs.length > 0) {
      onDelete(selectedHrs);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden font-['Inter',sans-serif]">
      {/* Table Header Section */}
      <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-800 tracking-tight">
            HR Account List
          </h2>
          <p className="text-xs text-slate-500 font-normal mt-0.5">
            Review account activity and manage HR access.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0 flex-wrap">
          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={handleDeleteSelected}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 hover:bg-rose-100/80 text-rose-600 border border-rose-200/80 rounded-lg text-xs font-normal shadow-2xs transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Selected ({selectedIds.length})</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onExport && onExport(filteredAccounts)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200/90 hover:bg-slate-50 hover:border-slate-300 rounded-lg text-xs font-normal text-slate-700 shadow-2xs transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Export Data</span>
          </button>
        </div>
      </div>

      {/* Local Search & Filter Toolbar */}
      <div className="p-3.5 sm:p-4 border-b border-slate-100 bg-[#FAFBFD] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Search bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, HR ID, email or mobile..."
            className="w-full h-9 pl-9 pr-8 rounded-lg bg-white border border-slate-200 text-xs font-normal text-slate-700 placeholder:text-slate-400 outline-none hover:border-slate-300 focus:border-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/15 transition-all shadow-2xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Status selector */}
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={`appearance-none h-9 pl-3 pr-8 rounded-lg text-xs font-normal transition-all shadow-2xs cursor-pointer outline-none ${statusFilter !== "All statuses"
                  ? "bg-blue-50/70 border border-[#005DF6]/40 text-[#005DF6] font-medium"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
            >
              {HR_STATUS_OPTIONS.map((st) => (
                <option key={st} value={st} className="text-slate-700 bg-white">
                  {st === "All statuses" ? "Status: All" : `Status: ${st}`}
                </option>
              ))}
            </select>
            <ChevronDown
              className={`w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${statusFilter !== "All statuses"
                  ? "text-[#005DF6]"
                  : "text-slate-400"
                }`}
            />
          </div>

          {/* Reset filter button */}
          <button
            type="button"
            onClick={handleReset}
            disabled={!hasActiveFilters}
            className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs font-normal transition-all shadow-2xs ${hasActiveFilters
                ? "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 cursor-pointer"
                : "bg-slate-50/80 border border-slate-200/60 text-slate-400 cursor-not-allowed opacity-60"
              }`}
          >
            <RotateCcw className="w-3 h-3 text-slate-400" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[960px]">
          <thead>
            <tr className="bg-[#FAFBFD] border-b border-slate-200/80 text-[11px] font-medium text-slate-500 uppercase tracking-wider">
              <th className="w-10 px-3.5 py-3 text-center">
                <input
                  type="checkbox"
                  aria-label="Select all HRs on this page"
                  checked={isAllSelected}
                  ref={(el) => {
                    if (el) el.indeterminate = isSomeSelected;
                  }}
                  onChange={handleToggleAll}
                  className="w-4 h-4 rounded border-slate-300 text-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/20 cursor-pointer accent-[#005DF6]"
                />
              </th>
              <th className="px-4 py-3">HR NAME / ID</th>
              <th className="px-4 py-3">EMAIL ID</th>
              <th className="px-4 py-3">MOBILE NO.</th>
              <th className="px-3 py-3 text-center">TODAY</th>
              <th className="px-3 py-3 text-center">THIS MONTH</th>
              <th className="px-3 py-3 text-center">THIS YEAR</th>
              <th className="px-3 py-3 text-center">ALL TIME</th>
              <th className="px-4 py-3 text-center">STATUS</th>
              <th className="px-4 py-3 text-center">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
            {paginatedAccounts.length === 0 ? (
              <tr>
                <td colSpan={10} className="py-12 text-center text-slate-400 font-normal">
                  No HR accounts found matching your search.
                </td>
              </tr>
            ) : (
              paginatedAccounts.map((hr) => {
                const isSelected = selectedIds.includes(hr.id);
                return (
                  <tr
                    key={hr.id}
                    className={`hover:bg-slate-50/70 transition-colors group ${isSelected ? "bg-blue-50/25" : ""
                      }`}
                  >
                    {/* Checkbox */}
                    <td className="w-10 px-3.5 py-3 text-center">
                      <input
                        type="checkbox"
                        aria-label={`Select ${hr.name}`}
                        checked={isSelected}
                        onChange={() => handleToggleRow(hr.id)}
                        className="w-4 h-4 rounded border-slate-300 text-[#005DF6] focus:ring-1 focus:ring-[#005DF6]/20 cursor-pointer accent-[#005DF6]"
                      />
                    </td>

                    {/* Name + ID */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">

                        <div>
                          <span className="font-medium text-slate-700 block leading-snug">
                            {hr.name}
                          </span>
                          <span className="text-[11px] text-slate-400 font-normal block leading-tight">
                            {hr.hrId}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="px-4 py-3 text-slate-600 font-normal whitespace-nowrap">
                      {hr.email}
                    </td>

                    {/* Mobile */}
                    <td className="px-4 py-3 text-slate-600 font-normal whitespace-nowrap">
                      {hr.mobile}
                    </td>

                    {/* Today */}
                    <td className="px-3 py-3 text-center font-medium text-slate-700 whitespace-nowrap">
                      {hr.today}
                    </td>

                    {/* This Month */}
                    <td className="px-3 py-3 text-center font-normal text-slate-600 whitespace-nowrap">
                      {hr.thisMonth}
                    </td>

                    {/* This Year */}
                    <td className="px-3 py-3 text-center font-normal text-slate-600 whitespace-nowrap">
                      {hr.thisYear}
                    </td>

                    {/* All Time */}
                    <td className="px-3 py-3 text-center font-normal text-slate-600 whitespace-nowrap">
                      {hr.allTime.toLocaleString()}
                    </td>

                    {/* Status Badge */}
                    <td className="px-4 py-3 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-normal border ${hr.status === "Active"
                            ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                            : "bg-slate-100 text-slate-500 border-slate-200"
                          }`}
                      >
                        {hr.status}
                      </span>
                    </td>

                    {/* Action buttons */}
                    <td className="px-4 py-3 text-center whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onView && onView(hr)}
                          className="px-2.5 py-1 text-[11px] font-normal text-[#005DF6] hover:text-[#004ECC] hover:bg-blue-50 border border-blue-200/80 rounded-md transition-all cursor-pointer shadow-2xs"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => onEdit && onEdit(hr)}
                          className="px-2.5 py-1 text-[11px] font-normal text-slate-600 hover:text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 rounded-md transition-all cursor-pointer shadow-2xs"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete && onDelete(hr)}
                          className="px-2.5 py-1 text-[11px] font-normal text-rose-500 hover:text-rose-700 hover:bg-rose-50 border border-rose-200/80 rounded-md transition-all cursor-pointer shadow-2xs"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Common Pagination */}
      <CommonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        rowsPerPage={rowsPerPage}
        onPageChange={setCurrentPage}
        onRowsPerPageChange={(size) => {
          setRowsPerPage(size);
          setCurrentPage(1);
        }}
      />
    </div>
  );
});

export default HrAccountListTable;
