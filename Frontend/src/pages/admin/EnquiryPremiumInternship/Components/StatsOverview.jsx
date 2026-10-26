import React from 'react';
import { MessageSquare, Clock, CheckCircle2 } from 'lucide-react';
import StatCard from './StatCard.jsx';

export default function StatsOverview({ stats }) {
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