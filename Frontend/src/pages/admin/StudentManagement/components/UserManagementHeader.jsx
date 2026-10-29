import React, { memo, useState, useRef, useEffect } from "react";
import {
  RotateCcw,
  Download,
  ChevronDown,
  FileSpreadsheet,
  FileText,
} from "lucide-react";
import { DateRangePickerPopover } from "../../../../components/admin/common";
export {
  formatDateDisplay,
  toIsoDateString,
} from "../../../../components/admin/common/DateRangePickerPopover";

/**
 * Main UserManagementHeader Component
 * Clean, lightweight, and uses reusable DateRangePickerPopover
 */
const UserManagementHeader = memo(function UserManagementHeader({
  subtitle = "View and manage all registered users on Hireshala.",
  dateRange = "12 Oct 2022",
  startDate = "",
  endDate = "",
  onDateRangeChange,
  onResetAll,
  onExport,
}) {
  const [showExportMenu, setShowExportMenu] = useState(false);
  const exportMenuRef = useRef(null);

  // Close export menu on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!document.contains(e.target)) return;
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target)) {
        setShowExportMenu(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowExportMenu(false);
      }
    };

    if (showExportMenu) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showExportMenu]);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1 font-['Inter',sans-serif]">
      {/* Subtitle on left */}
      <div>
        {subtitle && (
          <p className="text-xs sm:text-[13px] text-slate-500 font-normal">
            {subtitle}
          </p>
        )}
      </div>

      {/* Header Actions Toolbar */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 self-end sm:self-auto">
        {/* Reusable Date Range Picker */}
        <div className="w-[180px] sm:w-[210px]">
          <DateRangePickerPopover
            startDate={startDate}
            endDate={endDate}
            placeholder={dateRange || "Select Date Range"}
            alignRight={true}
            onApply={(range) => {
              if (onDateRangeChange) onDateRangeChange(range);
            }}
            onClear={() => {
              if (onDateRangeChange) {
                onDateRangeChange({ startDate: "", endDate: "", label: "" });
              }
            }}
          />
        </div>

        {/* Reset Button */}
        {onResetAll && (
          <button
            type="button"
            onClick={onResetAll}
            className="h-9 inline-flex items-center gap-1.5 px-3.5 bg-white border border-slate-200/90 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] rounded-xl text-xs font-medium text-slate-700 shadow-2xs transition-all cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
            <span>Reset</span>
          </button>
        )}

        {/* Export Button with Dropdown */}
        {onExport && (
          <div className="relative" ref={exportMenuRef}>
            <button
              type="button"
              onClick={() => setShowExportMenu((prev) => !prev)}
              className="h-9 inline-flex items-center gap-1.5 px-3.5 bg-[#005DF6] hover:bg-[#004ECC] active:scale-[0.98] text-white rounded-xl text-xs font-medium shadow-2xs hover:shadow-xs transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-white" />
              <span>Export</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-white/80 transition-transform duration-200 ${
                  showExportMenu ? "rotate-180" : ""
                }`}
              />
            </button>

            {showExportMenu && (
              <div className="absolute right-0 mt-1.5 w-44 bg-white border border-slate-200/90 rounded-xl shadow-xl py-1.5 z-40 animate-in fade-in slide-in-from-top-1 duration-150">
                <button
                  type="button"
                  onClick={() => {
                    setShowExportMenu(false);
                    onExport("csv");
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-normal text-slate-700 hover:bg-slate-50 hover:text-[#005DF6] transition-colors cursor-pointer text-left"
                >
                  <FileText className="w-4 h-4 text-slate-400" />
                  <span>Export as CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowExportMenu(false);
                    onExport("excel");
                  }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-normal text-slate-700 hover:bg-slate-50 hover:text-[#005DF6] transition-colors cursor-pointer text-left"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                  <span>Export as Excel</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
});

export default UserManagementHeader;

/**
 * Format a full range cleanly
 */
export const formatDateRangeLabel = (start, end) => {
  if (start && end) {
    if (start === end) return formatDateDisplay(start);
    return `${formatDateDisplay(start)} → ${formatDateDisplay(end)}`;
  }
  if (start) {
    return `From ${formatDateDisplay(start)}`;
  }
  if (end) {
    return `Until ${formatDateDisplay(end)}`;
  }
  return "All Dates";
};

/**
 * Dynamic Presets based on current system date
 */
export const getDynamicPresets = () => {
  const now = new Date();
  const todayStr = toIsoDateString(now);

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = toIsoDateString(yesterday);

  const d7 = new Date(now);
  d7.setDate(d7.getDate() - 6);
  const d7Str = toIsoDateString(d7);

  const d30 = new Date(now);
  d30.setDate(d30.getDate() - 29);
  const d30Str = toIsoDateString(d30);

  const thisMonthStart = toIsoDateString(new Date(now.getFullYear(), now.getMonth(), 1));
  const thisMonthEnd = toIsoDateString(new Date(now.getFullYear(), now.getMonth() + 1, 0));

  const lastMonthStart = toIsoDateString(new Date(now.getFullYear(), now.getMonth() - 1, 1));
  const lastMonthEnd = toIsoDateString(new Date(now.getFullYear(), now.getMonth(), 0));

  const thisYearStart = toIsoDateString(new Date(now.getFullYear(), 0, 1));
  const thisYearEnd = toIsoDateString(new Date(now.getFullYear(), 11, 31));

  return [
    { id: "today", label: "Today", start: todayStr, end: todayStr },
    { id: "yesterday", label: "Yesterday", start: yesterdayStr, end: yesterdayStr },
    { id: "last7", label: "Last 7 Days", start: d7Str, end: todayStr },
    { id: "last30", label: "Last 30 Da...", start: d30Str, end: todayStr },
    { id: "thisMonth", label: "This Month", start: thisMonthStart, end: thisMonthEnd },
    { id: "lastMonth", label: "Last Month", start: lastMonthStart, end: lastMonthEnd },
    { id: "thisYear", label: "This Year", start: thisYearStart, end: thisYearEnd },
    { id: "all", label: "All Time", start: "", end: "" },
  ];
};

/**
 * Standalone Date Field Box matching the reference UI exactly:
 * Start Date / End Date
 * [ 📅  12 Oct 2022                 v / ^ ]
 */
export const DateFieldBox = memo(function DateFieldBox({
  label,
  value,
  isActive = false,
  onClick,
  placeholder = "Select date",
  className = "",
}) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label className="text-xs font-semibold text-[#64748B] block">
          {label}
        </label>
      )}
      <button
        type="button"
        onClick={onClick}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl border text-left transition-all cursor-pointer select-none bg-white ${
          isActive
            ? "border-2 border-[#0A58D0] ring-3 ring-[#0A58D0]/10 shadow-xs"
            : "border border-[#E2E8F0] hover:border-slate-300 text-slate-800"
        }`}
      >
        <div className="flex items-center gap-3">
          <CalendarDays className="w-4 h-4 text-[#0A58D0] shrink-0" strokeWidth={2} />
          <span className="text-sm font-bold text-slate-800">
            {value ? formatDateDisplay(value) : placeholder}
          </span>
        </div>
        {isActive ? (
          <ChevronUp className="w-4 h-4 text-[#64748B] shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[#64748B] shrink-0" />
        )}
      </button>
    </div>
  );
});

/**
 * Visual Calendar Grid Component for Date Picking
 */
const MiniCalendarPicker = memo(function MiniCalendarPicker({
  selectedDate,
  onSelectDate,
}) {
  const parseDate = selectedDate || toIsoDateString(new Date());
  const initialYear = parseInt(parseDate.split("-")[0], 10) || new Date().getFullYear();
  const initialMonth = (parseInt(parseDate.split("-")[1], 10) || 1) - 1;

  const [view, setView] = useState({
    year: initialYear,
    month: initialMonth,
  });

  const [showYearSelect, setShowYearSelect] = useState(false);
  const [showMonthSelect, setShowMonthSelect] = useState(false);

  useEffect(() => {
    if (selectedDate) {
      const y = parseInt(selectedDate.split("-")[0], 10);
      const m = (parseInt(selectedDate.split("-")[1], 10) || 1) - 1;
      if (!isNaN(y) && !isNaN(m)) {
        setView({ year: y, month: m });
      }
    }
  }, [selectedDate]);

  const daysInMonth = useMemo(() => {
    return new Date(view.year, view.month + 1, 0).getDate();
  }, [view.year, view.month]);

  const firstDayOfWeek = useMemo(() => {
    return new Date(view.year, view.month, 1).getDay();
  }, [view.year, view.month]);

  const handlePrev = (e) => {
    e.stopPropagation();
    setView((prev) => {
      if (prev.month === 0) return { year: prev.year - 1, month: 11 };
      return { year: prev.year, month: prev.month - 1 };
    });
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setView((prev) => {
      if (prev.month === 11) return { year: prev.year + 1, month: 0 };
      return { year: prev.year, month: prev.month + 1 };
    });
  };

  const currentYear = new Date().getFullYear();
  const yearList = useMemo(() => {
    const list = [];
    for (let y = currentYear - 6; y <= currentYear + 3; y++) {
      list.push(y);
    }
    return list;
  }, [currentYear]);

  const dayCells = [];
  for (let i = 0; i < firstDayOfWeek; i++) {
    dayCells.push(<div key={`empty-${i}`} className="h-8 w-8" />);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = toIsoDateString(view.year, view.month, d);
    const isSelected = selectedDate === dateStr;
    dayCells.push(
      <button
        key={dateStr}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelectDate(dateStr);
        }}
        className={`h-8 w-8 text-xs font-semibold rounded-full flex items-center justify-center transition-all cursor-pointer ${
          isSelected
            ? "bg-[#0A58D0] text-white font-bold shadow-xs scale-105"
            : "text-slate-700 hover:bg-blue-50 hover:text-[#0A58D0]"
        }`}
      >
        {d}
      </button>
    );
  }

  return (
    <div className="p-3 bg-slate-50/90 rounded-2xl border border-slate-200/90 my-2 shadow-inner select-none animate-in fade-in duration-150">
      {/* Month & Year Bar */}
      <div className="flex items-center justify-between mb-2 px-1">
        <button
          type="button"
          onClick={handlePrev}
          className="w-7 h-7 rounded-lg hover:bg-white flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors shadow-2xs cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1">
          {/* Month Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowMonthSelect((prev) => !prev);
                setShowYearSelect(false);
              }}
              className="text-xs font-bold text-slate-800 hover:text-[#0A58D0] px-1.5 py-0.5 rounded cursor-pointer inline-flex items-center gap-0.5"
            >
              <span>{MONTH_NAMES[view.month]}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>
            {showMonthSelect && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl py-1 z-30 grid grid-cols-3 gap-1 p-1.5 w-44">
                {MONTH_NAMES.map((m, idx) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setView((prev) => ({ ...prev, month: idx }));
                      setShowMonthSelect(false);
                    }}
                    className={`text-[11px] font-medium py-1 px-1 rounded-md transition-colors ${
                      view.month === idx
                        ? "bg-[#0A58D0] text-white font-bold"
                        : "hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    {m.slice(0, 3)}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Year Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowYearSelect((prev) => !prev);
                setShowMonthSelect(false);
              }}
              className="text-xs font-bold text-slate-800 hover:text-[#0A58D0] px-1.5 py-0.5 rounded cursor-pointer inline-flex items-center gap-0.5"
            >
              <span>{view.year}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>
            {showYearSelect && (
              <div className="absolute top-full right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl py-1 z-30 max-h-40 overflow-y-auto w-24 p-1">
                {yearList.map((y) => (
                  <button
                    key={y}
                    type="button"
                    onClick={() => {
                      setView((prev) => ({ ...prev, year: y }));
                      setShowYearSelect(false);
                    }}
                    className={`w-full text-[11px] font-medium py-1 px-2 text-left rounded-md transition-colors ${
                      view.year === y
                        ? "bg-[#0A58D0] text-white font-bold"
                        : "hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    {y}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="w-7 h-7 rounded-lg hover:bg-white flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors shadow-2xs cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 gap-1 text-center mb-1">
        {DAY_NAMES.map((d) => (
          <span key={d} className="text-[10px] font-bold text-slate-400 uppercase select-none">
            {d}
          </span>
        ))}
      </div>

      {/* Days Matrix */}
      <div className="grid grid-cols-7 gap-1 place-items-center">
        {dayCells}
      </div>
    </div>
  );
});

/**
 * Visual Interactive DateRange Component matching screenshot UI 100%
 */
export const DateRangeCalendar = memo(function DateRangeCalendar({
  initialStartDate = "2022-10-12",
  initialEndDate = "2022-10-12",
  onApply,
  onClose,
}) {
  const [selectedStart, setSelectedStart] = useState(initialStartDate || "");
  const [selectedEnd, setSelectedEnd] = useState(initialEndDate || "");
  const [activeField, setActiveField] = useState(null); // null | "start" | "end"

  useEffect(() => {
    setSelectedStart(initialStartDate || "");
    setSelectedEnd(initialEndDate || "");
  }, [initialStartDate, initialEndDate]);

  const presets = useMemo(() => getDynamicPresets(), []);

  const applyPreset = (preset, e) => {
    if (e) e.stopPropagation();
    setSelectedStart(preset.start);
    setSelectedEnd(preset.end);
    setActiveField(null);
  };

  const handleApplyClick = (e) => {
    if (e) e.stopPropagation();
    const s = selectedStart;
    const eDate = selectedEnd || selectedStart;
    const label = formatDateRangeLabel(s, eDate);
    onApply({ startDate: s, endDate: eDate, label });
  };

  const handleClear = (e) => {
    if (e) e.stopPropagation();
    setSelectedStart("");
    setSelectedEnd("");
    setActiveField(null);
    onApply({ startDate: "", endDate: "", label: "All Dates" });
  };

  return (
    <div className="p-4 sm:p-5 w-[330px] sm:w-[360px] bg-white rounded-3xl shadow-2xl border border-slate-100 select-none">
      {/* 1. Header matching screenshot */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
            <CalendarDays className="w-4 h-4 text-[#0A58D0]" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800 tracking-tight leading-tight">
              Select Date Range
            </h4>
            <p className="text-[11px] text-slate-400 font-medium">
              Choose Start and End date
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Quick Presets 4x2 Grid matching screenshot */}
      <div className="grid grid-cols-4 gap-1.5 mb-2">
        {presets.slice(0, 4).map((p) => {
          const isActive = selectedStart === p.start && selectedEnd === p.end;
          return (
            <button
              key={p.id}
              type="button"
              onClick={(ev) => applyPreset(p, ev)}
              className={`py-2 px-1 rounded-xl text-[11px] font-semibold transition-all cursor-pointer text-center truncate ${
                isActive
                  ? "bg-blue-50 text-[#0A58D0] border border-[#0A58D0] font-bold shadow-2xs"
                  : "bg-white hover:bg-slate-50 text-[#334155] border border-slate-200/90"
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>
      <div className="grid grid-cols-4 gap-1.5 mb-4">
        {presets.slice(4).map((p) => {
          const isActive =
            p.id === "all"
              ? !selectedStart && !selectedEnd
              : selectedStart === p.start && selectedEnd === p.end;
          return (
            <button
              key={p.id}
              type="button"
              onClick={(ev) => applyPreset(p, ev)}
              className={`py-2 px-1 rounded-xl text-[11px] font-semibold transition-all cursor-pointer text-center truncate ${
                isActive
                  ? "bg-blue-50 text-[#0A58D0] border border-[#0A58D0] font-bold shadow-2xs"
                  : "bg-white hover:bg-slate-50 text-[#334155] border border-slate-200/90"
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* 3. Start Date Field Box */}
      <div className="space-y-3 mb-4">
        <div>
          <DateFieldBox
            label="Start Date"
            value={selectedStart}
            isActive={activeField === "start"}
            placeholder="Select start date"
            onClick={(e) => {
              e.stopPropagation();
              setActiveField((prev) => (prev === "start" ? null : "start"));
            }}
          />
          {activeField === "start" && (
            <MiniCalendarPicker
              selectedDate={selectedStart}
              onSelectDate={(newDate) => {
                setSelectedStart(newDate);
                setActiveField(null);
              }}
            />
          )}
        </div>

        {/* 4. End Date Field Box */}
        <div>
          <DateFieldBox
            label="End Date"
            value={selectedEnd}
            isActive={activeField === "end"}
            placeholder="Select end date"
            onClick={(e) => {
              e.stopPropagation();
              setActiveField((prev) => (prev === "end" ? null : "end"));
            }}
          />
          {activeField === "end" && (
            <MiniCalendarPicker
              selectedDate={selectedEnd}
              onSelectDate={(newDate) => {
                setSelectedEnd(newDate);
                setActiveField(null);
              }}
            />
          )}
        </div>
      </div>

      {/* 5. Footer Actions */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
        <button
          type="button"
          onClick={handleClear}
          className="px-3 py-1.5 hover:bg-slate-100 text-slate-600 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
        >
          Clear
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 text-slate-500 hover:text-slate-800 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!selectedStart}
            onClick={handleApplyClick}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#0A58D0] hover:bg-[#0848AA] disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold rounded-lg shadow-xs transition-all cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Apply</span>
          </button>
        </div>
      </div>
    </div>
  );
});

/**
 * Main UserManagementHeader Component
 */
const UserManagementHeader = memo(function UserManagementHeader({
  subtitle = "View and manage all registered users on Hireshala.",
  dateRange = "12 Oct 2022",
  startDate = "2022-10-12",
  endDate = "2022-10-12",
  onDateRangeChange,
  onResetAll,
  onExport,
}) {
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const exportMenuRef = useRef(null);
  const datePickerRef = useRef(null);

  // Close menus on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!document.contains(e.target)) return;

      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target)) {
        setShowExportMenu(false);
      }
      if (datePickerRef.current && !datePickerRef.current.contains(e.target)) {
        setShowDatePicker(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setShowExportMenu(false);
        setShowDatePicker(false);
      }
    };

    if (showExportMenu || showDatePicker) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showExportMenu, showDatePicker]);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-1">
      {/* Subtitle on left */}
      <div>
        {subtitle && (
          <p className="text-xs sm:text-[13px] text-[#64748B] font-normal">
            {subtitle}
          </p>
        )}
      </div>

      {/* Header Actions Toolbar */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 self-end sm:self-auto">
        {/* Modern Date Range Picker Trigger */}
        <div className="relative" ref={datePickerRef}>
          <button
            type="button"
            onClick={() => setShowDatePicker((prev) => !prev)}
            className={`h-10 inline-flex items-center gap-2 sm:gap-2.5 px-4 rounded-xl text-xs sm:text-[13px] font-semibold transition-all cursor-pointer select-none group bg-white shadow-2xs ${
              showDatePicker
                ? "border border-[#0A58D0] ring-2 ring-[#0A58D0]/10 text-slate-900"
                : "border border-slate-200 hover:border-slate-300 text-slate-800"
            }`}
          >
            <CalendarDays
              className="w-4 h-4 text-[#0A58D0] shrink-0"
              strokeWidth={2}
            />
            <span className="font-semibold text-slate-800 tracking-tight whitespace-nowrap">
              {dateRange}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 shrink-0 transition-transform duration-200 ${
                showDatePicker ? "rotate-180 text-[#0A58D0]" : ""
              }`}
            />
          </button>

          {/* Visual Day-by-Day Calendar Popover */}
          {showDatePicker && (
            <div className="absolute right-0 mt-2 bg-transparent z-50 animate-in fade-in slide-in-from-top-1 duration-150">
              <DateRangeCalendar
                initialStartDate={startDate}
                initialEndDate={endDate}
                onApply={(range) => {
                  if (onDateRangeChange) onDateRangeChange(range);
                  setShowDatePicker(false);
                }}
                onClose={() => setShowDatePicker(false)}
              />
            </div>
          )}
        </div>

        {/* Reset Button */}
        <button
          type="button"
          onClick={onResetAll}
          className="h-10 inline-flex items-center gap-1.5 px-4 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] rounded-xl text-xs sm:text-[13px] font-semibold text-slate-700 shadow-2xs transition-all cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
          <span>Reset</span>
        </button>

        {/* Export Button with Dropdown */}
        <div className="relative" ref={exportMenuRef}>
          <button
            type="button"
            onClick={() => setShowExportMenu((prev) => !prev)}
            className="h-10 inline-flex items-center gap-2 px-4 bg-[#0A58D0] hover:bg-[#0848AA] active:scale-[0.98] text-white rounded-xl text-xs sm:text-[13px] font-semibold shadow-xs hover:shadow transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-white" />
            <span>Export</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-white/80 transition-transform duration-200 ${
                showExportMenu ? "rotate-180" : ""
              }`}
            />
          </button>

          {showExportMenu && (
            <div className="absolute right-0 mt-1.5 w-44 bg-white border border-slate-200/90 rounded-xl shadow-xl py-1.5 z-40 animate-in fade-in slide-in-from-top-1 duration-150">
              <button
                type="button"
                onClick={() => {
                  setShowExportMenu(false);
                  if (onExport) onExport("csv");
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0A58D0] transition-colors cursor-pointer text-left"
              >
                <FileText className="w-4 h-4 text-slate-400" />
                <span>Export as CSV</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowExportMenu(false);
                  if (onExport) onExport("excel");
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0A58D0] transition-colors cursor-pointer text-left"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                <span>Export as Excel</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

export default UserManagementHeader;
