import React from 'react';
import StatCard from './StatCard.jsx';

export default function StatsOverview({ stats }) {
  const cards = [
    {
      key: 'total',
      label: 'Total Enquiries',
      value: stats?.total ?? 0,
      tone: 'primary',
    },
    {
      key: 'pending',
      label: 'Pending Enquiries',
      value: stats?.pending ?? 0,
      tone: 'warning',
    },
    {
      key: 'resolved',
      label: 'Resolved Enquiries',
      value: stats?.resolved ?? 0,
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
