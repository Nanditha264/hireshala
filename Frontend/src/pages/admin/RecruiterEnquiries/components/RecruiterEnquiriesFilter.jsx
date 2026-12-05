import { memo, useRef } from "react";
import { Calendar } from "lucide-react";

const RecruiterEnquiriesFilter = ({
  fromDate,
  setFromDate,
  toDate,
  setToDate,
  recruiterName,
  setRecruiterName,
  companyName,
  setCompanyName,
  searchTerm,
  setSearchTerm,
  onSearch,
  onReset,
}) => {
  const fromDateRef = useRef(null);
  const toDateRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch();
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-xs">
      <h3 className="text-sm font-bold text-[#0F172A] mb-3.5 select-none">
        Filter Enquiries
      </h3>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {/* From Date */}
          <div>
            <label htmlFor="enquiries-from-date" className="block text-[11px] font-semibold text-[#475569] mb-1.5 select-none">
              From Date
            </label>
            <div className="relative">
              <input
                id="enquiries-from-date"
                ref={fromDateRef}
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                placeholder="dd/mm/yyyy"
                className="w-full h-9 rounded-md border border-[#E2E8F0] bg-white px-3 pr-8 text-xs text-[#0F172A] placeholder-[#94A3B8] outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => fromDateRef.current?.showPicker?.()}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer pointer-events-auto"
              >
                <Calendar className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* To Date */}
          <div>
            <label htmlFor="enquiries-to-date" className="block text-[11px] font-semibold text-[#475569] mb-1.5 select-none">
              To Date
            </label>
            <div className="relative">
              <input
                id="enquiries-to-date"
                ref={toDateRef}
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                placeholder="dd/mm/yyyy"
                className="w-full h-9 rounded-md border border-[#E2E8F0] bg-white px-3 pr-8 text-xs text-[#0F172A] placeholder-[#94A3B8] outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => toDateRef.current?.showPicker?.()}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer pointer-events-auto"
              >
                <Calendar className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Recruiter Name */}
          <div>
            <label htmlFor="enquiries-recruiter-name" className="block text-[11px] font-semibold text-[#475569] mb-1.5 select-none">
              Recruiter Name
            </label>
            <input
              id="enquiries-recruiter-name"
              type="text"
              placeholder="Enter recruiter name"
              value={recruiterName}
              onChange={(e) => setRecruiterName(e.target.value)}
              className="w-full h-9 rounded-md border border-[#E2E8F0] bg-white px-3 text-xs text-[#0F172A] placeholder-[#94A3B8] outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Company Name */}
          <div>
            <label htmlFor="enquiries-company-name" className="block text-[11px] font-semibold text-[#475569] mb-1.5 select-none">
              Company Name
            </label>
            <input
              id="enquiries-company-name"
              type="text"
              placeholder="Enter company name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full h-9 rounded-md border border-[#E2E8F0] bg-white px-3 text-xs text-[#0F172A] placeholder-[#94A3B8] outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Search */}
          <div>
            <label htmlFor="enquiries-search-term" className="block text-[11px] font-semibold text-[#475569] mb-1.5 select-none">
              Search
            </label>
            <input
              id="enquiries-search-term"
              type="text"
              placeholder="Search ID, email, subje"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-9 rounded-md border border-[#E2E8F0] bg-white px-3 text-xs text-[#0F172A] placeholder-[#94A3B8] outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2 mt-4">
          <button
            type="submit"
            className="h-8 px-5 rounded-md bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-medium transition cursor-pointer"
          >
            Search
          </button>

          <button
            type="button"
            onClick={onReset}
            className="h-8 px-4 rounded-md bg-white border border-[#E2E8F0] hover:bg-slate-50 text-[#334155] text-xs font-medium transition cursor-pointer"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default memo(RecruiterEnquiriesFilter);
