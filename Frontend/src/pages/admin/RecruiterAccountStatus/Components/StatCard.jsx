import React from 'react';

export default function StatCard({ title, value, subtext }) {
  return (
    <div className="bg-white border border-slate-200/80 rounded-xl p-4 sm:p-5 shadow-2xs hover:shadow-xs transition-all duration-200 flex flex-col justify-between h-full">
      <div>
        <span className="text-[11px] sm:text-xs font-normal text-slate-400 uppercase tracking-wider block mb-1 truncate" title={title}>
          {title}
        </span>
        <span className="text-xl sm:text-2xl font-semibold text-slate-700 tracking-tight leading-snug block">
          {value}
        </span>
      </div>
      {subtext && (
        <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center">
          <span className="text-[11px] text-slate-400 font-normal leading-tight truncate" title={subtext}>
            {subtext}
          </span>
        </div>
      )}
    </div>
  );
}