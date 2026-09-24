import React from 'react';

export default function DetailField({ label, value }) {
  return (
    <div className="flex items-center justify-between pb-3 border-b border-gray-200/60">
      <span className="w-1/3 text-sm font-medium text-gray-400">{label}</span>
      <span className="w-2/3 text-sm font-bold text-gray-900">{value}</span>
    </div>
  );
}