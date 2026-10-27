import React from 'react';

export default function StatusBadge({ status, accessBlocked }) {
  const norm = (status || '').toLowerCase();

  if (norm.includes('pending')) {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#FFF8EE] text-[#B45309] border border-[#FDE68A]">
        Pending Verification
      </span>
    );
  }

  if (norm.includes('verified') || norm.includes('approved')) {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
        Verified
      </span>
    );
  }

  if (norm.includes('incomplete')) {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]">
        Incomplete Profile
      </span>
    );
  }

  if (norm.includes('rejected')) {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]">
        Rejected
      </span>
    );
  }

  if (norm.includes('blacklist')) {
    return (
      <div className="flex flex-col items-start gap-0.5">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#FAF5FF] text-[#7E22CE] border border-[#E9D5FF]">
          Blacklist
        </span>
        <span className="text-[11px] text-slate-400 font-normal">Access blocked</span>
      </div>
    );
  }

  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200">
      {status}
    </span>
  );
}