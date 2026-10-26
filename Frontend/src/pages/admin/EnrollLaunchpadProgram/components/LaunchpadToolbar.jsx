import React, { memo, useState, useRef, useEffect } from "react";
import { Search, ChevronDown, RotateCcw, X, Check } from "lucide-react";
import { JOB_ROLES } from "../data/launchpadEnrollmentsData";
import EnquiryDatePicker from "../../../../components/admin/enquiry/EnquiryDatePicker";

/**
 * Status Pill Tabs (rendered outside the white card on page background)
 */
export const LaunchpadStatusTabs = memo(function LaunchpadStatusTabs({
  activeStatus = "All",
  onSelectStatus,
  stats = {},
}) {
  const tabs = [
    { id: "All", label: "All", count: stats.all ?? 248 },
    {
      id: "Registration Completed",
      label: "Registration Completed",
      count: stats.registrationCompleted ?? 49,
    },
    { id: "Not Approved", label: "Not Approved", count: stats.approved ?? 51 },
    { id: "Approved/Payment Due", label: "Approved/Payment Due", count: stats.paymentDue ?? 51 },
    {
      id: "Payment Completed",
      label: "Payment Completed",
      count: stats.paymentCompleted ?? 49,
    },
    { id: "Onboarded", label: "Onboarded", count: stats.onboarded ?? 48 },
  ];

  return (
    <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto pb-1 scrollbar-none select-none">
      {tabs.map((tab) => {
        const isActive = activeStatus === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectStatus(tab.id)}
            className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-[12px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
              isActive
                ? "bg-[#0A58D0] text-white shadow-2xs"
                : "bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/90 shadow-2xs"
            }`}
          >
            <span>{tab.label}</span>
            <span className="ml-1.5 opacity-90 font-normal">({tab.count})</span>
          </button>
        );
      })}
    </div>
  );
});

/**
 * Filter Toolbar (Search + Job Role + Date Range (From & To) + Clear Filters) inside the white card
 */
export default memo(function LaunchpadToolbar({
  searchQuery = "",
  onSearchChange,
  selectedRole = "All Roles",
  onRoleChange,
  fromDate = "",
  onFromDateChange,
  toDate = "",
  onToDateChange,
  onClearFilters,
}) {
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const roleMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (roleMenuRef.current && !roleMenuRef.current.contains(e.target)) {
        setShowRoleMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 sm:gap-4">
      {/* Search Bar */}
      <div className="flex-1 min-w-[240px] max-w-full xl:max-w-md">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by name, email, phone or Unique ID..."
            className="w-full h-10 pl-10 pr-9 text-xs sm:text-[13px] rounded-xl border border-slate-200 bg-white placeholder-[#94A3B8] text-slate-800 outline-none hover:border-slate-300 focus:border-[#0A58D0] focus:ring-2 focus:ring-[#0A58D0]/10 transition-all shadow-2xs"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="w-5 h-5 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 absolute right-3 transition-colors cursor-pointer"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Right Actions: Job Role + Registration Date (From & To) + Clear Filters */}
      <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap xl:flex-nowrap shrink-0">
        {/* Job Role Dropdown */}
        <div className="relative" ref={roleMenuRef}>
          <button
            type="button"
            onClick={() => setShowRoleMenu((prev) => !prev)}
            className={`h-10 inline-flex items-center justify-between gap-2 px-3.5 rounded-xl border text-left text-xs sm:text-[13px] transition-all cursor-pointer select-none bg-white min-w-[155px] shadow-2xs ${
              showRoleMenu
                ? "border-[#0A58D0] ring-2 ring-[#0A58D0]/10"
                : selectedRole !== "All Roles"
                ? "border-[#0A58D0] bg-blue-50/40 text-[#0A58D0] font-semibold"
                : "border-slate-200 hover:border-slate-300 text-slate-700"
            }`}
          >
            <div className="flex flex-col leading-tight min-w-0">
              <span className="text-[10px] text-slate-400 font-medium">Job Role</span>
              <span className="truncate font-semibold text-slate-800">
                {selectedRole}
              </span>
            </div>
            <ChevronDown
              className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${
                showRoleMenu ? "rotate-180 text-[#0A58D0]" : ""
              }`}
            />
          </button>

          {showRoleMenu && (
            <div className="absolute left-0 xl:left-auto xl:right-0 mt-1.5 w-52 bg-white border border-slate-200 rounded-xl shadow-xl py-1 z-40 animate-in fade-in slide-in-from-top-1 duration-150">
              {JOB_ROLES.map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => {
                    onRoleChange(role);
                    setShowRoleMenu(false);
                  }}
                  className={`w-full px-3.5 py-2 text-left text-xs sm:text-[13px] flex items-center justify-between transition-colors cursor-pointer ${
                    selectedRole === role
                      ? "bg-blue-50/70 text-[#0A58D0] font-bold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <span>{role}</span>
                  {selectedRole === role && (
                    <Check className="w-3.5 h-3.5 text-[#0A58D0]" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Date Range: From [DD/MM/YYYY] & To [DD/MM/YYYY] */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <EnquiryDatePicker
            label="From"
            value={fromDate}
            onChange={onFromDateChange}
            placeholder="DD/MM/YYYY"
          />
          <span className="text-xs text-slate-400 font-medium select-none">-</span>
          <EnquiryDatePicker
            label="To"
            value={toDate}
            onChange={onToDateChange}
            placeholder="DD/MM/YYYY"
          />
        </div>

        {/* Clear Filters Button */}
        <button
          type="button"
          onClick={onClearFilters}
          className="h-10 inline-flex items-center gap-1.5 px-3.5 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] rounded-xl text-xs sm:text-[13px] font-semibold text-slate-700 shadow-2xs transition-all cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3.5 h-3.5 text-slate-600" />
          <span>Clear Filters</span>
        </button>
      </div>
    </div>
  );
});
