import React from "react";

export default function StatCard({ label, value, icon: Icon, bg, fg }) {
  return (
    <div className="flex items-center gap-3.5 bg-white border border-gray-100 rounded-2xl px-4 py-4 shadow-sm transition-all duration-200 hover:border-blue-500 hover:shadow-md max-sm:basis-[calc(50%-6px)] max-sm:last:col-span-2 max-sm:last:justify-center">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${bg}`}>
        <Icon size={22} className={fg} />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-wider text-[#585F6C] font-semibold whitespace-pre-line leading-tight">
          {label}
        </p>
        <p className={`text-lg sm:text-[21px] font-bold tracking-tight leading-none mt-1 ${fg}`}>
          {value}
        </p>
      </div>
    </div>
  );
}