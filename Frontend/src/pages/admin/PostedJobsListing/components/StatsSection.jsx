import React from 'react';
import StatsCard from './StatsCard';

export default function StatsSection({ jobs = [] }) {
  const cards = [
    {
      title: 'Total Jobs',
      value: jobs.length || 15,
      tone: 'primary',
    },
    {
      title: 'Posted Today',
      value: 3,
      tone: 'warning',
    },
    {
      title: 'Posted This Month',
      value: 11,
      tone: 'success',
    },
    {
      title: 'Posted This Year',
      value: jobs.length || 15,
      tone: 'indigo',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-6 font-['Inter',sans-serif]">
      {cards.map((c) => (
        <StatsCard
          key={c.title}
          title={c.title}
          value={c.value}
          tone={c.tone}
        />
      ))}
    </div>
  );
}
