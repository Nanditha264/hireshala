import React from 'react';

const statusStyles = {
  Resolved: 'bg-[#e8fadf] text-[#15803d] border-[#bbf7d0]',
  Pending: 'bg-[#fef3c7] text-[#b45309] border-[#fde68a]',
  Enrolled: 'bg-[#dbeafe] text-[#1d4ed8] border-[#bfdbfe]',
  Rejected: 'bg-[#ffe4e6] text-[#be123c] border-[#fecdd3]',
  // Fallback styling if status is undefined or different
  default: 'bg-gray-100 text-gray-700 border-gray-200',
};

export default function StatusPill({ status }) {
  const currentStyle = statusStyles[status] || statusStyles.default;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold ${currentStyle}`}
    >
      {status}
    </span>
  );
}