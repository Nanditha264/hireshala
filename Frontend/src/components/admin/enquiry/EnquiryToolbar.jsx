import React from 'react';
import { Search, RotateCcw, Download, X } from 'lucide-react';
import EnquiryStatusDropdown from './EnquiryStatusDropdown.jsx';
import EnquiryDatePicker from './EnquiryDatePicker.jsx';

export default function EnquiryToolbar({
  searchTerm,
  onSearchChange,
  statusValue,
  onStatusChange,
  fromDate,
  onFromDateChange,
  toDate,
  onToDateChange,
  onReset,
  onExport,
  placeholder = 'Search by name, ID, email or mobile...',
}) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3  pb-1">
      {/* Search Bar */}
      <div className="flex-1 min-w-[200px] max-w-full lg:max-w-[500px]  shrink-0 self-end">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={placeholder}
            className="w-full h-10 pl-10 pr-9 text-xs sm:text-[13px] rounded-xl border border-slate-200 bg-white placeholder-[#94A3B8] text-slate-800 outline-none hover:border-slate-300 focus:border-[#0A58D0] focus:ring-2 focus:ring-[#0A58D0]/10 transition-all shadow-2xs"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="w-5 h-5 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 absolute right-3 transition-colors cursor-pointer"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Options & Action Buttons (Guaranteed single line on desktop) */}
      <div className="flex items-end gap-2 sm:gap-2.5 flex-wrap lg:flex-nowrap shrink-0">
        {/* Status Dropdown */}
        <div className="flex flex-col gap-1.5 shrink-0">
          <label className="text-xs font-semibold text-slate-700 select-none">
            Status
          </label>
          <EnquiryStatusDropdown
            value={statusValue}
            onChange={onStatusChange}
            options={['All', 'Pending', 'Resolved']}
          />
        </div>

        {/* Enquiry Date: From & To */}
        <div className="flex flex-col gap-1.5 shrink-0">
          <label className="text-xs font-semibold text-slate-700 select-none">
            Enquiry Date
          </label>
          <div className="flex items-center gap-1.5">
            <EnquiryDatePicker
              value={fromDate}
              onChange={onFromDateChange}
              label="From"
              placeholder="DD/MM/YYYY"
            />
            <EnquiryDatePicker
              value={toDate}
              onChange={onToDateChange}
              label="To"
              placeholder="DD/MM/YYYY"
            />
          </div>
        </div>

        {/* Action Buttons: Reset & Export */}
        <div className="flex items-center gap-2 self-end shrink-0">
          <button
            type="button"
            onClick={onReset}
            className="h-10 inline-flex items-center gap-1.5 px-3 sm:px-3.5 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98] rounded-xl text-xs sm:text-[13px] font-semibold text-slate-700 shadow-2xs transition-all cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-600 shrink-0" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={onExport}
            className="h-10 inline-flex items-center gap-1.5 px-3.5 sm:px-4 bg-[#0A58D0] hover:bg-[#0848AA] active:scale-[0.98] text-white rounded-xl text-xs sm:text-[13px] font-semibold shadow-xs hover:shadow transition-all cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 text-white shrink-0" />
            <span>Export</span>
          </button>
        </div>
      </div>
    </div>
  );
}
