import React from "react";
import { Search, Pencil, Plus } from "lucide-react";
import CompanyLogoBadge from "./CompanyLogoBadge";

export default function CompanyLogoTable({
  companies = [],
  totalCount = 10,
  searchTerm = "",
  onSearchChange,
  visibilityFilter = "all",
  onVisibilityFilterChange,
  sortBy = "recently",
  onSortByChange,
  onToggleVisibility,
  onEdit,
  onDelete,
  onAddCompany,
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      {/* FILTER & SEARCH BAR */}
      <div className="p-4 md:p-5 border-b border-slate-100 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search company name..."
            className="w-full pl-10 pr-4 py-2 text-xs md:text-sm bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
          />
        </div>

        {/* Filters & Sorting & Add Company */}
        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap">
          {/* Visibility Filter */}
          <select
            value={visibilityFilter}
            onChange={(e) => onVisibilityFilterChange(e.target.value)}
            className="px-3.5 py-2 text-xs md:text-sm bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition"
          >
            <option value="all">All Visibility</option>
            <option value="visible">Visible</option>
            <option value="hidden">Hidden</option>
          </select>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
            className="px-3.5 py-2 text-xs md:text-sm bg-white border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition"
          >
            <option value="recently">Sort: Recently added</option>
            <option value="name-asc">Sort: Name A-Z</option>
            <option value="name-desc">Sort: Name Z-A</option>
            <option value="visible-first">Sort: Visibility</option>
          </select>

          {/* Add Company Button */}
          {onAddCompany && (
            <button
              type="button"
              onClick={onAddCompany}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#165DF5] hover:bg-blue-700 active:scale-95 text-white text-xs md:text-sm font-semibold rounded-xl shadow-xs transition cursor-pointer whitespace-nowrap"
            >
              <Plus size={15} />
              <span>Add Company</span>
            </button>
          )}
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse table-fixed min-w-[720px]">
          <thead>
            <tr className="border-b border-slate-100 bg-[#F8FAFC]">
              <th className="py-4 px-6 text-xs font-semibold text-[#64748B] w-[12%] text-center">
                S.NO
              </th>
              <th className="py-4 px-6 text-xs font-semibold text-[#64748B] w-[18%]">
                LOGO
              </th>
              <th className="py-4 px-6 text-xs font-semibold text-[#64748B] w-[30%]">
                COMPANY
              </th>
              <th className="py-4 px-6 text-xs font-semibold text-[#64748B] w-[22%]">
                WEBSITE DISPLAY
              </th>
              <th className="py-4 px-6 text-xs font-semibold text-[#64748B] w-[18%] text-center">
                ACTIONS
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white">
            {companies.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="py-12 text-center text-slate-400 text-sm"
                >
                  No companies found matching your criteria.
                </td>
              </tr>
            ) : (
              companies.map((company, index) => (
                <tr
                  key={company.id || index}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                    {/* S.NO */}
                    <td className="py-4 px-6 text-xs font-medium text-slate-500 text-center">
                      {index + 1}
                    </td>

                    {/* Logo */}
                    <td className="py-4 px-6">
                      <CompanyLogoBadge company={company} />
                    </td>

                    {/* Company */}
                    <td className="py-4 px-6">
                      <div>
                        <div className="font-bold text-sm text-[#0F172A]">
                          {company.name}
                        </div>
                        <div className="text-xs text-[#94A3B8]">
                          Company profile
                        </div>
                      </div>
                    </td>

                    {/* Website Display Toggle */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onToggleVisibility(company.id)}
                          aria-label={`Toggle visibility for ${company.name}`}
                          className={`w-11 h-6 flex items-center rounded-full p-0.5 transition-colors duration-200 cursor-pointer ${
                            company.visible ? "bg-[#10B981]" : "bg-slate-300"
                          }`}
                        >
                          <div
                            className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-200 ${
                              company.visible
                                ? "translate-x-5"
                                : "translate-x-0"
                            }`}
                          />
                        </button>
                        <span
                          className={`text-xs md:text-sm font-medium ${
                            company.visible
                              ? "text-[#059669]"
                              : "text-[#64748B]"
                          }`}
                        >
                          {company.visible ? "Visible" : "Hidden"}
                        </span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-center">
                      <div className="flex items-center justify-center gap-2">
                        {/* Edit Button */}
                        <button
                          type="button"
                          onClick={() => onEdit(company)}
                          className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-2xs transition cursor-pointer"
                        >
                          <Pencil size={12} className="text-slate-500" />
                          <span>Edit</span>
                        </button>

                        {/* Delete Button */}
                        <button
                          type="button"
                          onClick={() => onDelete(company)}
                          className="border border-rose-200 bg-white hover:bg-rose-50 text-[#EF4444] text-xs font-semibold px-3 py-1.5 rounded-lg shadow-2xs transition cursor-pointer"
                        >
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* FOOTER */}
      <div className="p-4 md:px-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
        <span>
          Showing {companies.length} of {totalCount} companies
        </span>
        <span className="text-[#94A3B8]">
          Company list visibility is controlled by the toggle.
        </span>
      </div>
    </div>
  );
}
