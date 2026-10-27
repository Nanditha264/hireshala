import React from 'react';

export default function StatCard({ title, value, subtext }) {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-2xs hover:shadow-xs transition-all duration-200 flex flex-col justify-between h-full min-h-[122px]">
      <div>
        <div className="h-8 flex items-start">
          <span className="text-xs font-normal text-slate-500 leading-tight">
            {title}
          </span>
        </div>
        <span className="text-2xl sm:text-3xl font-medium text-slate-800 mt-1 block tracking-tight leading-none">
          {value}
        </span>
      </div>
      <div className="mt-3 pt-2 border-t border-slate-100/80 flex items-center">
        <span className="text-xs text-slate-400 font-normal leading-tight truncate" title={subtext}>
          {subtext}
        </span>
      </div>
    </div>
  );
}