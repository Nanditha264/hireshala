import { memo } from "react";
import { Search, RotateCcw } from "lucide-react";
import { AdminSelect } from "../../../../components/admin/common";

const STATUS_OPTIONS = ["Pending", "Closed"];
const AVAILABILITY_OPTIONS = ["10 AM – 12 PM", "12 PM – 2 PM", "2 PM – 4 PM", "4 PM – 6 PM"];
const LOOKING_FOR_OPTIONS = ["Fresher Job", "Internship", "Both"];
const PASSING_YEAR_OPTIONS = ["2024", "2025", "2026", "2027"];
const STATE_OPTIONS = [
  "Madhya Pradesh",
  "Maharashtra",
  "Gujarat",
  "Karnataka",
  "Delhi",
  "Rajasthan",
  "West Bengal",
  "Uttar Pradesh",
  "Tamil Nadu",
  "Kerala",
];
const DEGREE_OPTIONS = ["B.Tech", "MBA", "BCA", "B.Com", "B.Sc", "BBA", "MCA"];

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
        <AdminSelect
          value={statusFilter}
          onChange={setStatusFilter}
          placeholder="All Ticket Statuses"
          placeholderValue="All"
          options={STATUS_OPTIONS}
          selectClassName="rounded-md h-9"
        />

        {/* Availability Dropdown */}
        <AdminSelect
          value={availabilityFilter}
          onChange={setAvailabilityFilter}
          placeholder="All Availability Slots"
          placeholderValue="All"
          options={AVAILABILITY_OPTIONS}
          selectClassName="rounded-md h-9"
        />

        {/* Looking For Dropdown */}
        <AdminSelect
          value={lookingForFilter}
          onChange={setLookingForFilter}
          placeholder="All Looking For"
          placeholderValue="All"
          options={LOOKING_FOR_OPTIONS}
          selectClassName="rounded-md h-9"
        />
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Passing Year Dropdown */}
        <AdminSelect
          value={passingYearFilter}
          onChange={setPassingYearFilter}
          placeholder="All Passing Years"
          placeholderValue="All"
          options={PASSING_YEAR_OPTIONS}
          selectClassName="rounded-md h-9"
        />

        {/* State Dropdown */}
        <AdminSelect
          value={stateFilter}
          onChange={setStateFilter}
          placeholder="All States"
          placeholderValue="All"
          options={STATE_OPTIONS}
          selectClassName="rounded-md h-9"
        />

        {/* Degree Dropdown */}
        <AdminSelect
          value={degreeFilter}
          onChange={setDegreeFilter}
          placeholder="All Degrees"
          placeholderValue="All"
          options={DEGREE_OPTIONS}
          selectClassName="rounded-md h-9"
        />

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
