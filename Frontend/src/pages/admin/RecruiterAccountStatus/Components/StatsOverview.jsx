import React from 'react';
import StatCard from './StatCard';

export default function StatsOverview({ stats }) {
  const cards = [
    {
      title: 'Total Recruiter Accounts',
      value: stats?.total ?? 10,
      tone: 'primary',
    },
    {
      title: 'Accounts Created Today',
      value: stats?.createdToday ?? 2,
      tone: 'warning',
    },
    {
      title: 'Accounts Created This Month',
      value: stats?.createdThisMonth ?? 6,
      tone: 'success',
    },
    {
      title: 'Accounts Created This Year',
      value: stats?.createdThisYear ?? 10,
      tone: 'indigo',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-6">
      {cards.map((c) => (
        <StatCard key={c.title} {...c} />
      ))}
    </div>
  );
}