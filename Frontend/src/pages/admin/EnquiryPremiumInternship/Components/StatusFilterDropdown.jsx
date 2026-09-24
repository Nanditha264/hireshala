import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

const statusColorMap = {
  All: 'text-black font-semibold',
  'Under Review': 'text-indigo-600',
  Onhold: 'text-orange-600',
  Accepted: 'text-emerald-600',
  Resolved: 'text-emerald-600',
  Rejected: 'text-red-600',
  Pending: 'text-amber-500',
};

export default function StatusFilterDropdown({ value, onChange, options = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (opt) => {
    onChange(opt);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className="relative inline-block text-left max-sm:w-full">
      {/* Trigger button styled exactly like your snippet */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Filter by status"
        aria-expanded={isOpen}
        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500/20 max-sm:w-full"
      >
        <span className="truncate">{value === 'All' ? 'Status' : value}</span>
        <ChevronDown className="h-4 w-4 text-slate-600 stroke-[2.2]" />
      </button>

      {/* Popover Dropdown Menu */}
      {isOpen && (
        <ul
          role="listbox"
          aria-label="Status options"
          className="absolute left-0 z-50 mt-1.5 min-w-[160px] rounded-xl border border-slate-100 bg-white py-2 shadow-xl max-sm:w-full"
        >
          {options.map((opt) => {
            const textColorClass = statusColorMap[opt] || 'text-slate-800';

            return (
             <li
                key={opt}
                role="option"
                tabIndex={0}
                aria-selected={value === opt}
                onClick={() => handleSelect(opt)}
                 onKeyDown={(e) => {
                         if (e.key === 'Enter' || e.key === ' ') {
                                     e.preventDefault();
                                      handleSelect(opt);
                                       } }}
                className={`cursor-pointer px-4 py-2.5 text-sm font-medium transition-colors hover:bg-slate-50 ${textColorClass}`}>
                {opt}
             </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}