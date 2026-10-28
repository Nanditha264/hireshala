import React from 'react';

export default function StatsSection({ internships = [] }) {
  const cards = [
    {
      title: 'Total internships',
      value: internships.length || 8,
      subtext: 'Across all statuses',
    },
    {
      title: 'Posted today',
      value: 2,
      subtext: 'New submissions',
    },
    {
      title: 'Posted this month',
      value: 6,
      subtext: 'Current calendar month',
    },
    {
      title: 'Posted this year',
      value: internships.length || 8,
      subtext: 'Current calendar year',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-4">
      {cards.map((c) => (
        <div
          key={c.title}
          className="bg-white border border-slate-200/70 rounded-xl p-4 sm:p-5 shadow-2xs font-['Inter',sans-serif]"
        >
          <span className="text-xs font-normal text-slate-400 block mb-1">
            {c.title}
          </span>
          <div className="text-xl sm:text-2xl font-semibold text-slate-700 tracking-tight leading-none mb-1">
            {c.value}
          </div>
          <p className="text-[11px] text-slate-400 font-normal">{c.subtext}</p>
        </div>
      ))}
    </div>
  );
}
