import React from 'react';
import { Download, ExternalLink } from 'lucide-react';
import StatusBadge from './StatusBadge';
import ViewButton from '../../../../components/admin/common/ViewButton';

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
            <tr className="bg-[#FAFBFD] border-b border-slate-200/70 text-[11px] font-medium text-slate-400 uppercase tracking-wider select-none">
              <th className="px-3 py-3 text-center w-12">
                S.No
              </th>
              <th className="px-3 py-3">
                COMPANY NAME
              </th>
              <th className="px-3 py-3">
                RECRUITER NAME
              </th>
              <th className="px-3 py-3">
                UNIQUE ID
              </th>
              <th className="px-3 py-3">
                DESIGNATION
              </th>
              <th className="px-3 py-3">
                EMAIL ID
              </th>
              <th className="px-3 py-3">
                MOBILE NO.
              </th>
              <th className="px-3 py-3">
                LOCATION
              </th>
              <th className="px-3 py-3">
                COMPANY WEBSITE
              </th>
              <th className="px-3 py-3">
                COMPANY SIZE
              </th>
              <th className="px-3 py-3">
                HEADQUARTERS
              </th>
              <th className="px-3 py-3">
                ACCOUNT CREATION DATE
              </th>
              <th className="px-3 py-3">
                ACCOUNT STATUS
              </th>
              <th className="px-3 py-3">
                LAST LOGIN
              </th>
              <th className="px-3 py-3 text-center sticky right-0 bg-[#FAFBFD] z-10">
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
                return (
                  <tr
                    key={r.id || r.uniqueId || index}
                    className="group hover:bg-blue-50/30 transition-colors border-b border-slate-100 text-[11px] font-normal text-slate-600"
                  >
                    {/* S.NO. */}
                    <td className="px-3 py-2.5 text-center font-normal text-slate-400">{index + 1}</td>

                    {/* COMPANY NAME */}
                    <td className="px-3 py-2.5 font-normal text-slate-700 whitespace-nowrap">
                      {r.company}
                    </td>

                    {/* RECRUITER NAME */}
                    <td className="px-3 py-2.5 font-normal text-slate-700 whitespace-nowrap">
                      {r.name}
                    </td>

                    {/* UNIQUE ID */}
                    <td className="px-3 py-2.5 font-normal text-blue-600 whitespace-nowrap">
                      {r.uniqueId}
                    </td>

                    {/* DESIGNATION */}
                    <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
                      {r.designation}
                    </td>

                    {/* EMAIL ID */}
                    <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
                      {r.email || r.companyEmail}
                    </td>

                    {/* MOBILE NO. */}
                    <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
                      {r.mobile || r.contact}
                    </td>

                    {/* LOCATION */}
                    <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
                      {r.location}
                    </td>

                    {/* COMPANY WEBSITE */}
                    <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
                      {r.website ? (
                        <a
                          href={r.website}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-blue-600 hover:underline"
                        >
                          Visit website
                          <ExternalLink size={11} />
                        </a>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>

                    {/* COMPANY SIZE */}
                    <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
                      {r.companySize}
                    </td>

                    {/* HEADQUARTERS */}
                    <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
                      {r.headquarters || r.location}
                    </td>

                    {/* ACCOUNT CREATION DATE */}
                    <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
                      {r.accountCreationDate || r.dateOfJoining}
                    </td>

                    {/* ACCOUNT STATUS */}
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <StatusBadge status={r.status} accessBlocked={r.accessBlocked} />
                    </td>

                    {/* LAST LOGIN */}
                    <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
                      {r.lastLogin}
                    </td>

                    {/* ACTION */}
                    <td className="px-3 py-2 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 transition-colors">
                      <ViewButton
                        onClick={() => onViewRecruiter?.(r)}
                        label="View"
                      />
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