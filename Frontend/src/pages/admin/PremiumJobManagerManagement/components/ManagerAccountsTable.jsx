import { useState, useMemo } from "react";
import { Search, ChevronDown, X, RotateCcw } from "lucide-react";
import ManagerPagination from "./ManagerPagination";

export default function ManagerAccountsTable({
  managers = [],
  hrAccounts = [],
  onViewManager,
  onEditManager,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // Calculate dynamic assigned HR count for each manager
  const managerAssignedCounts = useMemo(() => {
    const counts = {};
    hrAccounts.forEach((hr) => {
      if (hr.assignedManagerId) {
        counts[hr.assignedManagerId] = (counts[hr.assignedManagerId] || 0) + 1;
      }
      if (hr.assignedManagerMongoId) {
        counts[hr.assignedManagerMongoId] = (counts[hr.assignedManagerMongoId] || 0) + 1;
      }
    });
    return counts;
  }, [hrAccounts]);

  const filterKey = `${searchTerm}|${statusFilter}|${pageSize}`;
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);
  if (filterKey !== prevFilterKey) {
    setPrevFilterKey(filterKey);
    setCurrentPage(1);
  }

  // Filtered managers
  const filteredManagers = useMemo(() => {
    return managers.filter((m) => {
      const query = searchTerm.trim().toLowerCase();
      const name = (m.name || m.fullName || "").toLowerCase();
      const id = (m.id || m.managerID || "").toLowerCase();
      const email = (m.email || "").toLowerCase();
      const mobile = String(m.mobile || m.mobileNumber || "");

      const matchesSearch =
        !query ||
        name.includes(query) ||
        id.includes(query) ||
        email.includes(query) ||
        mobile.includes(query);

      const status = (m.status || "Active").toLowerCase();
      const matchesStatus =
        statusFilter === "all" || status === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [managers, searchTerm, statusFilter]);

  // Pagination slice
  const totalPages = Math.max(1, Math.ceil(filteredManagers.length / pageSize));
  const paginatedManagers = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredManagers.slice(startIndex, startIndex + pageSize);
  }, [filteredManagers, currentPage, pageSize]);

  const hasActiveFilters = Boolean(searchTerm.trim()) || statusFilter !== "all";

  const handleResetFilters = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden font-['Inter',sans-serif]">
      {/* Top Search & Filter Bar */}
      <div className="p-3 sm:p-4 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 bg-white">
        <div className="relative w-full sm:max-w-md">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search manager name, ID, email or mobile..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-slate-50/60 border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:bg-white transition-colors"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition-colors cursor-pointer"
              title="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="w-full sm:w-auto flex items-center justify-end gap-2.5">
          <div className="relative w-full sm:w-44">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full appearance-none pl-3 pr-8 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg text-slate-700 font-medium focus:outline-none focus:border-blue-500 cursor-pointer shadow-2xs"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <ChevronDown
              size={14}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-2.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1 cursor-pointer shrink-0"
              title="Reset all filters"
            >
              <RotateCcw size={12} />
              <span className="hidden xs:inline">Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/80 text-[10.5px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-wider select-none">
              <th className="py-3 px-3 sm:px-4">MANAGER</th>
              <th className="py-3 px-3">MANAGER ID</th>
              <th className="py-3 px-3">EMAIL</th>
              <th className="py-3 px-3">MOBILE</th>
              <th className="py-3 px-3">ACCOUNT CREATED</th>
              <th className="py-3 px-3 text-center">STATUS</th>
              <th className="py-3 px-3 text-center">ASSIGNED HRS</th>
              <th className="py-3 px-3 text-right">TOTAL APPLICATIONS</th>
              <th className="py-3 px-3 text-right">TODAY</th>
              <th className="py-3 px-3 text-right">THIS MONTH</th>
              <th className="py-3 px-3 text-right">THIS YEAR</th>
              <th className="py-3 px-3 sm:px-4 text-center">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {paginatedManagers.length === 0 ? (
              <tr>
                <td colSpan={12} className="py-10 text-center">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <p className="text-slate-500 text-xs sm:text-sm font-medium">
                      No manager accounts found matching your filters.
                    </p>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="text-xs text-blue-600 hover:text-blue-800 font-semibold underline cursor-pointer"
                      >
                        Clear all filters
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              paginatedManagers.map((mgr) => {
                const assignedCount =
                  managerAssignedCounts[mgr.id] ??
                  managerAssignedCounts[mgr._id] ??
                  mgr.assignedHrs ??
                  0;
                return (
                  <tr
                    key={mgr.id || mgr._id}
                    className="hover:bg-slate-50/70 transition-colors group text-slate-700"
                  >
                    {/* Manager Name + Last Active */}
                    <td className="py-3 px-3 sm:px-4 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="font-semibold text-slate-900 group-hover:text-blue-600 transition-colors text-xs sm:text-[13px]">
                          {mgr.name || mgr.fullName}
                        </span>
                        <span className="text-[10px] text-slate-400 mt-0.5">
                          Last active {mgr.lastActive || "Recently"}
                        </span>
                      </div>
                    </td>

                    {/* Manager ID */}
                    <td className="py-3 px-3 whitespace-nowrap font-mono text-[11px] text-slate-600 font-medium">
                      {mgr.id || mgr.managerID}
                    </td>

                    {/* Email */}
                    <td className="py-3 px-3 whitespace-nowrap text-slate-600 text-xs">
                      {mgr.email}
                    </td>

                    {/* Mobile */}
                    <td className="py-3 px-3 whitespace-nowrap font-mono text-slate-600 text-xs">
                      {mgr.mobile || mgr.mobileNumber}
                    </td>

                    {/* Account Created */}
                    <td className="py-3 px-3 whitespace-nowrap text-slate-500 text-xs">
                      {mgr.accountCreated || "Recently"}
                    </td>

                    {/* Status */}
                    <td className="py-3 px-3 whitespace-nowrap text-center">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide border ${
                          mgr.status === "Active" || mgr.status === "active"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-slate-100 text-slate-600 border-slate-200"
                        }`}
                      >
                        {mgr.status}
                      </span>
                    </td>

                    {/* Assigned HRs */}
                    <td className="py-3 px-3 whitespace-nowrap text-center font-mono font-medium text-slate-800">
                      {assignedCount}
                    </td>

                    {/* Total Applications */}
                    <td className="py-3 px-3 whitespace-nowrap text-right font-mono font-medium text-slate-800">
                      {mgr.totalApplications ?? 0}
                    </td>

                    {/* Today */}
                    <td className="py-3 px-3 whitespace-nowrap text-right font-mono text-slate-700">
                      {mgr.today ?? 0}
                    </td>

                    {/* This Month */}
                    <td className="py-3 px-3 whitespace-nowrap text-right font-mono text-slate-700">
                      {mgr.thisMonth ?? 0}
                    </td>

                    {/* This Year */}
                    <td className="py-3 px-3 whitespace-nowrap text-right font-mono text-slate-700">
                      {mgr.thisYear ?? 0}
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-3 sm:px-4 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onViewManager?.(mgr)}
                          className="text-blue-600 hover:text-blue-800 font-semibold text-xs transition-colors cursor-pointer"
                        >
                          View
                        </button>
                        <button
                          type="button"
                          onClick={() => onEditManager?.(mgr)}
                          className="text-slate-500 hover:text-slate-800 font-semibold text-xs transition-colors cursor-pointer"
                        >
                          Edit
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

      {/* Pagination Footer */}
      <ManagerPagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalItems={filteredManagers.length}
        onPageChange={(page) => setCurrentPage(page)}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setCurrentPage(1);
        }}
      />
    </div>
  );
}
