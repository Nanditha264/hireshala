import React from 'react';

const toneStyles = {
  primary: {
    iconBg: 'bg-blue-50 text-blue-600',
    valColor: 'text-gray-900',
  },
  warning: {
    iconBg: 'bg-amber-50 text-amber-600',
    valColor: 'text-amber-600',
  },
  info: {
    iconBg: 'bg-blue-50 text-blue-600',
    valColor: 'text-blue-600',
  },
  success: {
    iconBg: 'bg-emerald-50 text-emerald-600',
    valColor: 'text-emerald-600',
  },
};

export default function StatCard({ icon, label, value, tone = 'primary' }) {
  const currentTone = toneStyles[tone] || toneStyles.primary;

  return (
    <div className="flex min-w-0 flex-1 cursor-pointer flex-row items-center gap-2.5 p-3 sm:gap-3.5 sm:p-4.5 rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:border-blue-500 hover:shadow-md max-sm:basis-[calc(50%-6px)]">
      <div className={`flex h-10 w-10 sm:h-10.5 sm:w-10.5 shrink-0 items-center justify-center rounded-lg ${currentTone.iconBg}`}>
        <div className="h-5 w-5">{icon}</div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:gap-1">
        <span className="text-[10px] sm:text-[11.5px] font-semibold tracking-wider uppercase text-gray-400 break-words leading-tight">
          {label}
        </span>
        <span className={`text-[19px] font-bold leading-tight sm:text-2xl ${currentTone.valColor}`}>
          {value}
        </span>
      </div>
    </div>
  );
}