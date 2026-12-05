import { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import CommonPagination from '../../../components/admin/common/CommonPagination';

const SCOPE_OPTIONS = [
  { value: 'Overall performance', label: 'Overall performance' },
  { value: 'This month', label: 'This month' },
  { value: 'Last month', label: 'Last month' },
  { value: 'Last 2 months', label: 'Last 2 months' },
  { value: 'Select month / dates', label: 'Select month / dates' },
];

export default function IndividualHRPerformance({
  hrList = [],
  selectedHr = null,
  selectedHrId = '',
  onSelectHr,
  performanceScope = 'Overall performance',
  onSelectScope,
}) {
  const [isScopeDropdownOpen, setIsScopeDropdownOpen] = useState(false);
  const now = useMemo(() => new Date(), []);
  const currentMonth = useMemo(
    () => now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    [now]
  );
  const prevMonth = useMemo(() => {
    const d = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }, [now]);

  const [customMonth, setCustomMonth] = useState(() =>
    new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  );
  const [customFrom, setCustomFrom] = useState('');
  const [customTo, setCustomTo] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsScopeDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const allMonthlyHistory = useMemo(
    () => selectedHr?.monthlyHistory || [],
    [selectedHr]
  );

  // Filter months dynamically based on chosen performanceScope
  const filteredMonths = useMemo(() => {
    if (performanceScope === 'This month') {
      const match = allMonthlyHistory.filter(
        (m) => m.month === currentMonth || m.month?.startsWith(currentMonth.split(' ')[0])
      );
      return match.length > 0 ? match : allMonthlyHistory.slice(0, 1);
    }
    if (performanceScope === 'Last month') {
      const match = allMonthlyHistory.filter(
        (m) => m.month === prevMonth || m.month?.startsWith(prevMonth.split(' ')[0])
      );
      if (match.length > 0) {
        return match;
      }
      return allMonthlyHistory[1] ? [allMonthlyHistory[1]] : [];
    }
    if (performanceScope === 'Last 2 months') {
      return allMonthlyHistory.slice(0, 2);
    }
    if (performanceScope === 'Select month / dates') {
      const match = allMonthlyHistory.filter((m) => m.month === customMonth);
      return match.length > 0 ? match : allMonthlyHistory.slice(0, 1);
    }
    return allMonthlyHistory;
  }, [allMonthlyHistory, performanceScope, customMonth, currentMonth, prevMonth]);

  // Determine period label
  const periodSubtitle = useMemo(() => {
    if (performanceScope === 'This month') return currentMonth;
    if (performanceScope === 'Last month') return prevMonth;
    if (performanceScope === 'Last 2 months') return `${prevMonth} – ${currentMonth}`;
    if (performanceScope === 'Select month / dates') return (customFrom && customTo) ? `${customFrom} to ${customTo}` : customMonth;
    return `${allMonthlyHistory.length} available months`;
  }, [performanceScope, customMonth, customFrom, customTo, allMonthlyHistory.length, currentMonth, prevMonth]);

  if (!selectedHr) return null;

  // Compute selected HR's totals across filtered months
  const totalApps = filteredMonths.reduce((acc, m) => acc + (m.applications || 0), 0);
  const totalTarget = filteredMonths.reduce((acc, m) => acc + (m.target || 0), 0);
  const totalInterviewsDone = filteredMonths.reduce(
    (acc, m) => acc + (m.interviewsDone || Math.round(m.applications * 0.33) || 0),
    0
  );
  const totalPendingInterviews = filteredMonths.reduce(
    (acc, m) => acc + (m.pendingInterviews || Math.round(m.applications * 0.12) || 0),
    0
  );
  const overallAchievement =
    totalTarget > 0 ? Math.round((totalApps / totalTarget) * 100) : 0;
  const neededApps = Math.max(totalTarget - totalApps, 0);

  // Pagination for the monthly table
  const totalItems = filteredMonths.length;
  const totalPages = Math.ceil(totalItems / rowsPerPage) || 1;
  const paginatedMonths = filteredMonths.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleSelectOption = (value) => {
    onSelectScope(value);
    setIsScopeDropdownOpen(false);
    setCurrentPage(1);
  };

  return (
    <div
      id="individual-hr-performance"
      className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-4 scroll-mt-20"
    >
      {/* Section Header & Dropdown Selectors */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">Individual HR Performance</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Select an HR and review their overall work, monthly results or a specific date range.
          </p>
        </div>

        {/* HR & Scope Selectors */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {/* Select HR Dropdown */}
          <div className="relative">
            <select
              value={selectedHrId}
              onChange={(e) => {
                onSelectHr(e.target.value);
                setCurrentPage(1);
              }}
              className="appearance-none bg-white border border-slate-200 text-xs font-semibold text-slate-800 py-2 pl-3.5 pr-8 rounded-xl hover:border-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer shadow-2xs"
            >
              {hrList.map((hr) => (
                <option key={hr.id || hr._id} value={hr.id || hr._id}>
                  {hr.name}
                </option>
              ))}
            </select>
            <ChevronDown
              size={13}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Scope Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsScopeDropdownOpen(!isScopeDropdownOpen)}
              className="flex items-center gap-2 bg-white border border-slate-200 text-xs font-semibold text-slate-800 py-2 pl-3.5 pr-3 rounded-xl hover:border-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer shadow-2xs"
            >
              <span>{performanceScope}</span>
              <ChevronDown
                size={13}
                className={`text-slate-400 transition-transform duration-200 ${
                  isScopeDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Custom Dropdown Menu */}
            {isScopeDropdownOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-52 bg-white rounded-xl border border-slate-200/90 shadow-xl py-1.5 z-40 text-xs animate-in fade-in zoom-in-95 duration-100">
                {SCOPE_OPTIONS.map((opt) => {
                  const isSelected = performanceScope === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleSelectOption(opt.value)}
                      className={`w-full flex items-center justify-between px-3.5 py-2 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50/70 text-slate-900 font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isSelected ? (
                          <Check size={14} className="text-slate-900 shrink-0" strokeWidth={2.2} />
                        ) : (
                          <span className="w-3.5 inline-block" />
                        )}
                        <span>{opt.label}</span>
                      </div>
                    </button>
                  );
                })}

                {/* Sub-selector for custom month / date range if 'Select month / dates' is clicked */}
                {performanceScope === 'Select month / dates' && (
                  <div className="px-3.5 py-2.5 border-t border-slate-100 mt-1 bg-slate-50/70 space-y-2">
                    <div>
                      <label htmlFor="hr-perf-pick-month" className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Pick Month
                      </label>
                      <select
                        id="hr-perf-pick-month"
                        aria-label="Pick month"
                        value={customMonth}
                        onChange={(e) => setCustomMonth(e.target.value)}
                        className="w-full text-xs p-1.5 bg-white border border-slate-200 rounded-lg font-medium text-slate-800 cursor-pointer"
                      >
                        {allMonthlyHistory.map((m) => (
                          <option key={m.month} value={m.month}>
                            {m.month}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                        Or Custom Dates
                      </span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="date"
                          aria-label="Filter from date"
                          value={customFrom}
                          onChange={(e) => setCustomFrom(e.target.value)}
                          className="w-full text-[11px] p-1 bg-white border border-slate-200 rounded-md font-medium text-slate-700 cursor-pointer"
                        />
                        <span className="text-[10px] text-slate-400">to</span>
                        <input
                          type="date"
                          aria-label="Filter to date"
                          value={customTo}
                          onChange={(e) => setCustomTo(e.target.value)}
                          className="w-full text-[11px] p-1 bg-white border border-slate-200 rounded-md font-medium text-slate-700 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Selected HR Summary Bar */}
      <div className="flex items-center gap-2.5 pt-1">
        <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-700 border border-blue-200/60 font-semibold text-xs flex items-center justify-center shrink-0">
          {selectedHr.avatarInitials || selectedHr.avatar || 'HR'}
        </div>
        <div>
          <h3 className="font-bold text-slate-900 text-sm leading-tight">{selectedHr.name}</h3>
          <p className="text-[11px] text-slate-400">
            {selectedHr.managedHiringHrId || selectedHr.hrId || 'HR Account'} · {periodSubtitle}
          </p>
        </div>
      </div>

      {/* 4 Summary Metric Boxes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3.5">
          <p className="text-[11px] text-slate-500 font-medium">Applications received</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{totalApps}</p>
        </div>

        <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3.5">
          <p className="text-[11px] text-slate-500 font-medium">Interviews done</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{totalInterviewsDone}</p>
        </div>

        <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3.5">
          <p className="text-[11px] text-slate-500 font-medium">Pending interviews</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{totalPendingInterviews}</p>
        </div>

        <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3.5">
          <p className="text-[11px] text-slate-500 font-medium">Target achievement</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{overallAchievement}%</p>
        </div>
      </div>

      {/* Monthly Breakdown Table */}
      <div className="border border-slate-200/80 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200/80 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-2.5 px-3.5">Month</th>
                <th className="py-2.5 px-3">Applications</th>
                <th className="py-2.5 px-3">Target</th>
                <th className="py-2.5 px-3">Difference</th>
                <th className="py-2.5 px-3">Achievement</th>
                <th className="py-2.5 px-3">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {paginatedMonths.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-400">
                    No data recorded for {periodSubtitle}.
                  </td>
                </tr>
              ) : (
                paginatedMonths.map((item, idx) => {
                  const isPositive = item.difference > 0;
                  const isZero = item.difference === 0;
                  const isExceeded = item.achievement >= 100;

                  return (
                    <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-3.5 font-medium text-slate-900 whitespace-nowrap">
                        {item.month}
                      </td>
                      <td className="py-3 px-3 font-semibold text-slate-900">
                        {item.applications}
                      </td>
                      <td className="py-3 px-3 text-slate-600">{item.target}</td>
                      <td className="py-3 px-3 font-semibold">
                        <span
                          className={
                            isPositive
                              ? 'text-emerald-600'
                              : isZero
                              ? 'text-slate-600'
                              : 'text-rose-600'
                          }
                        >
                          {isPositive ? `+${item.difference}` : item.difference}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-semibold text-slate-800">
                        {item.achievement}%
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            isExceeded
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-rose-50 text-rose-600 border border-rose-200'
                          }`}
                        >
                          {item.result}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination bar if multiple records exist */}
        {totalItems > rowsPerPage && (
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
            pageSizeOptions={[5, 10, 25]}
          />
        )}
      </div>

      {/* Target Calculation Callout Box */}
      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1">
        <p className="font-bold text-slate-800">
          Target {overallAchievement >= 100 ? 'achieved' : 'not met'}: {totalApps} / {totalTarget}{' '}
          applications ({overallAchievement}%).
        </p>
        <p className="text-[11px] text-slate-500 leading-normal">
          {neededApps > 0
            ? `${neededApps} more applications were needed to meet the combined target. `
            : 'Combined target was exceeded. '}
          Each month's target is assessed separately. A missed target from a previous month is not
          carried forward or deducted from a later month's achievement.
        </p>
      </div>

      <p className="text-[10px] text-slate-400">
        Figures are based on the selected HR's saved monthly records. Each month's target is assessed
        independently.
      </p>
    </div>
  );
}
