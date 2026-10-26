import React from "react";
import { Search, ChevronDown, ArrowDownToLine } from "lucide-react";

export default function CollegeEnquiriesTable({
  enquiries = [],
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  requirementFilter,
  onRequirementFilterChange,
  stateFilter,
  onStateFilterChange,
  states = [],
  onViewDetails,
  onExportCSV,
}) {
  const getStatusBadge = (st) => {
    switch (st) {
      case "New":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]/80">
            New
          </span>
        );
      case "In Progress":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A]/80">
            In Progress
          </span>
        );
      case "Contacted":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]/80">
            Contacted
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
            {st}
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      {/* SECTION HEADER */}
      <div className="p-5 md:p-6 pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h2 className="text-base md:text-lg font-bold text-[#0F172A]">
            All College Enquiries
          </h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Review submitted college and placement contact details.
          </p>
        </div>
        <div className="text-xs md:text-sm text-[#64748B] font-medium self-end sm:self-auto">
          {enquiries.length} {enquiries.length === 1 ? "record" : "records"}
        </div>
      </div>

      {/* FILTER TOOLBAR */}
      <div className="p-5 md:p-6 pt-4">
        <div className="flex flex-wrap lg:flex-nowrap items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1 min-w-[220px]">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search college, TPO, email or city..."
              className="w-full text-xs md:text-sm pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 bg-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-all"
            />
          </div>

          {/* Status Dropdown */}
          <div className="relative min-w-[130px]">
            <select
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
              className="w-full appearance-none text-xs md:text-sm py-2.5 pl-3.5 pr-8 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium focus:outline-none focus:border-[#2563EB] cursor-pointer"
            >
              <option value="All">All statuses</option>
              <option value="New">New</option>
              <option value="In Progress">In Progress</option>
              <option value="Contacted">Contacted</option>
            </select>
            <ChevronDown
              size={14}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Requirements Dropdown */}
          <div className="relative min-w-[150px]">
            <select
              value={requirementFilter}
              onChange={(e) => onRequirementFilterChange(e.target.value)}
              className="w-full appearance-none text-xs md:text-sm py-2.5 pl-3.5 pr-8 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium focus:outline-none focus:border-[#2563EB] cursor-pointer"
            >
              <option value="All">All requirements</option>
              <option value="Campus Placement">Campus Placement</option>
              <option value="Internship">Internship</option>
              <option value="Career Program">Career Program</option>
              <option value="Industry Workshop">Industry Workshop</option>
              <option value="Other">Other</option>
            </select>
            <ChevronDown
              size={14}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* States Dropdown */}
          <div className="relative min-w-[125px]">
            <select
              value={stateFilter}
              onChange={(e) => onStateFilterChange(e.target.value)}
              className="w-full appearance-none text-xs md:text-sm py-2.5 pl-3.5 pr-8 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium focus:outline-none focus:border-[#2563EB] cursor-pointer"
            >
              <option value="All">All states</option>
              {states.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
            <ChevronDown
              size={14}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
          </div>

          {/* Export CSV Button */}
          {onExportCSV && (
            <button
              type="button"
              onClick={onExportCSV}
              className="flex items-center gap-1.5 px-3.5 py-2.5 text-xs md:text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors shrink-0 shadow-2xs cursor-pointer whitespace-nowrap ml-auto"
            >
              <ArrowDownToLine size={14} className="text-slate-500" />
              Export CSV
            </button>
          )}
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto border-t border-slate-100">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-slate-200/80">
              <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                S.No.
              </th>
              <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                College / Institution Name
              </th>
              <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                State
              </th>
              <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                College Email
              </th>
              <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                College Contact Number
              </th>
              <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                TPO / Placement Head Name
              </th>
              <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                TPO Email
              </th>
              <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                TPO Contact Number
              </th>
              <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                City
              </th>
              <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Student Strength
              </th>
              <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Requirements
              </th>
              <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Submitted
              </th>
              <th className="py-3 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Status
              </th>
              <th className="py-3 px-4 text-center text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap sticky right-0 bg-[#F8FAFC] shadow-[-6px_0_12px_rgba(0,0,0,0.03)] z-10">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white">
            {enquiries.length === 0 ? (
              <tr>
                <td
                  colSpan={14}
                  className="py-12 text-center text-slate-400 text-sm"
                >
                  No college enquiries found matching your criteria.
                </td>
              </tr>
            ) : (
              enquiries.map((row, idx) => (
                <tr
                  key={row.id}
                  className="group hover:bg-[#F8FAFC]/90 transition-colors"
                >
                  {/* S.NO */}
                  <td className="py-3.5 px-4 text-xs text-[#64748B] whitespace-nowrap font-medium">
                    {idx + 1}
                  </td>

                  {/* COLLEGE NAME */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="font-bold text-[#0F172A] text-xs">
                      {row.collegeName}
                    </div>
                  </td>

                  {/* STATE */}
                  <td className="py-3.5 px-4 text-xs text-[#334155] whitespace-nowrap font-medium">
                    {row.state}
                  </td>

                  {/* COLLEGE EMAIL */}
                  <td className="py-3.5 px-4 text-xs whitespace-nowrap font-medium">
                    <a
                      href={`mailto:${row.collegeEmail}`}
                      className="text-[#2563EB] hover:underline"
                    >
                      {row.collegeEmail}
                    </a>
                  </td>

                  {/* COLLEGE CONTACT NUMBER */}
                  <td className="py-3.5 px-4 text-xs whitespace-nowrap font-medium">
                    <a
                      href={`tel:${row.collegeContact}`}
                      className="text-[#2563EB] hover:underline"
                    >
                      {row.collegeContact}
                    </a>
                  </td>

                  {/* TPO NAME */}
                  <td className="py-3.5 px-4 text-xs font-bold text-[#0F172A] whitespace-nowrap">
                    {row.tpoName}
                  </td>

                  {/* TPO EMAIL */}
                  <td className="py-3.5 px-4 text-xs whitespace-nowrap font-medium">
                    <a
                      href={`mailto:${row.tpoEmail}`}
                      className="text-[#2563EB] hover:underline"
                    >
                      {row.tpoEmail}
                    </a>
                  </td>

                  {/* TPO CONTACT NUMBER */}
                  <td className="py-3.5 px-4 text-xs whitespace-nowrap font-medium">
                    <a
                      href={`tel:${row.tpoContact}`}
                      className="text-[#2563EB] hover:underline"
                    >
                      {row.tpoContact}
                    </a>
                  </td>

                  {/* CITY */}
                  <td className="py-3.5 px-4 text-xs text-[#334155] whitespace-nowrap font-medium">
                    {row.city}
                  </td>

                  {/* STUDENT STRENGTH */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="text-xs font-bold text-[#0F172A]">
                      {row.placementStrength}{" "}
                      <span className="font-normal text-slate-500">
                        placement
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {row.internshipStrength} internship
                    </div>
                  </td>

                  {/* REQUIREMENTS */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5 flex-wrap max-w-[220px]">
                      {row.requirements.slice(0, 2).map((req, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-medium border border-slate-200/60 whitespace-nowrap"
                        >
                          {req}
                        </span>
                      ))}
                      {row.requirements.length > 2 && (
                        <span className="px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-semibold border border-slate-200/60">
                          +{row.requirements.length - 2}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* SUBMITTED DATE */}
                  <td className="py-3.5 px-4 text-xs text-[#475569] whitespace-nowrap font-medium">
                    {row.submittedDate}
                  </td>

                  {/* STATUS */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {getStatusBadge(row.status)}
                  </td>

                  {/* FIXED / STICKY ACTION */}
                  <td className="py-3.5 px-4 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F8FAFC] shadow-[-6px_0_12px_rgba(0,0,0,0.03)] z-10 transition-colors">
                    <button
                      type="button"
                      onClick={() => onViewDetails(row)}
                      className="border border-blue-200 text-[#2563EB] hover:bg-[#EFF6FF] text-xs font-medium px-3 py-1 rounded-lg transition-colors cursor-pointer"
                    >
                      View details
                    </button>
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
