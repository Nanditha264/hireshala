import React from 'react';
import { Search } from 'lucide-react';

export default function SearchInput({ value, onChange, placeholder }) {
  return (
    <div className="relative flex min-w-0 flex-1 items-center">
      <Search className="pointer-events-none absolute left-3.5 h-4.25 w-4.25 text-gray-400" strokeWidth={2} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={ 'Search by Name, Email, Number...'}
        aria-label="Search enquiries"
        className="w-full rounded-xl border border-gray-200 bg-white py-2.75 pr-3.5 pl-10 text-[13.5px] text-gray-900 placeholder-gray-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
}