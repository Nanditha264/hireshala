import React, { memo, useState, useRef, useEffect, useMemo } from "react";
import {
  Calendar,
  RotateCcw,
  Download,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet,
  FileText,
  Check,
  X,
} from "lucide-react";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DAY_NAMES = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

/**
 * Format "YYYY-MM-DD" -> "01 Jan 2025"
 */
const formatDateDisplay = (dateStr) => {
  if (!dateStr) return "";
  const parts = dateStr.split("-").map(Number);
  if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  const day = String(parts[2]).padStart(2, "0");
  const month = date.toLocaleString("en-US", { month: "short" });
  return `${day} ${month} ${parts[0]}`;
};

const toDateString = (year, month, day) => {
  const m = String(month + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
};

/**
 * Visual Interactive Calendar Component
 */
const DateRangeCalendar = memo(function DateRangeCalendar({
  initialStartDate = "2025-01-01",
  initialEndDate = "2025-12-31",
  onApply,
  onClose,
}) {
  const [selectedStart, setSelectedStart] = useState(initialStartDate);
  const [selectedEnd, setSelectedEnd] = useState(initialEndDate);
  const [hoverDate, setHoverDate] = useState(null);

  const initialYear = initialStartDate
    ? parseInt(initialStartDate.split("-")[0], 10) || 2025
    : 2025;
  const initialMonth = initialStartDate
    ? (parseInt(initialStartDate.split("-")[1], 10) || 1) - 1
    : 0;

  const [currentView, setCurrentView] = useState({
    year: initialYear,
    month: initialMonth,
  });

  const handlePrevMonth = (e) => {
    e.stopPropagation();
    setCurrentView((prev) => {
      if (prev.month === 0) {
        return { year: prev.year - 1, month: 11 };
      }
      return { year: prev.year, month: prev.month - 1 };
    });
  };

  const handleNextMonth = (e) => {
    e.stopPropagation();
    setCurrentView((prev) => {
      if (prev.month === 11) {
        return { year: prev.year + 1, month: 0 };
      }
      return { year: prev.year, month: prev.month + 1 };
    });
  };

  const daysInMonth = useMemo(() => {
    return new Date(currentView.year, currentView.month + 1, 0).getDate();
  }, [currentView.year, currentView.month]);

  const firstDayOfWeek = useMemo(() => {
    return new Date(currentView.year, currentView.month, 1).getDay();
  }, [currentView.year, currentView.month]);

  // Click on a day to select start/end
  const handleDayClick = (day, e) => {
    e.stopPropagation();
    const clickedDate = toDateString(currentView.year, currentView.month, day);

    if (!selectedStart || (selectedStart && selectedEnd)) {
      setSelectedStart(clickedDate);
      setSelectedEnd(null);
      return;
    }

    if (selectedStart && !selectedEnd) {
      if (clickedDate < selectedStart) {
        setSelectedStart(clickedDate);
        setSelectedEnd(null);
      } else {
        setSelectedEnd(clickedDate);
      }
    }
  };

  // Quick Preset Selection
  const applyPreset = (preset, e) => {
    if (e) e.stopPropagation();
    let s = "";
    let eDate = "";

    if (preset === "today") {
      s = "2025-10-26";
      eDate = "2025-10-26";
      setCurrentView({ year: 2025, month: 9 });
    } else if (preset === "thisMonth") {
      s = "2025-10-01";
      eDate = "2025-10-31";
      setCurrentView({ year: 2025, month: 9 });
    } else if (preset === "thisYear") {
      s = "2025-01-01";
      eDate = "2025-12-31";
      setCurrentView({ year: 2025, month: 0 });
    } else if (preset === "all") {
      s = "";
      eDate = "";
    }

    setSelectedStart(s);
    setSelectedEnd(eDate);

    const formatted =
      s && eDate
        ? `${formatDateDisplay(s)}  →  ${formatDateDisplay(eDate)}`
        : "All Dates";

    onApply({ startDate: s, endDate: eDate, label: formatted });
  };

  const handleApplyClick = (e) => {
    if (e) e.stopPropagation();
    const s = selectedStart;
    const eDate = selectedEnd || selectedStart;

    const formatted =
      s && eDate
        ? `${formatDateDisplay(s)}  →  ${formatDateDisplay(eDate)}`
        : s
        ? `From ${formatDateDisplay(s)}`
        : "All Dates";

    onApply({ startDate: s, endDate: eDate, label: formatted });
  };

  // Build Day Cells
  const dayCells = [];
  for (let i = 0; i < firstDayOfWeek; i++) {
    dayCells.push(<div key={`empty-${i}`} className="h-8.5 w-8.5" />);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = toDateString(currentView.year, currentView.month, day);
    const isStart = selectedStart === dateStr;
    const isEnd = selectedEnd === dateStr;

    const activeEnd =
      selectedEnd || (hoverDate && hoverDate > selectedStart ? hoverDate : null);
    const isInRange =
      selectedStart &&
      activeEnd &&
      dateStr > selectedStart &&
      dateStr < activeEnd;

    dayCells.push(
      <button
        key={dateStr}
        type="button"
        onClick={(ev) => handleDayClick(day, ev)}
        onMouseEnter={() => {
          if (selectedStart && !selectedEnd) setHoverDate(dateStr);
        }}
        onMouseLeave={() => setHoverDate(null)}
        className={`h-8.5 w-8.5 text-xs font-semibold flex items-center justify-center transition-all cursor-pointer select-none relative ${
          isStart && (!selectedEnd || isEnd)
            ? "bg-[#0A58D0] text-white rounded-full shadow-2xs z-10"
            : isStart
            ? "bg-[#0A58D0] text-white rounded-l-full shadow-2xs z-10"
            : isEnd
            ? "bg-[#0A58D0] text-white rounded-r-full shadow-2xs z-10"
            : isInRange
            ? "bg-blue-100/80 text-[#0A58D0] rounded-none font-bold"
            : "text-slate-700 hover:bg-blue-50/80 hover:text-[#0A58D0] rounded-full"
        }`}
      >
        {day}
      </button>
    );
  }

  return (
    <div className="p-4 w-[320px] sm:w-[340px] bg-white">
      {/* Popover Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 uppercase tracking-wider">
          <Calendar className="w-4 h-4 text-[#0A58D0]" />
          <span>Select Date Range</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-6 h-6 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Quick Presets */}
      <div className="grid grid-cols-4 gap-1.5 my-3">
        {[
          { id: "today", label: "Today" },
          { id: "thisMonth", label: "Month" },
          { id: "thisYear", label: "2025" },
          { id: "all", label: "All Time" },
        ].map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={(ev) => applyPreset(p.id, ev)}
            className="py-1 px-1 rounded-lg text-[11px] font-semibold bg-slate-50 hover:bg-blue-50 hover:text-[#0A58D0] text-slate-600 border border-slate-200 transition-colors cursor-pointer text-center"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Visual Month Selector */}
      <div className="flex items-center justify-between px-1.5 py-1.5 bg-slate-50 rounded-xl mb-2.5 border border-slate-100">
        <button
          type="button"
          onClick={handlePrevMonth}
          className="w-7 h-7 rounded-lg hover:bg-white flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="text-xs font-bold text-slate-800">
          {MONTH_NAMES[currentView.month]} {currentView.year}
        </span>

        <button
          type="button"
          onClick={handleNextMonth}
          className="w-7 h-7 rounded-lg hover:bg-white flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Week Day Labels */}
      <div className="grid grid-cols-7 gap-1 text-center mb-1">
        {DAY_NAMES.map((d) => (
          <span
            key={d}
            className="text-[11px] font-bold text-slate-400 uppercase select-none"
          >
            {d}
          </span>
        ))}
      </div>

      {/* Calendar Days Grid */}
      <div className="grid grid-cols-7 gap-1 place-items-center">
        {dayCells}
      </div>

      {/* Range Status Bar */}
      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
        <div className="text-slate-600 truncate mr-2 font-medium">
          {selectedStart && selectedEnd ? (
            <span className="text-slate-800">
              {formatDateDisplay(selectedStart)} → {formatDateDisplay(selectedEnd)}
            </span>
          ) : selectedStart ? (
            <span className="text-[#0A58D0]">
              Start: {formatDateDisplay(selectedStart)}
            </span>
          ) : (
            <span className="text-slate-400">Click dates to select</span>
          )}
        </div>

        {/* Apply Button */}
        <button
          type="button"
          disabled={!selectedStart}
          onClick={handleApplyClick}
          className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-[#0A58D0] hover:bg-[#0848AA] disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold rounded-lg shadow-2xs transition-all cursor-pointer shrink-0"
        >
          <Check className="w-3.5 h-3.5" />
          <span>Apply</span>
        </button>
      </div>
    </div>
  );
});

/**
 * Main UserManagementHeader Component
 */
const UserManagementHeader = memo(function UserManagementHeader({
  subtitle = "View and manage all registered users on Hireshala.",
  dateRange = "01 Jan 2025  →  31 Dec 2025",
  onDateRangeChange,
  onResetAll,
  onExport,
}) {
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const exportMenuRef = useRef(null);
  const datePickerRef = useRef(null);

  // Close menus on outside click with detached element safety
  useEffect(() => {
    const handleClickOutside = (e) => {
      // If the clicked target was detached by a React re-render, don't close
      if (!document.contains(e.target)) return;

      if (
        exportMenuRef.current &&
        !exportMenuRef.current.contains(e.target)
      ) {
        setShowExportMenu(false);
      }
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(e.target)
      ) {
        setShowDatePicker(false);
      }
    };

    if (showExportMenu || showDatePicker) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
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
        {/* Interactive Visual Date Range Picker */}
        <div className="relative" ref={datePickerRef}>
          <button
            type="button"
            onClick={() => setShowDatePicker((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-medium shadow-2xs hover:shadow-xs transition-all cursor-pointer select-none ${
              showDatePicker
                ? "bg-white border-[#0A58D0] ring-2 ring-[#0A58D0]/15 text-slate-900"
                : "bg-white border border-[#E2E8F0] hover:border-slate-300 text-[#334155]"
            }`}
          >
            <Calendar className="w-4 h-4 text-[#0A58D0]" />
            <span className="font-semibold text-slate-800">{dateRange}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-[#94A3B8] transition-transform duration-200 ${
                showDatePicker ? "rotate-180 text-[#0A58D0]" : ""
              }`}
            />
          </button>

          {/* Visual Day-by-Day Calendar Popover */}
          {showDatePicker && (
            <div className="absolute right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 animate-in fade-in slide-in-from-top-1 duration-150 overflow-hidden">
              <DateRangeCalendar
                initialStartDate="2025-01-01"
                initialEndDate="2025-12-31"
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
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#BFDBFE] hover:bg-blue-50/70 active:scale-98 rounded-xl text-xs sm:text-[13px] font-semibold text-[#0A58D0] shadow-2xs transition-all cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#0A58D0]" />
          <span>Reset</span>
        </button>

        {/* Export Button with Dropdown */}
        <div className="relative" ref={exportMenuRef}>
          <button
            type="button"
            onClick={() => setShowExportMenu((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A58D0] hover:bg-[#0848AA] active:scale-98 text-white rounded-xl text-xs sm:text-[13px] font-semibold shadow-xs hover:shadow-md transition-all cursor-pointer"
          >
            <Download className="w-4 h-4 text-white" />
            <span>Export</span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-white/80 transition-transform ${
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
