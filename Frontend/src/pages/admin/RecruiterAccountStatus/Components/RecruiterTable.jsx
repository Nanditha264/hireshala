import React from 'react';
import StatusBadge from './StatusBadge';
const COLUMNS = [ 'S.NO', 'RECRUITER NAME', 'COMPANY', 'DATE OF JOINING', 'COMPANY EMAIL', 'PERSONAL EMAIL', 'CONTACT', 'LAST LOGIN', 'STATUS', ];
export default function RecruiterTable({ rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1100px] text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            {COLUMNS.map((col) => (
              <th
                key={col}
                className="py-3 px-3 text-xs font-semibold text-gray-600 tracking-wide whitespace-nowrap"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b border-gray-100 hover:bg-gray-50">
              <td className="px-4 py-3 text-sm text-gray-500">{r.id}</td>
              <td className="px-4 py-3 text-sm font-semibold text-gray-900 whitespace-nowrap">
                {r.name}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{r.company}</td>
              <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                {r.dateOfJoining}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                {r.companyEmail}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                {r.personalEmail}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{r.contact}</td>
              <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                {r.lastLogin}
              </td>
              <td className="px-4 py-3 whitespace-nowrap">
                <StatusBadge status={r.status} />
              </td> </tr> ))} </tbody> </table> </div> ); }