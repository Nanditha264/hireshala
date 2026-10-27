import React from "react";
import { ChevronDown, RotateCcw, Filter, Calendar } from "lucide-react";

export default function CompanyEnquiriesFilter({
  filters,
  onChangeFilter,
  onResetFilters,
  onApplyFilters,
}) {
  return (
    <div className="bg-white rounded-2xl p-5 md:p-6 border border-slate-200/80 shadow-2xs mb-6">
      <div className="space-y-4">
        {/* ROW 1: 6 FILTERS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {/* Search enquiries */}
          <div>
            <label className="block text-xs font-semibold text-[#334155] mb-1.5">
              Search enquiries
            </label>
            <input
              type="text"
              value={filters.search}
              onChange={(e) => onChangeFilter("search", e.target.value)}
              placeholder="Company, contact, email, mobile, job role..."
              className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-200 bg-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-all"
            />
          </div>

          {/* Hiring type */}
          <div>
            <label className="block text-xs font-semibold text-[#334155] mb-1.5">
              Hiring type
            </label>
            <div className="relative">
              <select
                value={filters.hiringType}
                onChange={(e) => onChangeFilter("hiringType", e.target.value)}
                className="w-full appearance-none text-xs py-2.5 pl-3 pr-8 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium focus:outline-none focus:border-[#2563EB] cursor-pointer"
              >
                <option value="All types">All types</option>
                <option value="Full-time">Full-time</option>
                <option value="Internship">Internship</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
              </select>
              <ChevronDown
                size={14}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>

          {/* Country */}
          <div>
            <label className="block text-xs font-semibold text-[#334155] mb-1.5">
              Country
            </label>
            <div className="relative">
              <select
                value={filters.country}
                onChange={(e) => onChangeFilter("country", e.target.value)}
                className="w-full appearance-none text-xs py-2.5 pl-3 pr-8 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium focus:outline-none focus:border-[#2563EB] cursor-pointer"
              >
                <option value="All countries">All countries</option>
                <option value="India">India</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
                <option value="Singapore">Singapore</option>
              </select>
              <ChevronDown
                size={14}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>

          {/* Job location */}
          <div>
            <label className="block text-xs font-semibold text-[#334155] mb-1.5">
              Job location
            </label>
            <div className="relative">
              <select
                value={filters.jobLocation}
                onChange={(e) => onChangeFilter("jobLocation", e.target.value)}
                className="w-full appearance-none text-xs py-2.5 pl-3 pr-8 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium focus:outline-none focus:border-[#2563EB] cursor-pointer"
              >
                <option value="All locations">All locations</option>
                <option value="Bengaluru">Bengaluru</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Pune">Pune</option>
                <option value="Noida">Noida</option>
              </select>
              <ChevronDown
                size={14}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>

          {/* Experience required */}
          <div>
            <label className="block text-xs font-semibold text-[#334155] mb-1.5">
              Experience required
            </label>
            <div className="relative">
              <select
                value={filters.experience}
                onChange={(e) => onChangeFilter("experience", e.target.value)}
                className="w-full appearance-none text-xs py-2.5 pl-3 pr-8 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium focus:outline-none focus:border-[#2563EB] cursor-pointer"
              >
                <option value="All experience">All experience</option>
                <option value="Fresher">Fresher</option>
                <option value="0–1 years">0–1 years</option>
                <option value="1–3 years">1–3 years</option>
                <option value="2–5 years">2–5 years</option>
                <option value="3–7 years">3–7 years</option>
              </select>
              <ChevronDown
                size={14}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>

          {/* Hiring timeline */}
          <div>
            <label className="block text-xs font-semibold text-[#334155] mb-1.5">
              Hiring timeline
            </label>
            <div className="relative">
              <select
                value={filters.timeline}
                onChange={(e) => onChangeFilter("timeline", e.target.value)}
                className="w-full appearance-none text-xs py-2.5 pl-3 pr-8 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium focus:outline-none focus:border-[#2563EB] cursor-pointer"
              >
                <option value="Any timeline">Any timeline</option>
                <option value="Within 2 weeks">Within 2 weeks</option>
                <option value="2–4 weeks">2–4 weeks</option>
                <option value="1–2 months">1–2 months</option>
                <option value="3+ months">3+ months</option>
              </select>
              <ChevronDown
                size={14}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* ROW 2: DATES, MIN OPENINGS, BUTTONS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-3.5 items-end">
          {/* Enquiry date from */}
          <div className="lg:col-span-3">
            <label className="block text-xs font-semibold text-[#334155] mb-1.5">
              Enquiry date from
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="dd-mm-yyyy"
                value={filters.dateFrom}
                onChange={(e) => onChangeFilter("dateFrom", e.target.value)}
                className="w-full text-xs px-3 py-2.5 pr-9 rounded-xl border border-slate-200 bg-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-all"
              />
              <Calendar
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>

          {/* Enquiry date to */}
          <div className="lg:col-span-3">
            <label className="block text-xs font-semibold text-[#334155] mb-1.5">
              Enquiry date to
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="dd-mm-yyyy"
                value={filters.dateTo}
                onChange={(e) => onChangeFilter("dateTo", e.target.value)}
                className="w-full text-xs px-3 py-2.5 pr-9 rounded-xl border border-slate-200 bg-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-all"
              />
              <Calendar
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>

          {/* Minimum openings */}
          <div className="lg:col-span-3">
            <label className="block text-xs font-semibold text-[#334155] mb-1.5">
              Minimum openings
            </label>
            <div className="relative">
              <select
                value={filters.minOpenings}
                onChange={(e) => onChangeFilter("minOpenings", e.target.value)}
                className="w-full appearance-none text-xs py-2.5 pl-3 pr-8 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium focus:outline-none focus:border-[#2563EB] cursor-pointer"
              >
                <option value="Any number">Any number</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="5">5+</option>
                <option value="10">10+</option>
              </select>
              <ChevronDown
                size={14}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
          </div>

          {/* Action Buttons: Reset & Apply Filters */}
          <div className="lg:col-span-3 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-all shadow-2xs cursor-pointer"
            >
              <RotateCcw size={13} className="text-slate-500" />
              Reset
            </button>
            <button
              type="button"
              onClick={onApplyFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#165DF5] text-white hover:bg-[#124bca] text-xs font-semibold transition-all shadow-xs cursor-pointer"
            >
              <Filter size={13} />
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
