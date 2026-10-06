import React from 'react';
import { Users, Hourglass, Ban, Check } from 'lucide-react';
import StatCard from './StatCard';

// stats = { total, underReview, rejected, approved }
export default function StatsOverview({ stats }) {
  const cards = [
    { 
      label: 'TOTAL RECRUITERS', 
      value: stats.total, 
      icon: <Users size={20} className="text-[#1d4ed8]" />, 
      iconBg: '#eff6ff',
      textColor: 'text-[#002068]',
    },
    { 
      label: 'UNDER REVIEW', 
      value: stats.underReview, 
      icon: <Hourglass size={20} className="text-[#d97706]" />, 
      iconBg: '#fffbeb',
      textColor: 'text-[#D97706]',
    },
    { 
      label: 'REJECTED', 
      value: stats.rejected, 
      icon: <Ban size={20} className="text-[#dc2626]" />, 
      iconBg: '#fef2f2',
      textColor: 'text-[#DC2626]',
    },
    { 
      label: 'APPROVED', 
      value: stats.approved, 
      icon: <Check size={20} className="text-[#10b981]" strokeWidth={3} />, 
      iconBg: '#ecfdf5',
      textColor: 'text-[#16A34A]',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 mt-1">
      {cards.map((c) => (
        <StatCard key={c.label} {...c} />
      ))}
    </div>
  );
}