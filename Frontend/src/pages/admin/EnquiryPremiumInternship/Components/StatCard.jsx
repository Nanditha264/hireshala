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

export default function StatCard({ label, title, value, tone = 'primary' }) {
  const currentTone = toneStyles[tone] || toneStyles.primary;
  const displayLabel = title || label;

  return (
    <div className="flex flex-1 min-w-[200px] flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200">
      <span className="text-xs sm:text-sm font-semibold text-slate-800 truncate" title={displayLabel}>
        {displayLabel}
      </span>
      <span className={`text-lg sm:text-[21px] font-bold tracking-tight leading-none mt-2 ${currentTone.valColor}`}>
        {typeof value === 'number' ? value.toLocaleString() : value}
      </span>
    </div>
  );
}