import React from "react";
import { ExternalLink } from "lucide-react";
import ViewButton from "../../../../components/admin/common/ViewButton";

export default function NotListedCompaniesTable({
  companies = [],
  onDeleteCompany,
  onAddToList,
  onViewCompany,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      {/* CARD HEADER */}
      <div className="p-5 md:px-6 border-b border-slate-100 flex items-center justify-between">
        <h2 className="text-base font-bold text-[#0F172A]">
          Not Listed Companies (Pending Approvals)
        </h2>
        <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
          Pending: {companies.length}
        </span>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-bold text-slate-700 uppercase tracking-wider select-none">
              <th className="py-3.5 px-4 text-center w-16 text-slate-500">
                S.NO
              </th>
              <th className="py-3.5 px-4">COMPANY NAME</th>
              <th className="py-3.5 px-4">RECRUITER NAME</th>
              <th className="py-3.5 px-4">WEBSITE</th>
              <th className="py-3.5 px-4 text-center">DELETE BUTTON</th>
              <th className="py-3.5 px-4 text-center">ADD TO LIST BUTTON</th>
              <th className="py-3.5 px-4 text-center">VIEW BUTTON</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white">
            {companies.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="py-12 text-center text-slate-400 text-xs"
                >
                  No pending companies waiting for approval.
                </td>
              </tr>
            ) : (
              companies.map((row, idx) => (
                <tr
                  key={row.id}
                  className="hover:bg-slate-50/60 transition-colors border-b border-slate-100 text-xs text-slate-700"
                >
                  {/* S.NO */}
                  <td className="px-4 py-3.5 text-center font-normal text-slate-500">
                    {row.sNo || idx + 1}
                  </td>

                  {/* COMPANY NAME */}
                  <td className="px-4 py-3.5 font-bold text-slate-800 whitespace-nowrap">
                    {row.companyName}
                  </td>

                  {/* RECRUITER NAME */}
                  <td className="px-4 py-3.5 font-medium text-slate-600 whitespace-nowrap">
                    {row.recruiterName}
                  </td>

                  {/* WEBSITE */}
                  <td className="px-4 py-3.5 whitespace-nowrap font-medium">
                    <a
                      href={row.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 hover:underline inline-flex items-center gap-1"
                    >
                      {row.website}
                      <ExternalLink size={11} className="opacity-70" />
                    </a>
                  </td>

                  {/* DELETE BUTTON */}
                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onDeleteCompany?.(row)}
                      className="px-4 py-1.5 rounded-full bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold transition cursor-pointer active:scale-95"
                    >
                      Delete
                    </button>
                  </td>

                  {/* ADD TO LIST BUTTON */}
                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onAddToList?.(row)}
                      className="px-4 py-1.5 rounded-full bg-[#00875A] hover:bg-[#00724c] text-white text-xs font-semibold shadow-xs transition cursor-pointer active:scale-95"
                    >
                      Add to List
                    </button>
                  </td>

                  {/* VIEW BUTTON */}
                  <td className="px-4 py-3 text-center whitespace-nowrap">
                    <ViewButton
                      onClick={() => onViewCompany?.(row)}
                      label="View"
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
