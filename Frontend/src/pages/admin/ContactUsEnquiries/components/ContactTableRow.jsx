import React from 'react';
import ViewButton from '../../../../components/admin/common/ViewButton';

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

export default function ContactTableRow({ enquiry, onViewProfile }) {
  const statusConfig = toneByStatus[enquiry.status] || {
    bg: 'bg-slate-50 text-slate-600 border-slate-200',
    dot: 'bg-slate-400',
  };

  return (
    <tr className="group hover:bg-blue-50/30 transition-colors border-b border-slate-100 text-[11px] font-normal text-slate-600">
      <td className="px-3 py-2.5 text-center font-normal text-slate-400 whitespace-nowrap">
        {enquiry.sNo}
      </td>
      <td className="px-3 py-2.5 font-normal text-blue-600 whitespace-nowrap">
        {enquiry.uniqueId}
      </td>
      <td className="px-3 py-2.5 font-normal text-slate-700 whitespace-nowrap">
        {enquiry.name}
      </td>
      <td className="px-3 py-2.5 font-normal text-slate-500 whitespace-nowrap">
        {enquiry.email}
      </td>
      <td className="px-3 py-2.5 font-normal text-slate-500 whitespace-nowrap">
        {enquiry.mobile || enquiry.whatsapp}
      </td>
      <td className="px-3 py-2.5 font-normal text-slate-600 whitespace-nowrap">
        {enquiry.subject}
      </td>
      <td className="px-3 py-2.5 font-normal text-slate-500 whitespace-nowrap">
        {enquiry.enquiryDate}
      </td>
      <td className="px-3 py-2.5 whitespace-nowrap">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-normal tracking-normal whitespace-nowrap ${statusConfig.bg}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${statusConfig.dot}`} />
          <span>{enquiry.status}</span>
        </span>
      </td>
      <td className="px-3 py-2 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 transition-colors">
        <ViewButton
          onClick={() => onViewProfile(enquiry)}
          label="View"
        />
      </td>
    </tr>
  );
}
