import React from 'react';

const toneStyles = {
  primary: {
    iconBg: 'bg-blue-50 text-blue-600',
    valColor: 'text-blue-600',
  },
  warning: {
    iconBg: 'bg-amber-50 text-amber-500',
    valColor: 'text-amber-500',
  },
  success: {
    iconBg: 'bg-emerald-50 text-emerald-600',
    valColor: 'text-emerald-600',
  },
};

export default function StatCard({ icon, label, value, tone = 'primary' }) {
  const currentTone = toneStyles[tone] || toneStyles.primary;

  return (
    <div className="flex flex-1 min-w-[240px] items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs hover:shadow-md transition-all duration-200">
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${currentTone.iconBg}`}>
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-xs sm:text-sm font-semibold text-slate-800">
          {label}
        </span>
        <span className={`text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight ${currentTone.valColor}`}>
          {value}
        </span>
      </div>
    </div>
  );
}