import React from "react";
import { ArrowDownToLine, ChevronLeft, ChevronRight } from "lucide-react";
import ViewButton from "../../../../components/admin/common/ViewButton";

export default function CompanyEnquiriesTable({
  enquiries = [],
  totalCount = 8,
  onViewDetails,
  onEditEnquiry,
  onExportCSV,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
}) {
  const getHiringTypeBadge = (type) => {
    switch (type) {
      case "Full-time":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]">
            Full-time
          </span>
        );
      case "Internship":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F3E8FF] text-[#9333EA] border border-[#E9D5FF]">
            Internship
          </span>
        );
      case "Part-time":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
            Part-time
          </span>
        );
      case "Contract":
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFF7ED] text-[#EA580C] border border-[#FFEDD5]">
            Contract
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
            {type}
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      {/* SECTION HEADER */}
      <div className="p-5 md:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <h2 className="text-base md:text-lg font-bold text-[#0F172A]">
            All Company Enquiries
          </h2>
          <span className="text-sm font-semibold text-slate-400">
            ({enquiries.length})
          </span>
        </div>

        {/* Export CSV Button */}
        <button
          type="button"
          onClick={onExportCSV}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs md:text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all shadow-2xs cursor-pointer self-start sm:self-auto"
        >
          <ArrowDownToLine size={14} className="text-slate-500" />
          Export CSV
        </button>
      </div>

      {/* HORIZONTAL SCROLLABLE TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-slate-200/80">
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                S. No.
              </th>
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Company Name
              </th>
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Contact Person
              </th>
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Work Email
              </th>
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Mobile No.
              </th>
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Company Website
              </th>
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Country
              </th>
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Enquiry Date
              </th>
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Hiring Type
              </th>
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Job Role
              </th>
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                No. of Openings
              </th>
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Job Location
              </th>
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Experience Required
              </th>
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Salary / Stipend Range
              </th>
              <th className="py-3.5 px-4 text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap">
                Expected Hiring Timeline
              </th>
              <th className="py-3.5 px-4 text-center text-[11px] font-bold uppercase tracking-wider text-[#64748B] whitespace-nowrap sticky right-0 bg-[#F8FAFC] shadow-[-6px_0_12px_rgba(0,0,0,0.05)] z-10">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 bg-white">
            {enquiries.length === 0 ? (
              <tr>
                <td
                  colSpan={16}
                  className="py-12 text-center text-slate-400 text-sm"
                >
                  No company enquiries found matching your criteria.
                </td>
              </tr>
            ) : (
              enquiries.map((row, idx) => (
                <tr
                  key={row.id}
                  className="group hover:bg-[#F8FAFC]/90 transition-colors"
                >
                  {/* S. NO. */}
                  <td className="py-3.5 px-4 text-xs text-[#64748B] whitespace-nowrap font-medium">
                    {row.sNo || idx + 1}
                  </td>

                  {/* COMPANY NAME */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className="font-bold text-[#0F172A] text-xs">
                      {row.companyName}
                    </span>
                  </td>

                  {/* CONTACT PERSON */}
                  <td className="py-3.5 px-4 text-xs text-[#334155] whitespace-nowrap font-medium">
                    {row.contactPerson}
                  </td>

                  {/* WORK EMAIL */}
                  <td className="py-3.5 px-4 text-xs whitespace-nowrap font-medium">
                    <a
                      href={`mailto:${row.workEmail}`}
                      className="text-[#2563EB] hover:underline"
                    >
                      {row.workEmail}
                    </a>
                  </td>

                  {/* MOBILE NO. */}
                  <td className="py-3.5 px-4 text-xs text-[#334155] whitespace-nowrap font-medium">
                    {row.mobileNo}
                  </td>

                  {/* COMPANY WEBSITE */}
                  <td className="py-3.5 px-4 text-xs whitespace-nowrap font-medium">
                    <a
                      href={
                        row.companyWebsite?.startsWith("http")
                          ? row.companyWebsite
                          : `https://${row.companyWebsite}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#2563EB] hover:underline"
                    >
                      {row.companyWebsite}
                    </a>
                  </td>

                  {/* COUNTRY */}
                  <td className="py-3.5 px-4 text-xs text-[#334155] whitespace-nowrap font-medium">
                    {row.country}
                  </td>

                  {/* ENQUIRY DATE */}
                  <td className="py-3.5 px-4 text-xs text-[#475569] whitespace-nowrap font-medium">
                    {row.enquiryDate}
                  </td>

                  {/* HIRING TYPE */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {getHiringTypeBadge(row.hiringType)}
                  </td>

                  {/* JOB ROLE */}
                  <td className="py-3.5 px-4 text-xs text-[#0F172A] whitespace-nowrap font-semibold">
                    {row.jobRole}
                  </td>

                  {/* NO. OF OPENINGS */}
                  <td className="py-3.5 px-4 text-xs text-[#334155] whitespace-nowrap font-medium">
                    {row.openings}
                  </td>

                  {/* JOB LOCATION */}
                  <td className="py-3.5 px-4 text-xs text-[#334155] whitespace-nowrap font-medium">
                    {row.jobLocation}
                  </td>

                  {/* EXPERIENCE REQUIRED */}
                  <td className="py-3.5 px-4 text-xs text-[#475569] whitespace-nowrap font-medium">
                    {row.experienceRequired}
                  </td>

                  {/* SALARY / STIPEND RANGE */}
                  <td className="py-3.5 px-4 text-xs text-[#0F172A] whitespace-nowrap font-semibold">
                    {row.salaryRange}
                  </td>

                  {/* EXPECTED HIRING TIMELINE */}
                  <td className="py-3.5 px-4 text-xs text-[#475569] whitespace-nowrap font-medium">
                    {row.timeline}
                  </td>

                  {/* ACTION - VIEW BUTTON */}
                  <td className="py-3 px-4 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F8FAFC] shadow-[-6px_0_12px_rgba(0,0,0,0.05)] z-10 transition-colors">
                    <ViewButton
                      onClick={() => onViewDetails(row)}
                      label="View"
                      className="mx-auto"
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* FOOTER PAGINATION */}
      <div className="p-4 md:px-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
        <span>
          Showing 1–{enquiries.length} of {totalCount} enquiries
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed shadow-2xs transition"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            className="w-8 h-8 rounded-lg bg-[#165DF5] text-white font-semibold flex items-center justify-center shadow-xs"
          >
            {currentPage}
          </button>
          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed shadow-2xs transition"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
