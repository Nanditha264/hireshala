import { memo } from "react";
import { Search, RotateCcw, ChevronDown } from "lucide-react";

const TicketFilters = ({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  availabilityFilter,
  setAvailabilityFilter,
  lookingForFilter,
  setLookingForFilter,
  passingYearFilter,
  setPassingYearFilter,
  stateFilter,
  setStateFilter,
  degreeFilter,
  setDegreeFilter,
  onClearFilters,
}) => {
  return (
    <div className="space-y-3 font-['Inter',sans-serif]">
      {/* Row 1 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, unique ID, mobile, email or subject"
            className="w-full h-9 pl-8 pr-3 rounded-md border border-[#E2E8F0] bg-white text-xs text-[#0F172A] placeholder-[#94A3B8] outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>

        {/* Status Dropdown */}
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full h-9 px-3 pr-8 rounded-md border border-[#E2E8F0] bg-white text-xs text-[#334155] outline-none appearance-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
          >
            <option value="All">All Ticket Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Closed">Closed</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none" />
        </div>

        {/* Availability Dropdown */}
        <div className="relative">
          <select
            value={availabilityFilter}
            onChange={(e) => setAvailabilityFilter(e.target.value)}
            className="w-full h-9 px-3 pr-8 rounded-md border border-[#E2E8F0] bg-white text-xs text-[#334155] outline-none appearance-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
          >
            <option value="All">All Availability Slots</option>
            <option value="10 AM – 12 PM">10 AM – 12 PM</option>
            <option value="12 PM – 2 PM">12 PM – 2 PM</option>
            <option value="2 PM – 4 PM">2 PM – 4 PM</option>
            <option value="4 PM – 6 PM">4 PM – 6 PM</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none" />
        </div>

        {/* Looking For Dropdown */}
        <div className="relative">
          <select
            value={lookingForFilter}
            onChange={(e) => setLookingForFilter(e.target.value)}
            className="w-full h-9 px-3 pr-8 rounded-md border border-[#E2E8F0] bg-white text-xs text-[#334155] outline-none appearance-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
          >
            <option value="All">All Looking For</option>
            <option value="Fresher Job">Fresher Job</option>
            <option value="Internship">Internship</option>
            <option value="Both">Both</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none" />
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Passing Year Dropdown */}
        <div className="relative">
          <select
            value={passingYearFilter}
            onChange={(e) => setPassingYearFilter(e.target.value)}
            className="w-full h-9 px-3 pr-8 rounded-md border border-[#E2E8F0] bg-white text-xs text-[#334155] outline-none appearance-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
          >
            <option value="All">All Passing Years</option>
            <option value="2024">2024</option>
            <option value="2025">2025</option>
            <option value="2026">2026</option>
            <option value="2027">2027</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none" />
        </div>

        {/* State Dropdown */}
        <div className="relative">
          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="w-full h-9 px-3 pr-8 rounded-md border border-[#E2E8F0] bg-white text-xs text-[#334155] outline-none appearance-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
          >
            <option value="All">All States</option>
            <option value="Madhya Pradesh">Madhya Pradesh</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Gujarat">Gujarat</option>
            <option value="Karnataka">Karnataka</option>
            <option value="Delhi">Delhi</option>
            <option value="Rajasthan">Rajasthan</option>
            <option value="West Bengal">West Bengal</option>
            <option value="Uttar Pradesh">Uttar Pradesh</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
            <option value="Kerala">Kerala</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none" />
        </div>

        {/* Degree Dropdown */}
        <div className="relative">
          <select
            value={degreeFilter}
            onChange={(e) => setDegreeFilter(e.target.value)}
            className="w-full h-9 px-3 pr-8 rounded-md border border-[#E2E8F0] bg-white text-xs text-[#334155] outline-none appearance-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 cursor-pointer"
          >
            <option value="All">All Degrees</option>
            <option value="B.Tech">B.Tech</option>
            <option value="MBA">MBA</option>
            <option value="BCA">BCA</option>
            <option value="B.Com">B.Com</option>
            <option value="B.Sc">B.Sc</option>
            <option value="BBA">BBA</option>
            <option value="MCA">MCA</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none" />
        </div>

        {/* Clear Filters Button */}
        <button
          type="button"
          onClick={onClearFilters}
          className="w-full h-9 rounded-md border border-[#E2E8F0] bg-white hover:bg-slate-50 text-xs font-medium text-[#475569] flex items-center justify-center gap-1.5 transition active:scale-[0.99] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#64748B]" />
          <span>Clear Filters</span>
        </button>
      </div>
    </div>
  );
};

export default memo(TicketFilters);

