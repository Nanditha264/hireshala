import React from 'react';
import { UserPlus2, Briefcase, CheckCircle2, UserCheck2 } from 'lucide-react';
import StatCard from './StatCard.jsx';

export default function StatsOverview({ stats }) {
  const cards = [
    {
      key: 'total',
      label: 'Total Enquiry',
      value: stats.total,
      tone: 'primary',
      icon: <UserPlus2 strokeWidth={2} />,
    },
    {
      key: 'pending',
      label: 'Pending',
      value: stats.pending,
      tone: 'warning',
      icon: <Briefcase strokeWidth={2} />,
    },
    {
      key: 'resolved',
      label: 'Resolved',
      value: stats.resolved,
      tone: 'info',
      icon: <CheckCircle2 strokeWidth={2} />,
    },
    {
      key: 'enrolled',
      label: 'Enrolled',
      value: stats.enrolled,
      tone: 'success',
      icon: <UserCheck2 strokeWidth={2} />,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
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