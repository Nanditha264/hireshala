import React from 'react';
const STATUS_STYLES = { Approved: 'text-emerald-600', Rejected: 'text-red-600', 'On Hold': 'text-amber-600', 'Under Review': 'text-indigo-600', };
export default function StatusBadge({ status }) {
  return (
    <span className={`text-sm font-semibold ${STATUS_STYLES[status] || 'text-gray-500'}`}>
      {status}
    </span>
  );
}