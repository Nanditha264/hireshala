import React from 'react';

const toneByStatus = {
  Resolved: {
    bg: 'bg-emerald-50 text-emerald-600 border-emerald-200/60',
    dot: 'bg-emerald-500',
  },
  Pending: {
    bg: 'bg-amber-50 text-amber-600 border-amber-200/60',
    dot: 'bg-amber-500',
  },
  Rejected: {
    bg: 'bg-rose-50 text-rose-600 border-rose-200/60',
    dot: 'bg-rose-500',
  },
};

export default function StatusBadge({ status }) {
  const current = toneByStatus[status] || {
    bg: 'bg-slate-50 text-slate-600 border-slate-200',
    dot: 'bg-slate-400',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-normal whitespace-nowrap shadow-2xs ${current.bg}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${current.dot}`} />
      <span>{status}</span>
    </span>
  );
}