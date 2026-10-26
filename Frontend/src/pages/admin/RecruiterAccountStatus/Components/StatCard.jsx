import React from 'react';

export default function StatCard({ icon, iconBg, label, value }) {
  return (
    <div className="flex items-center gap-2.5 bg-white border border-gray-100 rounded-2xl p-3 shadow-sm transition-all duration-200 hover:border-blue-500 hover:shadow-md sm:gap-4 sm:p-5">
      {/* Icon Box */}
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl sm:h-12 sm:w-12"
        style={{ backgroundColor: iconBg }}
      >
        {icon}
      </div>

      {/* Text Content */}
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        {/* whitespace-nowrap prevents line wrapping, text-[9px] ensures fit */}
        <p className="text-[9px] font-semibold tracking-tight text-[#718096] uppercase leading-tight whitespace-nowrap sm:text-xs sm:tracking-wide">
          {label}
        </p>
        <p className="text-lg sm:text-[21px] font-bold text-[#1a202c] tracking-tight leading-none mt-1">
          {value}
        </p>
      </div>
    </div>
  );
}