import React from "react";
import { STATUS_STYLES, STATUS_DOT } from "./data";
import ViewButton from "../../../../components/admin/common/ViewButton";

const COLUMNS = ["S.NO", "Name", "Email", "Phone", "Status", "Time Cycle", "Action"];

export default function InternshipTable({ rows, onViewProfile }) {
  return (
    <div className="overflow-x-auto -mx-3 sm:mx-0">
      <table className="w-full min-w-[720px] text-sm">
        <thead>
          <tr className="text-left text-[11px] uppercase tracking-wide text-gray-400 bg-[#f8f9fc] border-b border-gray-100">
            {COLUMNS.map((col) => (
              <th key={col} className="py-3 px-3 sm:px-2 font-semibold whitespace-nowrap">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.sno} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60">
              <td className="py-3 px-3 sm:px-2 text-gray-500">{row.sno}</td>
              <td className="py-3 px-3 sm:px-2 font-semibold text-gray-800 whitespace-nowrap">
                {row.name}
              </td>
              <td className="py-3 px-3 sm:px-2 text-gray-500 whitespace-nowrap">{row.email}</td>
              <td className="py-3 px-3 sm:px-2 text-gray-500 whitespace-nowrap">{row.phone}</td>
              <td className="py-3 px-3 sm:px-2 whitespace-nowrap">
                <span className={`inline-flex items-center gap-1.5 font-medium ${STATUS_STYLES[row.status]}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[row.status]}`} />
                  {row.status}
                </span>
              </td>
              {/* TIME CYCLE — always nowrap so it never splits across two lines */}
              <td className="py-3 px-3 sm:px-2 text-gray-500 whitespace-nowrap">{row.days} Days</td>
              <td className="py-3 px-3 sm:px-2">
                <ViewButton onClick={() => onViewProfile?.(row)} label="View" />
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={COLUMNS.length} className="py-8 text-center text-gray-400 text-sm">
                No matching records found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}