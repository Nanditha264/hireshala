import React from 'react';
import { ChevronsUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import ContactTableRow from './ContactTableRow.jsx';

export default function ContactTable({
  enquiries,
  onViewProfile,
  sortConfig,
  onSort,
}) {
  const columns = [
    { key: 'sNo', label: 'S.No.' },
    { key: 'uniqueId', label: 'Unique ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email ID' },
    { key: 'mobile', label: 'Mobile No.' },
    { key: 'subject', label: 'Subject' },
    { key: 'enquiryDate', label: 'Enquiry Date' },
    { key: 'status', label: 'Status' },
  ];

  const renderSortIcon = (key) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <ChevronsUpDown className="w-3.5 h-3.5 text-blue-400 opacity-80" />;
    }
    return sortConfig.direction === 'asc' ? (
      <ArrowUp className="w-3.5 h-3.5 text-blue-600" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-blue-600" />
    );
  };

  return (
    <div className="w-full overflow-x-auto border border-slate-100 rounded-xl">
      <table className="w-full border-collapse text-left min-w-[1080px]">
        <thead>
          <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 uppercase tracking-wider select-none">
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => onSort && onSort(col.key)}
                className={`py-3 px-3 text-[11px] font-medium uppercase tracking-wider text-slate-400 select-none cursor-pointer hover:text-slate-600 transition-colors whitespace-nowrap ${
                  col.key === 'sNo' ? 'text-center w-12' : ''
                }`}
              >
                <div className={`flex items-center gap-1.5 ${col.key === 'sNo' ? 'justify-center' : ''}`}>
                  <span>{col.label}</span>
                  {renderSortIcon(col.key)}
                </div>
              </th>
            ))}
            <th className="py-3 px-3 text-[11px] font-medium uppercase tracking-wider text-slate-400 text-center whitespace-nowrap sticky right-0 bg-[#FAFBFD] border-l border-slate-200/70 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-20">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {enquiries.length === 0 ? (
            <tr>
              <td colSpan={9} className="py-12 px-6 text-center text-sm text-slate-400">
                No enquiries match your search or filters.
              </td>
            </tr>
          ) : (
            enquiries.map((enquiry) => (
              <ContactTableRow
                key={enquiry.id}
                enquiry={enquiry}
                onViewProfile={onViewProfile}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
