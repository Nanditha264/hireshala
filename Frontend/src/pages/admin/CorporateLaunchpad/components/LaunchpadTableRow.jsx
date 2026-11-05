import React from 'react';
import { Eye } from 'lucide-react';

const toneByStatus = {
  Resolved: {
    bg: 'bg-emerald-50 text-emerald-600 border-emerald-200/60',
    dot: 'bg-emerald-500',
  },
  Pending: {
    bg: 'bg-amber-50 text-amber-600 border-amber-200/60',
    dot: 'bg-amber-500',
  },
};

export default function LaunchpadTableRow({ enquiry, onViewProfile }) {
  const statusConfig = toneByStatus[enquiry.status] || {
    bg: 'bg-slate-50 text-slate-600 border-slate-200',
    dot: 'bg-slate-400',
  };

  return (
    <tr className="border-b border-slate-100 hover:bg-blue-50/20 transition-colors">
      <td className="py-4 px-4 text-xs font-normal text-slate-700 whitespace-nowrap">
        {enquiry.sNo}
      </td>
      <td className="py-4 px-4 text-xs font-medium text-slate-800 whitespace-nowrap">
        {enquiry.uniqueId}
      </td>
      <td className="py-4 px-4 text-xs font-medium text-slate-800 whitespace-nowrap">
        {enquiry.name}
      </td>
      <td className="py-4 px-4 text-xs font-normal text-slate-600 whitespace-nowrap">
        {enquiry.email}
      </td>
      <td className="py-4 px-4 text-xs font-normal text-slate-600 whitespace-nowrap">
        {enquiry.mobile || enquiry.whatsapp}
      </td>
      <td className="py-4 px-4 text-xs font-normal text-slate-700 whitespace-nowrap">
        {enquiry.topic}
      </td>
      <td className="py-4 px-4 text-xs font-normal text-slate-600 whitespace-nowrap">
        {enquiry.enquiryDate}
      </td>
      <td className="py-4 px-4 text-xs whitespace-nowrap">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-normal whitespace-nowrap shadow-2xs ${statusConfig.bg}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${statusConfig.dot}`} />
          <span>{enquiry.status}</span>
        </span>
      </td>
      <td className="py-4 px-4 text-xs text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#f6f9fe] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10">
        <button
          type="button"
          onClick={() => onViewProfile(enquiry)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-400 text-[#0A58D0] hover:bg-blue-50 hover:border-blue-500 font-medium text-xs transition-colors cursor-pointer active:scale-95"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>View</span>
        </button>
      </td>
    </tr>
  );
}
