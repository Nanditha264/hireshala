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
    },
    { 
      label: 'UNDER REVIEW', 
      value: stats.underReview, 
      icon: <Hourglass size={20} className="text-[#d97706]" />, 
      iconBg: '#fffbeb', 
    },
    { 
      label: 'REJECTED', 
      value: stats.rejected, 
      icon: <Ban size={20} className="text-[#dc2626]" />, 
      iconBg: '#fef2f2', 
    },
    { 
      label: 'APPROVED', 
      value: stats.approved, 
      icon: <Check size={20} className="text-[#10b981]" strokeWidth={3} />, 
      iconBg: '#ecfdf5', 
    },
  ];

  return (
    /* Changed grid-cols-1 to grid-cols-2 on mobile with a tight gap (gap-3 sm:gap-5) */
    <div className="grid grid-cols-2 gap-3 mt-1 sm:grid-cols-2 lg:grid-cols-4 sm:gap-5">
      {cards.map((c) => (
        <StatCard key={c.label} {...c} />
      ))}
    </div>
  );
}