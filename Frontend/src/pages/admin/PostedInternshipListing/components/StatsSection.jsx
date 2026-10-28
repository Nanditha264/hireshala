import React from 'react';
import StatsCard from './StatsCard';

export default function StatsSection({ internships = [] }) {
  const cards = [
    {
      title: 'Total Internships',
      value: internships.length || 8,
      tone: 'primary',
    },
    {
      title: 'Posted Today',
      value: 2,
      tone: 'warning',
    },
    {
      title: 'Posted This Month',
      value: 6,
      tone: 'success',
    },
    {
      title: 'Posted This Year',
      value: internships.length || 8,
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
