import React from 'react';
import { ChevronsUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import EnquiryTableRow from './EnquiryTableRow.jsx';

export default function EnquiryTable({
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
    { key: 'internshipProfile', label: 'Internship Profile' },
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
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="bg-[#f8fafd] border-b border-slate-200/80">
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => onSort && onSort(col.key)}
                className="py-3.5 px-4 text-xs font-semibold text-slate-700 tracking-tight select-none cursor-pointer hover:bg-slate-100/60 transition-colors whitespace-nowrap"
              >
                <div className="flex items-center gap-1.5">
                  <span>{col.label}</span>
                  {renderSortIcon(col.key)}
                </div>
              </th>
            ))}
            <th className="py-3.5 px-4 text-xs font-semibold sticky text-slate-700 tracking-tight text-center whitespace-nowrap">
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
              <EnquiryTableRow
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