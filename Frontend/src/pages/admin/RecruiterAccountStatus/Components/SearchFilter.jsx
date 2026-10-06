import { Search } from 'lucide-react';
import StatusFilterDropdown from '../../../../components/admin/common/StatusFilterDropdown';

const filterOptions = [
  { label: "ALL", value: "All", color: "text-[#18253A]" },
  { label: "Under Review", value: "Under Review", color: "text-[#5B50E8]" },
  { label: "On Hold", value: "On Hold", color: "text-[#EA580C]" },
  { label: "Approved", value: "Approved", color: "text-[#16A34A]" },
  { label: "Rejected", value: "Rejected", color: "text-[#DC2626]" },
];

export default function SearchFilterBar({ 
  value, 
  onChange, 
  filterType = "All", 
  setFilterType 
}) { 
  return (
    <div className="flex items-center gap-3">
      {/* Search Input */}
      <div className="relative flex-1">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          placeholder="Search by Name, Company, Email, Phone..."
          className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300"
        />
      </div>

      {/* Status Filter Dropdown */}
      <StatusFilterDropdown
        value={filterType}
        onChange={setFilterType}
        options={filterOptions}
        allLabel="Status"
        align="right"
      />
    </div> 
  ); 
}