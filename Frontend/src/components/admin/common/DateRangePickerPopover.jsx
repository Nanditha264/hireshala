import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  CalendarDays,
  Calendar,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  RotateCcw,
} from "lucide-react";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const DAY_NAMES = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

/**
 * Format ISO YYYY-MM-DD or existing string into "12 Oct 2025"
 */
export const formatDateDisplay = (isoStr) => {
  if (!isoStr) return "";
  const parts = String(isoStr).split("-");
  if (parts.length === 3) {
    const months = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];
    const day = parseInt(parts[2], 10);
    const month = months[parseInt(parts[1], 10) - 1] || parts[1];
    const year = parts[0];
    return `${day} ${month} ${year}`;
  }
  return isoStr;
};

/**
 * Converts Date object or (year, monthIndex, day) to "YYYY-MM-DD"
 */
export const toIsoDateString = (yearOrDate, monthIndex, day) => {
  if (yearOrDate instanceof Date) {
    const d = yearOrDate;
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const dayNum = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${dayNum}`;
  }
  const m = String(Number(monthIndex) + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${yearOrDate}-${m}-${d}`;
};

/**
 * User-facing summary label for date range trigger button
 */
export const formatDateRangeLabel = (start, end) => {
  if (start && end) {
    if (start === end) return formatDateDisplay(start);
    return `${formatDateDisplay(start)} - ${formatDateDisplay(end)}`;
  }
  if (start) {
    return `From ${formatDateDisplay(start)}`;
  }
  if (end) {
    return `Until ${formatDateDisplay(end)}`;
  }
  return "Select Date Range";
};

/**
 * Dynamic Presets anchored to current real-time year & date (or optional referenceDate)
 */
export const getDynamicPresets = (referenceDate = null) => {
  const now = referenceDate ? new Date(referenceDate) : new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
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

  const thisMonthStart = toIsoDateString(new Date(currentYear, currentMonth, 1));
  const thisMonthEnd = toIsoDateString(new Date(currentYear, currentMonth + 1, 0));

  const lastMonthStart = toIsoDateString(new Date(currentYear, currentMonth - 1, 1));
  const lastMonthEnd = toIsoDateString(new Date(currentYear, currentMonth, 0));

  const thisYearStart = toIsoDateString(new Date(currentYear, 0, 1));
  const thisYearEnd = toIsoDateString(new Date(currentYear, 11, 31));

  return [
    { id: "today", label: "Today", start: todayStr, end: todayStr },
    { id: "yesterday", label: "Yesterday", start: yesterdayStr, end: yesterdayStr },
    { id: "last7", label: "Last 7 Days", start: d7Str, end: todayStr },
    { id: "last30", label: "Last 30 Days", start: d30Str, end: todayStr },
    { id: "thisMonth", label: "This Month", start: thisMonthStart, end: thisMonthEnd },
    { id: "lastMonth", label: "Last Month", start: lastMonthStart, end: lastMonthEnd },
    { id: "thisYear", label: "This Year", start: thisYearStart, end: thisYearEnd },
    { id: "all", label: "All Time", start: "", end: "" },
  ];
};

/**
 * Input box for Start Date / End Date with inline clear icon and active ring
 */
const DateFieldBox = React.memo(function DateFieldBox({
  label,
  value,
  isActive = false,
  onClick,
  onClearDate,
  placeholder = "Select date",
}) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="text-[10px] font-medium text-slate-500 block">
          {label}
        </label>
      )}
      <div
        onClick={onClick}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-left transition-all cursor-pointer select-none bg-white ${
          isActive
            ? "border-2 border-[#005DF6] ring-2 ring-[#005DF6]/15 shadow-2xs"
            : "border border-slate-200 hover:border-slate-300 text-slate-800"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Calendar className="w-3.5 h-3.5 text-[#005DF6] shrink-0" strokeWidth={2} />
          <span
            className={`text-xs truncate ${
              value ? "text-slate-800 font-medium" : "text-slate-400 font-normal"
            }`}
          >
            {value ? formatDateDisplay(value) : placeholder}
          </span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {value && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (onClearDate) onClearDate();
              }}
              className="w-4 h-4 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              title="Clear this date"
            >
              <X className="w-3 h-3" />
            </button>
          )}
          {isActive ? (
            <ChevronUp className="w-3.5 h-3.5 text-[#005DF6]" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          )}
        </div>
      </div>
    </div>
  );
});

/**
 * Modern Interactive Mini Calendar with Range Highlighting
 */
const MiniCalendarPicker = React.memo(function MiniCalendarPicker({
  selectedDate,
  rangeStart,
  rangeEnd,
  defaultDate = null,
  onSelectDate,
}) {
  const currentDate = new Date();
  const parseDate = selectedDate || rangeStart || rangeEnd || defaultDate || toIsoDateString(currentDate);
  const initialYear = parseInt(parseDate.split("-")[0], 10) || currentDate.getFullYear();
  const initialMonth = (parseInt(parseDate.split("-")[1], 10) || (currentDate.getMonth() + 1)) - 1;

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

  const yearList = useMemo(() => {
    const list = [];
    for (let y = 2020; y <= 2030; y++) {
      list.push(y);
    }
    return list;
  }, []);

  // Today reference
  const todayStr = useMemo(() => toIsoDateString(new Date()), []);

  const dayCells = [];
  for (let i = 0; i < firstDayOfWeek; i++) {
    dayCells.push(<div key={`empty-${i}`} className="h-8 w-8" />);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = toIsoDateString(view.year, view.month, d);

    // Range calculation
    const effectiveStart = rangeStart && rangeEnd && rangeStart > rangeEnd ? rangeEnd : rangeStart;
    const effectiveEnd = rangeStart && rangeEnd && rangeStart > rangeEnd ? rangeStart : rangeEnd;

    const isStart = Boolean(effectiveStart && dateStr === effectiveStart);
    const isEnd = Boolean(effectiveEnd && dateStr === effectiveEnd);
    const isInRange = Boolean(
      effectiveStart && effectiveEnd && dateStr > effectiveStart && dateStr < effectiveEnd
    );
    const isSingleSelected = selectedDate === dateStr;
    const isToday = dateStr === todayStr;

    // Range styling
    let cellContainerStyle = "relative flex items-center justify-center h-8 w-8";
    if (isInRange) {
      cellContainerStyle += " bg-blue-50/80 text-blue-900";
    } else if (isStart && effectiveEnd && effectiveStart !== effectiveEnd) {
      cellContainerStyle += " bg-gradient-to-r from-transparent to-blue-50/80";
    } else if (isEnd && effectiveStart && effectiveStart !== effectiveEnd) {
      cellContainerStyle += " bg-gradient-to-l from-transparent to-blue-50/80";
    }

    let buttonStyle =
      "h-7 w-7 text-xs font-semibold rounded-full flex items-center justify-center transition-all cursor-pointer relative z-10 ";

    if (isStart || isEnd || isSingleSelected) {
      buttonStyle += "bg-[#0A58D0] text-white font-bold shadow-xs scale-105";
    } else if (isInRange) {
      buttonStyle += "text-[#0A58D0] font-bold hover:bg-blue-100/70";
    } else {
      buttonStyle += "text-slate-700 hover:bg-blue-50 hover:text-[#0A58D0]";
    }

    dayCells.push(
      <div key={dateStr} className={cellContainerStyle}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelectDate(dateStr);
          }}
          className={buttonStyle}
        >
          {d}
          {isToday && !isStart && !isEnd && (
            <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-[#0A58D0]" />
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="p-3 bg-slate-50/90 rounded-2xl border border-slate-200/90 my-2 select-none z-10 animate-in fade-in duration-150 relative">
      {/* Month & Year Bar */}
      <div className="flex items-center justify-between mb-2.5 px-1">
        <button
          type="button"
          onClick={handlePrev}
          className="w-7 h-7 rounded-lg hover:bg-white flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors shadow-2xs cursor-pointer"
          title="Previous month"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1">
          {/* Month Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowMonthSelect((prev) => !prev);
                setShowYearSelect(false);
              }}
              className="text-xs font-bold text-slate-800 hover:text-[#0A58D0] px-2 py-0.5 rounded cursor-pointer inline-flex items-center gap-0.5 hover:bg-white/70 transition-colors"
            >
              <span>{MONTH_NAMES[view.month]}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>
            {showMonthSelect && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowMonthSelect(false);
                  }}
                />
                <div className="absolute top-full left-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl py-1 z-30 grid grid-cols-3 gap-1 p-1.5 w-44">
                  {MONTH_NAMES.map((m, idx) => (
                    <button
                      key={m}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setView((prev) => ({ ...prev, month: idx }));
                        setShowMonthSelect(false);
                      }}
                      className={`text-[11px] font-medium py-1 px-1 rounded-md transition-colors ${view.month === idx
                        ? "bg-[#0A58D0] text-white font-bold"
                        : "hover:bg-slate-100 text-slate-700"
                        }`}
                    >
                      {m.slice(0, 3)}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Year Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowYearSelect((prev) => !prev);
                setShowMonthSelect(false);
              }}
              className="text-xs font-bold text-slate-800 hover:text-[#0A58D0] px-2 py-0.5 rounded cursor-pointer inline-flex items-center gap-0.5 hover:bg-white/70 transition-colors"
            >
              <span>{view.year}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>
            {showYearSelect && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowYearSelect(false);
                  }}
                />
                <div className="absolute top-full right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl py-1 z-30 max-h-40 overflow-y-auto w-24 p-1">
                  {yearList.map((y) => (
                    <button
                      key={y}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setView((prev) => ({ ...prev, year: y }));
                        setShowYearSelect(false);
                      }}
                      className={`w-full text-[11px] font-medium py-1 px-2 text-left rounded-md transition-colors ${view.year === y
                        ? "bg-[#0A58D0] text-white font-bold"
                        : "hover:bg-slate-100 text-slate-700"
                        }`}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="w-7 h-7 rounded-lg hover:bg-white flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors shadow-2xs cursor-pointer"
          title="Next month"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-1 text-center mb-1">
        {DAY_NAMES.map((d) => (
          <span key={d} className="text-[10px] font-bold text-slate-400 uppercase select-none">
            {d}
          </span>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1 place-items-center">
        {dayCells}
      </div>
    </div>
  );
});

/**
 * Modern "Select Date Range" Component matching reference screenshot with full clear and professional UI
 */
export default React.memo(function DateRangePickerPopover({
  startDate = "",
  endDate = "",
  onChange,
  onClear,
  referenceDate = null,
  label = "",
  placeholder = "Select Date Range",
  placement = "bottom",
  align = "auto",
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [tempStart, setTempStart] = useState(startDate);
  const [tempEnd, setTempEnd] = useState(endDate);
  const [activeField, setActiveField] = useState(null); // null | "start" | "end"
  const [openUpward, setOpenUpward] = useState(false);
  const [alignRight, setAlignRight] = useState(false);

  const containerRef = useRef(null);

  // Position detection: Open downwards by default, check horizontal space
  useEffect(() => {
    if (isOpen && containerRef.current) {
      if (placement === "bottom") {
        setOpenUpward(false);
      } else if (placement === "top") {
        setOpenUpward(true);
      } else {
        const rect = containerRef.current.getBoundingClientRect();
        const spaceBelow = window.innerHeight - rect.bottom;
        if (spaceBelow < 200 && rect.top > 450) {
          setOpenUpward(true);
        } else {
          setOpenUpward(false);
        }
      }

      const rect = containerRef.current.getBoundingClientRect();
      if (align === "right") {
        setAlignRight(true);
      } else if (align === "left") {
        setAlignRight(false);
      } else {
        if (rect.left + 380 > window.innerWidth && rect.right >= 370) {
          setAlignRight(true);
        } else {
          setAlignRight(false);
        }
      }
    }
  }, [isOpen, activeField, placement, align]);

  // Sync internal state when external props change
  useEffect(() => {
    setTempStart(startDate);
    setTempEnd(endDate);
  }, [startDate, endDate]);

  // Click outside to close popover
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setActiveField(null);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const presets = useMemo(() => getDynamicPresets(referenceDate), [referenceDate]);

  // Handle Preset Selection
  const applyPreset = (preset, e) => {
    if (e) e.stopPropagation();
    setTempStart(preset.start);
    setTempEnd(preset.end);
    setActiveField(null);
  };

  // Apply Action: Swaps dates if start > end, updates parent
  const handleApply = (e) => {
    if (e) e.stopPropagation();

    let s = tempStart;
    let end = tempEnd;

    // If both dates selected and reversed, normalize them
    if (s && end && s > end) {
      const t = s;
      s = end;
      end = t;
      setTempStart(s);
      setTempEnd(end);
    }

    // If only one date is picked, use it for both
    const finalStart = s || end || "";
    const finalEnd = end || s || "";

    if (!finalStart && !finalEnd) {
      // Applied "All Time"
      if (onClear) {
        onClear();
      } else if (onChange) {
        onChange({ startDate: "", endDate: "", label: "All Dates" });
      }
    } else if (onChange) {
      onChange({
        startDate: finalStart,
        endDate: finalEnd,
        label: formatDateRangeLabel(finalStart, finalEnd),
      });
    }

    setIsOpen(false);
    setActiveField(null);
  };

  // Clear Action: Resets both inputs and notifies parent immediately
  const handleClearClick = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setTempStart("");
    setTempEnd("");
    setActiveField(null);

    if (onClear) {
      onClear();
    } else if (onChange) {
      onChange({ startDate: "", endDate: "", label: "All Dates" });
    }
    setIsOpen(false);
  };

  const isRangeSet = Boolean(startDate || endDate);
  const emptyLabel =
    placeholder && placeholder !== "Select Date Range"
      ? placeholder
      : label || placeholder || "Select Date Range";
  const displayLabel = isRangeSet
    ? formatDateRangeLabel(startDate, endDate)
    : emptyLabel;

  return (
    <div className={`relative ${className || "w-full"} text-left`} ref={containerRef}>
      {/* 1. Trigger Button */}
      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          if (!isOpen) {
            setTempStart(startDate);
            setTempEnd(endDate);
            setActiveField(null);
          }
        }}
        className={`h-9 w-full inline-flex items-center justify-between gap-2 px-3 rounded-xl border text-left text-xs transition-all cursor-pointer select-none bg-white shadow-2xs ${
          isOpen
            ? "border-[#005DF6] ring-2 ring-[#005DF6]/15"
            : isRangeSet
            ? "border-[#005DF6]/50 bg-blue-50/70 text-[#005DF6] font-medium"
            : "border-slate-200/90 hover:border-slate-300 text-slate-700 font-normal"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0 overflow-hidden">
          <Calendar className="w-3.5 h-3.5 text-[#005DF6] shrink-0" />
          <div className="flex flex-col justify-center leading-tight min-w-0">
            {label && isRangeSet ? (
              <span className="text-[10px] text-slate-400 font-normal truncate">
                {label}
              </span>
            ) : null}
            <span
              className={`truncate text-xs ${
                isRangeSet ? "font-medium text-[#005DF6]" : "font-normal text-slate-700"
              }`}
            >
              {displayLabel}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {isRangeSet && (
            <span
              role="button"
              tabIndex={0}
              onClick={handleClearClick}
              className="w-4 h-4 rounded-full hover:bg-slate-200/80 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
              title="Clear date range"
            >
              <X className="w-3 h-3" />
            </span>
          )}
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
              isOpen ? "rotate-180 text-[#005DF6]" : ""
            }`}
          />
        </div>
      </button>

      {/* 2. Popover Card */}
      {isOpen && (
        <div
          className={`absolute ${
            openUpward ? "bottom-full mb-2" : "top-full mt-2"
          } ${
            alignRight ? "right-0" : "left-0"
          } p-3.5 sm:p-4 w-[310px] sm:w-[330px] bg-white rounded-2xl shadow-2xl border border-slate-200/90 select-none z-[999] max-h-[85vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-150`}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-50/90 border border-blue-100 flex items-center justify-center shadow-2xs">
                <CalendarDays className="w-4 h-4 text-[#005DF6]" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-800 tracking-tight leading-tight">
                  Select Date Range
                </h4>
                <p className="text-[10px] text-slate-400 font-normal">
                  Choose Start and End date
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-6 h-6 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
              title="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Quick Presets: 4 x 2 Grid */}
          <div className="grid grid-cols-4 gap-1 mb-1">
            {presets.slice(0, 4).map((p) => {
              const isActive = tempStart === p.start && tempEnd === p.end;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={(ev) => applyPreset(p, ev)}
                  className={`py-1.5 px-1 rounded-lg text-[10px] sm:text-[11px] font-medium transition-all cursor-pointer text-center truncate ${
                    isActive
                      ? "bg-blue-50 text-[#005DF6] border border-[#005DF6] font-semibold shadow-2xs"
                      : "bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 hover:border-slate-300"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
          <div className="grid grid-cols-4 gap-1 mb-3">
            {presets.slice(4).map((p) => {
              const isActive =
                p.id === "all"
                  ? !tempStart && !tempEnd
                  : tempStart === p.start && tempEnd === p.end;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={(ev) => applyPreset(p, ev)}
                  className={`py-1.5 px-1 rounded-lg text-[10px] sm:text-[11px] font-medium transition-all cursor-pointer text-center truncate ${
                    isActive
                      ? "bg-blue-50 text-[#005DF6] border border-[#005DF6] font-semibold shadow-2xs"
                      : "bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 hover:border-slate-300"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          {/* Start Date & End Date Boxes */}
          <div className="space-y-2 mb-3">
            {/* Start Date Field */}
            <div>
              <DateFieldBox
                label="Start Date"
                value={tempStart}
                isActive={activeField === "start"}
                placeholder="Select start date"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveField((prev) => (prev === "start" ? null : "start"));
                }}
                onClearDate={() => setTempStart("")}
              />
              {activeField === "start" && (
                <MiniCalendarPicker
                  selectedDate={tempStart}
                  rangeStart={tempStart}
                  rangeEnd={tempEnd}
                  defaultDate={referenceDate}
                  onSelectDate={(newDate) => {
                    setTempStart(newDate);
                    // Smooth auto-transition to End Date if empty
                    if (!tempEnd) {
                      setActiveField("end");
                    } else {
                      setActiveField(null);
                    }
                  }}
                />
              )}
            </div>

            {/* End Date Field */}
            <div>
              <DateFieldBox
                label="End Date"
                value={tempEnd}
                isActive={activeField === "end"}
                placeholder="Select end date"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveField((prev) => (prev === "end" ? null : "end"));
                }}
                onClearDate={() => setTempEnd("")}
              />
              {activeField === "end" && (
                <MiniCalendarPicker
                  selectedDate={tempEnd}
                  rangeStart={tempStart}
                  rangeEnd={tempEnd}
                  defaultDate={referenceDate}
                  onSelectDate={(newDate) => {
                    setTempEnd(newDate);
                    setActiveField(null);
                  }}
                />
              )}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={handleClearClick}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 hover:bg-rose-50 text-slate-500 hover:text-rose-600 text-xs font-medium rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setActiveField(null);
                }}
                className="px-3 py-1.5 text-slate-500 hover:text-slate-800 text-xs font-medium rounded-lg transition-colors cursor-pointer hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApply}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#005DF6] hover:bg-[#0048C0] active:scale-95 text-white text-xs font-medium rounded-lg shadow-xs transition-all cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Apply</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

