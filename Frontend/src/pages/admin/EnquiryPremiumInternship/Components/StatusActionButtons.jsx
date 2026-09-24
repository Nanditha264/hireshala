import React from 'react';

const statusConfigs = [
  { 
    status: 'Pending', 
    style: 'bg-[#fff8ee] text-[#f59e0b] border-[#fde68a] hover:bg-[#fef3c7]' 
  },
  { 
    status: 'Resolved', 
    style: 'bg-[#e6fcf0] text-[#10b981] border-[#a7f3d0] hover:bg-[#d1fae5]' 
  },
  { 
    status: 'Rejected', 
    style: 'bg-[#ffebee] text-[#ef4444] border-[#fca5a5] hover:bg-[#fee2e2]' 
  },
];

export default function StatusActionButtons({ activeStatus, onSelect }) {
  return (
    <div className="flex gap-3 pt-1">
      {statusConfigs.map(({ status, style }) => {
        const isActive = activeStatus === status;
        return (
          <button
            key={status}
            type="button"
            onClick={() => onSelect(status)}
            className={`flex-1 rounded-2xl border py-3.5 text-sm font-bold transition-all ${style} ${
              isActive ? 'ring-2 ring-offset-1 ring-current' : ''
            }`}
          >
            {status}
          </button>
        );
      })}
    </div>
  );
}