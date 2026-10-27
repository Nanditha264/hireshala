import React from 'react';
import { ChevronsUpDown, ArrowUp, ArrowDown, Eye } from 'lucide-react';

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
      return <ChevronsUpDown className="w-3.5 h-3.5 text-blue-400 opacity-80" />;
    }
    return sortConfig.direction === 'asc' ? (
      <ArrowUp className="w-3.5 h-3.5 text-[#0A58D0]" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-[#0A58D0]" />
    );
  };

  return (
    <div className="w-full overflow-x-auto border border-slate-100 rounded-xl">
      <table className="w-full border-collapse text-left min-w-[1080px]">
        <thead>
          <tr className="bg-[#f8fafd] border-b border-slate-200/80">
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => onSort && onSort(col.key)}
                className="py-3 px-4 text-xs font-medium text-slate-500 tracking-tight select-none cursor-pointer hover:bg-slate-100/60 transition-colors whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5">
                  <span>{col.label}</span>
                  {renderSortIcon(col.key)}
                </div>
              </th>
            ))}
            <th className="py-3 px-4 text-xs font-medium text-slate-500 tracking-tight text-center whitespace-nowrap sticky right-0 bg-[#f8fafd] border-l border-slate-200/80 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-20">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {enquiries.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + 1}
                className="py-12 px-6 text-center text-sm text-slate-400"
              >
                No enquiries match your search or filters.
              </td>
            </tr>
          ) : (
            enquiries.map((enquiry) => (
              <tr
                key={enquiry.id}
                className="group border-b border-slate-100 hover:bg-blue-50/20 transition-colors"
              >
                {columns.map((col) => {
                  if (col.key === 'status') {
                    const statusConfig = toneByStatus[enquiry.status] || {
                      bg: 'bg-slate-50 text-slate-600 border-slate-200',
                      dot: 'bg-slate-400',
                    };
                    return (
                      <td key={col.key} className="py-3 px-4 text-xs whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-normal tracking-normal whitespace-nowrap shadow-2xs ${statusConfig.bg}`}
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
                      className={`py-3 px-4 text-xs whitespace-nowrap font-normal ${
                        col.key === 'uniqueId'
                          ? 'text-blue-600'
                          : col.key === 'name'
                          ? 'text-slate-700'
                          : col.key === 'sNo'
                          ? 'text-slate-400'
                          : 'text-slate-500'
                      }`}
                    >
                      {cellVal !== undefined && cellVal !== null && cellVal !== ''
                        ? cellVal
                        : '—'}
                    </td>
                  );
                })}

                {/* Sticky Action Column with View Button */}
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
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
