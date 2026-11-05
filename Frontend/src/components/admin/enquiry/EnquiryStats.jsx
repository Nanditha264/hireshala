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
};

function StatCard({ label, value, tone = 'primary' }) {
  const currentTone = toneStyles[tone] || toneStyles.primary;
  const formattedVal = typeof value === 'number' ? value.toLocaleString() : value;

  return (
    <div className="flex flex-1 min-w-[200px] flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200">
      <span className="text-xs sm:text-sm font-semibold text-slate-800 truncate" title={label}>
        {label}
      </span>
      <span className={`text-lg sm:text-[21px] font-bold tracking-tight leading-none mt-2 ${currentTone.valColor}`}>
        {formattedVal}
      </span>
    </div>
  );
}

export default function EnquiryStats({ stats = { total: 0, pending: 0, resolved: 0 } }) {
  const cards = [
    {
      key: 'total',
      label: 'Total Enquiries',
      value: stats.total,
      tone: 'primary',
    },
    {
      key: 'pending',
      label: 'Pending Enquiries',
      value: stats.pending,
      tone: 'warning',
    },
    {
      key: 'resolved',
      label: 'Resolved Enquiries',
      value: stats.resolved,
      tone: 'success',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-6 font-['Inter',sans-serif]">
      {cards.map((card) => (
        <StatCard
          key={card.key}
          label={card.label}
          value={card.value}
          tone={card.tone}
        />
      ))}
    </div>
  );
}
