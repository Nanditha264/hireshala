import React from 'react';
import { Download, ExternalLink } from 'lucide-react';
import StatusBadge from './StatusBadge';

const AVATAR_COLORS = [
  'bg-blue-100 text-blue-700',
  'bg-indigo-100 text-indigo-700',
  'bg-sky-100 text-sky-700',
  'bg-emerald-100 text-emerald-700',
  'bg-amber-100 text-amber-700',
  'bg-purple-100 text-purple-700',
  'bg-rose-100 text-rose-700',
];

export default function RecruiterTable({
  rows = [],
  onViewRecruiter,
  onExportFiltered,
  pagination,
}) {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden">
      {/* Table Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-slate-100">
        <div>
          <h3 className="text-base font-bold text-slate-900">Recruiter Account List</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Open a profile to review submitted details and approve, reject, edit, blacklist or block access.
          </p>
        </div>
        <button
          type="button"
          onClick={onExportFiltered}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 shadow-sm transition-colors"
        >
          <Download size={14} className="text-slate-500" />
          Export filtered list
        </button>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1500px] text-left border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-slate-200/80">
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                S.NO.
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                COMPANY NAME
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                RECRUITER NAME
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                UNIQUE ID
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                DESIGNATION
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                EMAIL ID
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                MOBILE NO.
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                LOCATION
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                COMPANY WEBSITE
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                COMPANY SIZE
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                HEADQUARTERS
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                ACCOUNT CREATION DATE
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                ACCOUNT STATUS
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                LAST LOGIN
              </th>
              <th className="px-4 py-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider text-right pr-6">
                ACTION
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={15} className="text-center py-12 text-slate-400 text-xs">
                  No recruiter accounts match the selected filters.
                </td>
              </tr>
            ) : (
              rows.map((r, index) => {
                const colorClass = AVATAR_COLORS[index % AVATAR_COLORS.length];

                return (
                  <tr
                    key={r.id || r.uniqueId || index}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    {/* S.NO. */}
                    <td className="px-4 py-3.5 text-xs text-slate-500">{index + 1}</td>

                    {/* COMPANY NAME */}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">

                        <div>
                          <p className="text-xs font-semibold text-slate-900 leading-tight">
                            {r.company}
                          </p>

                        </div>
                      </div>
                    </td>

                    {/* RECRUITER NAME */}
                    <td className="px-4 py-3.5 text-xs font-medium text-slate-800 whitespace-nowrap">
                      {r.name}
                    </td>

                    {/* UNIQUE ID */}
                    <td className="px-4 py-3.5 text-xs font-semibold text-[#005DF6] whitespace-nowrap">
                      {r.uniqueId}
                    </td>

                    {/* DESIGNATION */}
                    <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                      {r.designation}
                    </td>

                    {/* EMAIL ID */}
                    <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                      {r.email || r.companyEmail}
                    </td>

                    {/* MOBILE NO. */}
                    <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                      {r.mobile || r.contact}
                    </td>

                    {/* LOCATION */}
                    <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                      {r.location}
                    </td>

                    {/* COMPANY WEBSITE */}
                    <td className="px-4 py-3.5 text-xs whitespace-nowrap">
                      {r.website ? (
                        <a
                          href={r.website}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[#005DF6] hover:underline"
                        >
                          Visit website
                          <ExternalLink size={11} />
                        </a>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>

                    {/* COMPANY SIZE */}
                    <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                      {r.companySize}
                    </td>

                    {/* HEADQUARTERS */}
                    <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                      {r.headquarters || r.location}
                    </td>

                    {/* ACCOUNT CREATION DATE */}
                    <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                      {r.accountCreationDate || r.dateOfJoining}
                    </td>

                    {/* ACCOUNT STATUS */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <StatusBadge status={r.status} accessBlocked={r.accessBlocked} />
                    </td>

                    {/* LAST LOGIN */}
                    <td className="px-4 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                      {r.lastLogin}
                    </td>

                    {/* ACTION */}
                    <td className="px-4 py-3.5 text-right whitespace-nowrap pr-6">
                      <button
                        type="button"
                        onClick={() => onViewRecruiter?.(r)}
                        className="inline-flex items-center justify-center px-3 py-1 text-xs font-medium text-[#005DF6] bg-blue-50/60 hover:bg-blue-100/80 border border-blue-200/60 rounded-lg transition-colors"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Seamless Pagination inside table card */}
      {pagination}
    </div>
  );
}