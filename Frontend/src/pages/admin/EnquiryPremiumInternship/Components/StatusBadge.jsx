import React from 'react';

const toneByStatus = {
  Resolved: { color: 'text-emerald-600', dot: 'bg-emerald-600' },
  Pending: { color: 'text-amber-600', dot: 'bg-amber-600' },
  Rejected: { color: 'text-red-600', dot: 'bg-red-600' },
};

export default function StatusBadge({ status }) {
  const currentTone = toneByStatus[status] || { color: 'text-gray-600', dot: 'bg-gray-600' };

  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-semibold ${currentTone.color}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${currentTone.dot}`} />
      {status}
    </span>
  );
}