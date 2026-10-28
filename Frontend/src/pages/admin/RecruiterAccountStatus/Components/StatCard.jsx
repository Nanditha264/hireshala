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
};

export default function StatCard({ title, label, value, tone = 'primary' }) {
  const currentTone = toneStyles[tone] || toneStyles.primary;
  const displayTitle = title || label;

  return (
    <div className="flex flex-1 min-w-[200px] flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200">
      <span className="text-xs font-medium text-slate-600 truncate" title={displayTitle}>
        {displayTitle}
      </span>
      <span className={`text-lg sm:text-[19px] font-semibold tracking-tight leading-none mt-1 ${currentTone.valColor}`}>
        {typeof value === 'number' ? value.toLocaleString() : value}
      </span>
    </div>
  );
}