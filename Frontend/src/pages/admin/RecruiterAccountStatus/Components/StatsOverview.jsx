import React from 'react';
import StatCard from './StatCard';

export default function StatsOverview({ stats }) {
  const cards = [
    {
      title: 'Total Recruiter Accounts',
      value: stats?.total ?? 10,
      subtext: 'All recruiter registrations',
    },
    {
      title: 'Accounts Created Today',
      value: stats?.createdToday ?? 2,
      subtext: 'New registrations today',
    },
    {
      title: 'Accounts Created This Month',
      value: stats?.createdThisMonth ?? 6,
      subtext: 'Registrations this month',
    },
    {
      title: 'Accounts Created This Year',
      value: stats?.createdThisYear ?? 10,
      subtext: 'Registrations this year',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
      {cards.map((c) => (
        <StatCard key={c.title} {...c} />
      ))}
    </div>
  );
}