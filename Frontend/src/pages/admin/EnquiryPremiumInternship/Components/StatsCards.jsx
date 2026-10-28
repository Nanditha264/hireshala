import React from 'react';

const toneStyles = {
  primary: {
    valColor: 'text-blue-600',
  },
  warning: {
    valColor: 'text-amber-500',
  },
  success: {
    valColor: 'text-emerald-600',
  },
  indigo: {
    valColor: 'text-indigo-600',
  },
  purple: {
    valColor: 'text-purple-600',
  },
  rose: {
    valColor: 'text-rose-600',
  },
  danger: {
    valColor: 'text-red-600',
  },
};

export default function StatsCards({ stats = [] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-6 font-['Inter',sans-serif]">
      {stats.map((stat) => {
        const tone = toneStyles[stat.tone] || toneStyles.primary;
        return (
          <div
            key={stat.id || stat.label}
            className="flex flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200"
          >
            <span className="text-xs sm:text-sm font-semibold text-slate-800 truncate" title={stat.label}>
              {stat.label}
            </span>
            <span className={`ttext-lg sm:text-[19px] font-semibold tracking-tight leading-none mt-2 ${tone.valColor}`}>
              {typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}
            </span>
          </div>
        );
      })}
    </div>
  );
}
