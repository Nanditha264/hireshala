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
