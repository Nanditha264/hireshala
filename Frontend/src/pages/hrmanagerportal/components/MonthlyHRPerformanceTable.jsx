import { useState } from 'react';
import { Search, ChevronDown, RotateCcw, Download } from 'lucide-react';
import CommonPagination from '../../../components/admin/common/CommonPagination';

const getStatusDetails = (pct) => {
  if (pct >= 100) {
    return {
      label: 'Target met',
      badgeClass: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    };
  }
  if (pct < 80) {
    return {
      label: 'Below target',
      badgeClass: 'bg-rose-50 text-rose-600 border border-rose-200',
    };
  }
  return {
    label: 'In progress',
    badgeClass: 'bg-amber-50 text-amber-700 border border-amber-200',
  };
};

export default function MonthlyHRPerformanceTable({
  hrList = [],
  reportPeriod = 'This month',
  searchQuery = '',
  onSearchChange,
  targetStatusFilter = 'All target statuses',
  onStatusFilterChange,
  onResetFilters,
  onExportCsv,
  onViewPosts,
  onSetTarget,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // Pagination calculation
  const totalItems = hrList.length;
  const totalPages = Math.ceil(totalItems / rowsPerPage) || 1;
  const paginatedList = hrList.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  return (
    <div
      id="monthly-hr-performance"
      className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-4 scroll-mt-20"
    >
      {/* Title & Description */}
      <div>
        <h2 className="text-base font-bold text-slate-900">Monthly HR Performance</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Application progress and interview activity for {reportPeriod}.
        </p>
      </div>

      {/* Search, Filter & Export CSV Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1 max-w-2xl">
          {/* Search input */}
          <div className="relative min-w-[220px] sm:min-w-[260px] flex-1">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              aria-label="Search HR name or HR ID"
              placeholder="Search HR name or HR ID..."
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full text-xs pl-8 pr-3 py-2 bg-slate-50/70 border border-slate-200 rounded-lg placeholder-slate-400 focus:bg-white focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Target Status Filter */}
          <div className="relative shrink-0">
            <select
              aria-label="Target status filter"
              value={targetStatusFilter}
              onChange={(e) => {
                onStatusFilterChange(e.target.value);
                setCurrentPage(1);
              }}
              className="appearance-none bg-slate-50/70 border border-slate-200 text-xs font-medium text-slate-700 py-2 pl-3 pr-8 rounded-lg hover:border-slate-300 focus:outline-none cursor-pointer"
            >
              <option value="All target statuses">All target statuses</option>
              <option value="In progress">In progress</option>
              <option value="Below target">Below target</option>
              <option value="Target met">Target met</option>
            </select>
            <ChevronDown
              size={13}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Reset button */}
          {(searchQuery || targetStatusFilter !== 'All target statuses') && (
            <button
              type="button"
              onClick={() => {
                onResetFilters();
                setCurrentPage(1);
              }}
              className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 px-2 py-1.5 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <RotateCcw size={12} />
              Reset filters
            </button>
          )}
        </div>

        {/* Export CSV button */}
        <button
          type="button"
          onClick={onExportCsv}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#003996] text-white hover:bg-blue-800 text-xs font-medium shadow-xs transition-colors shrink-0 cursor-pointer"
        >
          <Download size={13} />
          Export CSV
        </button>
      </div>

      {/* Performance Data Table */}
      <div className="border border-slate-200/80 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200/80 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-2.5 px-3.5">HR Account</th>
                <th className="py-2.5 px-3">Today</th>
                <th className="py-2.5 px-3">Applications</th>
                <th className="py-2.5 px-3">Interviews Done</th>
                <th className="py-2.5 px-3">Pending Interviews</th>
                <th className="py-2.5 px-3">Target</th>
                <th className="py-2.5 px-3 min-w-[140px]">Target Progress</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">View Job Posts</th>
                <th className="py-2.5 px-3 text-right">Set Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {paginatedList.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-slate-400 text-xs">
                    No HR accounts found matching your filters.
                  </td>
                </tr>
              ) : (
                paginatedList.map((hr) => {
                  const targetVal = hr.target || 0;
                  const appsVal = hr.applications || 0;
                  const pct = targetVal > 0 ? Math.round((appsVal / targetVal) * 100) : 0;
                  const statusInfo = getStatusDetails(pct);
                  const isBelow = pct < 80;

                  return (
                    <tr key={hr.id || hr.hrId} className="hover:bg-slate-50/70 transition-colors">
                      {/* HR Account with Avatar */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60 font-semibold text-[11px] flex items-center justify-center shrink-0">
                            {hr.avatarInitials || hr.avatar || 'HR'}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 text-xs leading-tight">
                              {hr.name}
                            </p>
                            <p className="text-[10px] text-slate-400">{hr.hrId}</p>
                          </div>
                        </div>
                      </td>

                      {/* Today */}
                      <td className="py-3 px-3 font-semibold text-slate-900">{hr.today || 0}</td>

                      {/* Applications */}
                      <td className="py-3 px-3 whitespace-nowrap">
                        <p className="font-bold text-slate-900">{appsVal}</p>
                        <p className="text-[10px] text-slate-400">Selected period</p>
                      </td>

                      {/* Interviews Done */}
                      <td className="py-3 px-3 whitespace-nowrap">
                        <p className="font-semibold text-slate-800">{hr.interviewsDone || 0}</p>
                        <p className="text-[10px] text-slate-400">Completed</p>
                      </td>

                      {/* Pending Interviews */}
                      <td className="py-3 px-3 whitespace-nowrap">
                        <p className="font-semibold text-slate-800">{hr.pendingInterviews || 0}</p>
                        <p className="text-[10px] text-slate-400">Awaiting completion</p>
                      </td>

                      {/* Target */}
                      <td className="py-3 px-3 whitespace-nowrap">
                        <p className="font-bold text-slate-900">{targetVal}</p>
                        <p className="text-[10px] text-slate-400">Combined target</p>
                      </td>

                      {/* Target Progress Bar */}
                      <td className="py-3 px-3">
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="font-bold text-slate-800">{pct}%</span>
                          <span className="text-[10px] text-slate-400">
                            {appsVal}/{targetVal}
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isBelow ? 'bg-amber-500' : 'bg-[#0066FF]'
                            }`}
                            style={{ width: `${Math.min(pct, 100)}%` }}
                          />
                        </div>
                      </td>

                      {/* Status Badge */}
                      <td className="py-3 px-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusInfo.badgeClass}`}
                        >
                          {statusInfo.label}
                        </span>
                      </td>

                      {/* View Job Posts link */}
                      <td className="py-3 px-3 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onViewPosts(hr)}
                          className="text-[#003996] hover:underline font-semibold text-xs inline-flex items-center gap-1 cursor-pointer"
                        >
                          View posts ({hr.jobPosts?.length || hr.jobPostsCount || 0})
                        </button>
                      </td>

                      {/* Set Target button */}
                      <td className="py-3 px-3 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onSetTarget(hr)}
                          className="px-2.5 py-1 rounded-md bg-[#003996] text-white hover:bg-blue-800 font-medium text-[11px] shadow-2xs transition-colors cursor-pointer"
                        >
                          Set Target
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Integrated Clean Pagination */}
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
          pageSizeOptions={[5, 10, 25, 50]}
        />
      </div>

      {/* Table Footer calculation formula info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-slate-400 gap-2 pt-0.5">
        <p>Showing {hrList.length} assigned HR accounts · {reportPeriod}</p>
        <p>Progress = applications in selected period ÷ combined target for that period</p>
      </div>
    </div>
  );
}
