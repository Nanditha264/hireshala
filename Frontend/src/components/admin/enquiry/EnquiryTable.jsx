import React from 'react';
import { ChevronsUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import ViewButton from '../common/ViewButton';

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

export default function EnquiryTable({
  columns = [],
  enquiries = [],
  onViewProfile,
  sortConfig,
  onSort,
}) {
  const renderSortIcon = (key) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <ChevronsUpDown className="w-3 h-3 text-slate-400 opacity-80" />;
    }
    return sortConfig.direction === 'asc' ? (
      <ArrowUp className="w-3 h-3 text-[#0A58D0]" />
    ) : (
      <ArrowDown className="w-3 h-3 text-[#0A58D0]" />
    );
  };

  return (
    <div className="w-full overflow-x-auto border border-slate-100 rounded-xl font-['Inter']">
      <table className="w-full border-collapse text-left min-w-[1080px]">
        <thead>
          <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 uppercase tracking-wider select-none">
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => onSort && onSort(col.key)}
                className="px-3 py-3 text-[11px] font-medium uppercase tracking-wider text-slate-400 select-none cursor-pointer hover:text-slate-600 transition-colors whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5">
                  <span>{col.label}</span>
                  {renderSortIcon(col.key)}
                </div>
              </th>
            ))}
            <th className="px-3 py-3 text-[11px] font-medium uppercase tracking-wider text-slate-400 text-center whitespace-nowrap sticky right-0 bg-[#FAFBFD] border-l border-slate-200/70 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-20">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white text-[11px] font-normal">
          {enquiries.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + 1}
                className="py-12 px-6 text-center text-xs text-slate-400"
              >
                No enquiries match your search or filters.
              </td>
            </tr>
          ) : (
            enquiries.map((enquiry) => (
              <tr
                key={enquiry.id}
                className="group border-b border-slate-100 hover:bg-blue-50/30 transition-colors text-[11px] font-normal"
              >
                {columns.map((col) => {
                  if (col.key === 'status') {
                    const statusConfig = toneByStatus[enquiry.status] || {
                      bg: 'bg-slate-50 text-slate-600 border-slate-200',
                      dot: 'bg-slate-400',
                    };
                    return (
                      <td key={col.key} className="px-3 py-2.5 text-[11px] whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-normal tracking-normal whitespace-nowrap shadow-2xs ${statusConfig.bg}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${statusConfig.dot}`} />
                          <span>{enquiry.status}</span>
                        </span>
                      </td>
                    );
                  }

                  let cellVal = enquiry[col.key];
                  if (col.key === 'mobile' && !cellVal) {
                    cellVal = enquiry.whatsapp;
                  }

                  return (
                    <td
                      key={col.key}
                      className={`px-3 py-2.5 text-[11px] whitespace-nowrap font-normal ${
                        col.key === 'uniqueId'
                          ? 'text-blue-600'
                          : col.key === 'name'
                          ? 'text-slate-700'
                          : col.key === 'sNo'
                          ? 'text-slate-400 text-center'
                          : 'text-slate-500'
                      }`}
                    >
                      {cellVal !== undefined && cellVal !== null && cellVal !== ''
                        ? cellVal
                        : '—'}
                    </td>
                  );
                })}

                {/* Sticky Action Column with ViewButton */}
                <td className="px-3 py-2 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 transition-colors">
                  <ViewButton
                    onClick={() => onViewProfile(enquiry)}
                    label="View"
                  />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
