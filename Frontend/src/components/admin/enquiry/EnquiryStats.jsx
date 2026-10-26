import React from 'react';
import { MessageSquare, Clock, CheckCircle2 } from 'lucide-react';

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

function StatCard({ icon, label, value, tone = 'primary' }) {
  const currentTone = toneStyles[tone] || toneStyles.primary;
  const formattedVal = typeof value === 'number' ? value.toLocaleString() : value;

  return (
    <div className="flex flex-1 min-w-[240px] items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200">
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${currentTone.iconBg}`}>
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-xs sm:text-sm font-semibold text-slate-800">
          {label}
        </span>
        <span className={`text-lg sm:text-[21px] font-bold tracking-tight leading-none ${currentTone.valColor}`}>
          {formattedVal}
        </span>
      </div>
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
      icon: <MessageSquare className="w-5 h-5" strokeWidth={2} />,
    },
    {
      key: 'pending',
      label: 'Pending Enquiries',
      value: stats.pending,
      tone: 'warning',
      icon: <Clock className="w-5 h-5" strokeWidth={2} />,
    },
    {
      key: 'resolved',
      label: 'Resolved Enquiries',
      value: stats.resolved,
      tone: 'success',
      icon: <CheckCircle2 className="w-5 h-5" strokeWidth={2} />,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
      {cards.map((card) => (
        <StatCard
          key={card.key}
          icon={card.icon}
          label={card.label}
          value={card.value}
          tone={card.tone}
        />
      ))}
    </div>
  );
}
