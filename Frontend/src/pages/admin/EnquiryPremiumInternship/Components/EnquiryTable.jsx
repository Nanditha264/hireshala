import React from 'react';
import EnquiryTableRow from './EnquiryTableRow.jsx';

export default function EnquiryTable({ enquiries, onViewProfile }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[700px] table-fixed border-collapse text-left">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            <th className="w-[8%] py-3.5 pl-6 pr-2 text-xs font-semibold uppercase tracking-wide text-gray-600">S.NO</th>
            <th className="w-[20%] py-3.5 px-3 text-xs font-semibold uppercase tracking-wide text-gray-600">NAME</th>
            <th className="w-[28%] py-3.5 px-3 text-xs font-semibold uppercase tracking-wide text-gray-600">EMAIL</th>
            <th className="w-[22%] py-3.5 px-3 text-xs font-semibold uppercase tracking-wide text-gray-600">WHATSAPP NUMBER</th>
            <th className="w-[12%] py-3.5 px-3 text-xs font-semibold uppercase tracking-wide text-gray-600">STATUS</th>
            <th className="w-[10%] py-3.5 pl-3 pr-6 text-right text-xs font-semibold uppercase tracking-wide text-gray-600">ACTION</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {enquiries.length === 0 ? (
            <tr>
              <td colSpan={6} className="py-12 px-6 text-center text-sm text-gray-500">
                No enquiries match your search.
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