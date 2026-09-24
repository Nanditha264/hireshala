import React from 'react';
import StatusPill from './StatusPill.jsx';

export default function ProfileSummary({ name, email, status }) {
  return (
    <div className="flex items-center gap-3.5 rounded-2xl border border-[#e5e9f2] bg-[#f8fafd] p-4">
      {/* Solid filled user avatar matching Image 2 */}
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0f3eb5] text-white shadow-sm">
        <svg 
          className="h-6 w-6 fill-current" 
          viewBox="0 0 24 24"
        >
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
        </svg>
      </div>

      {/* Text & Pill Header Container */}
      <div className="flex min-w-0 flex-col gap-0.5">
        <div className="flex items-center gap-2.5">
          <span className="text-base font-bold text-[#111827] leading-tight">{name}</span>
          <StatusPill status={status} />
        </div>
        <span className="text-sm font-normal text-[#8a94a6] leading-tight">{email}</span>
      </div>
    </div>
  );
}