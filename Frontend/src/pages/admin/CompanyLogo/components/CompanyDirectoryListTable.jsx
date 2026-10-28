import React from "react";
import { ExternalLink, Building2, Search, ChevronDown, Plus } from "lucide-react";
import ViewButton from "../../../../components/admin/common/ViewButton";

export default function CompanyDirectoryListTable({
  companies = [],
  totalCount = 0,
  searchTerm = "",
  onSearchChange,
  companyTypeFilter = "all",
  onCompanyTypeFilterChange,
  onAddCompany,
  onViewCompany,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      {/* CARD HEADER & TOOLBAR */}
      <div className="p-4 md:p-5 border-b border-slate-100 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Title and total count */}
        <div className="flex items-center gap-2.5">
          <h2 className="text-base font-bold text-[#0F172A]">
            Company Directory List
          </h2>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
            Total: {totalCount}
          </span>
        </div>

        {/* Search, Filter & Add Button */}
        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
          {/* Search */}
          <div className="relative flex-1 sm:w-64">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search company, website..."
              className="w-full pl-9 pr-3.5 py-2 text-xs md:text-sm bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#165DF5]/20 focus:border-[#165DF5] transition"
            />
          </div>

          {/* Company Type Filter */}
          <div className="relative">
            <select
              value={companyTypeFilter}
              onChange={(e) => onCompanyTypeFilterChange(e.target.value)}
              className="appearance-none pl-3.5 pr-8 py-2 text-xs md:text-sm bg-white border border-slate-200 rounded-xl text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-[#165DF5]/20 focus:border-[#165DF5] cursor-pointer transition"
            >
              <option value="all">All Company Types</option>
              <option value="MNC">MNC</option>
              <option value="Startup">Startup</option>
              <option value="Enterprise">Enterprise</option>
              <option value="Mid-size">Mid-size</option>
            </select>
            <ChevronDown
              size={14}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Add Company Button */}
          {onAddCompany && (
            <button
              type="button"
              onClick={onAddCompany}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#165DF5] hover:bg-[#124bca] active:scale-95 text-white text-xs md:text-sm font-semibold rounded-xl shadow-xs transition cursor-pointer whitespace-nowrap"
            >
              <Plus size={15} />
              <span>Add Company</span>
            </button>
          )}
        </div>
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
              <th className="py-3.5 px-4 text-center">COMPANY ICON</th>
              <th className="py-3.5 px-4">COMPANY WEBSITE</th>
              <th className="py-3.5 px-4">COMPANY TYPE</th>
              <th className="py-3.5 px-4 text-center">TOTAL RECRUITERS</th>
              <th className="py-3.5 px-4 text-center">TOTAL POST</th>
              <th className="py-3.5 px-4 text-center">TOTAL SELECTIONS</th>
              <th className="py-3.5 px-4 text-center">VIEW</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white">
            {companies.length === 0 ? (
              <tr>
                <td
                  colSpan={9}
                  className="py-12 text-center text-slate-400 text-xs"
                >
                  No companies found matching your criteria.
                </td>
              </tr>
            ) : (
              companies.map((row, idx) => (
                <tr
                  key={row.id || idx}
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

                  {/* COMPANY ICON */}
                  <td className="px-4 py-3.5 text-center whitespace-nowrap">
                    <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200/90 bg-white p-1 shadow-2xs">
                      {row.companyIcon ? (
                        <img
                          src={row.companyIcon}
                          alt={row.companyName}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <Building2 size={16} className="text-slate-400" />
                      )}
                    </div>
                  </td>

                  {/* COMPANY WEBSITE */}
                  <td className="px-4 py-3.5 whitespace-nowrap font-medium">
                    <a
                      href={row.companyWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 hover:underline inline-flex items-center gap-1"
                    >
                      {row.companyWebsite}
                      <ExternalLink size={11} className="opacity-70" />
                    </a>
                  </td>

                  {/* COMPANY TYPE */}
                  <td className="px-4 py-3.5 whitespace-nowrap font-medium text-slate-600">
                    {row.companyType}
                  </td>

                  {/* TOTAL RECRUITERS */}
                  <td className="px-4 py-3.5 text-center font-bold text-slate-800 whitespace-nowrap">
                    {row.totalRecruiters}
                  </td>

                  {/* TOTAL POST */}
                  <td className="px-4 py-3.5 text-center font-bold text-slate-800 whitespace-nowrap">
                    {row.totalPost}
                  </td>

                  {/* TOTAL SELECTIONS */}
                  <td className="px-4 py-3.5 text-center font-bold text-emerald-600 whitespace-nowrap">
                    {row.totalSelections}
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
