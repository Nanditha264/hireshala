import { memo } from "react";
import { ExternalLink } from "lucide-react";
import CommonPagination from "../../../../components/admin/common/CommonPagination";

const OpportunityTable = ({
  opportunities = [],
  loading = false,
  hasActiveFilters = false,
  totalItems = 0,
  totalPages: propTotalPages,
  currentPage = 1,
  rowsPerPage = 10,
  onPageChange,
  onRowsPerPageChange,
  onSelectOpportunity,
  hasActiveFilters = false,
  onClearFilters,
}) => {
  const totalPages =
    propTotalPages || Math.max(1, Math.ceil(totalItems / rowsPerPage));

  return (
    <div className="font-['Inter',sans-serif]">
      {/* Table Scrollable Container */}
      <div className="overflow-x-auto min-h-[360px]">
        <table className="w-full text-left border-collapse min-w-[1750px]">
          <thead>
            <tr className="border-b border-[#F1F5F9] bg-[#F8FAFC]/40 text-[11px] font-semibold text-[#64748B] uppercase tracking-wider select-none">
              <th className="py-3 px-3.5 w-14">S.NO.</th>
              <th className="py-3 px-3.5">JOB ID</th>
              <th className="py-3 px-3.5">PROFILE</th>
              <th className="py-3 px-3.5">RECRUITER NAME</th>
              <th className="py-3 px-3.5">RECRUITER ID</th>
              <th className="py-3 px-3.5">MOBILE NO.</th>
              <th className="py-3 px-3.5">EMAIL ID</th>
              <th className="py-3 px-3.5">POSTED DATE</th>
              <th className="py-3 px-3.5">TOTAL APPLICATIONS</th>
              <th className="py-3 px-3.5">TODAY</th>
              <th className="py-3 px-3.5">THIS MONTH</th>
              <th className="py-3 px-3.5">PENDING INTERVIEWS</th>
              <th className="py-3 px-3.5">COMPLETED INTERVIEWS</th>
              <th className="py-3 px-3.5">STATUS</th>
              <th className="py-3 px-3.5">ACTION</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F8FAFC]">
            {opportunities.length === 0 ? (
              <tr>
                <td colSpan={15} className="py-12 text-center text-xs text-[#94A3B8]">
                  {loading ? (
                    "Loading premium opportunities..."
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <span>No premium opportunities found matching your filters.</span>
                      {hasActiveFilters && onClearFilters && (
                        <button
                          type="button"
                          onClick={onClearFilters}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold transition cursor-pointer"
                        >
                          Clear Filters
                        </button>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            ) : (
              opportunities.map((item, index) => {
                const sNoDisplay =
                  (currentPage - 1) * rowsPerPage + index + 1;
                const isActive = item.status === "Active";

                return (
                  <tr
                    key={item.id || item.jobId || index}
                    onClick={() => onSelectOpportunity(item)}
                    className="hover:bg-slate-50/60 transition-colors cursor-pointer"
                  >
                    {/* S.NO. */}
                    <td className="py-3.5 px-3.5 text-xs text-[#64748B] font-normal">
                      {sNoDisplay}
                    </td>

                    {/* JOB ID */}
                    <td className="py-3.5 px-3.5 text-xs font-semibold text-[#2563EB] whitespace-nowrap hover:underline">
                      {item.jobId}
                    </td>

                    {/* PROFILE (Title + Type) */}
                    <td className="py-3.5 px-3.5 whitespace-nowrap">
                      <div className="text-xs font-bold text-[#0F172A] leading-snug">
                        {item.profile}
                      </div>
                      <div className="text-[11px] text-[#94A3B8] font-normal mt-0.5">
                        {item.type}
                      </div>
                    </td>

                    {/* RECRUITER NAME */}
                    <td className="py-3.5 px-3.5 text-xs font-medium text-[#0F172A] whitespace-nowrap">
                      {item.recruiterName}
                    </td>

                    {/* RECRUITER ID */}
                    <td className="py-3.5 px-3.5 text-xs text-[#64748B] font-normal whitespace-nowrap">
                      {item.recruiterId}
                    </td>

                    {/* MOBILE NO. */}
                    <td className="py-3.5 px-3.5 text-xs text-[#64748B] font-normal whitespace-nowrap">
                      {item.mobile}
                    </td>

                    {/* EMAIL ID */}
                    <td className="py-3.5 px-3.5 text-xs text-[#64748B] font-normal whitespace-nowrap">
                      <span className="truncate block max-w-[180px]" title={item.email}>
                        {item.email}
                      </span>
                    </td>

                    {/* POSTED DATE */}
                    <td className="py-3.5 px-3.5 text-xs text-[#64748B] font-normal whitespace-nowrap">
                      {item.postedDate}
                    </td>

                    {/* TOTAL APPLICATIONS */}
                    <td className="py-3.5 px-3.5 text-xs font-bold text-[#0F172A] whitespace-nowrap">
                      {item.totalApplications}
                    </td>

                    {/* TODAY */}
                    <td className="py-3.5 px-3.5 text-xs text-[#334155] font-normal whitespace-nowrap">
                      {item.today}
                    </td>

                    {/* THIS MONTH */}
                    <td className="py-3.5 px-3.5 text-xs text-[#334155] font-normal whitespace-nowrap">
                      {item.thisMonth}
                    </td>

                    {/* PENDING INTERVIEWS */}
                    <td className="py-3.5 px-3.5 text-xs text-[#334155] font-normal whitespace-nowrap">
                      {item.pendingInterviews}
                    </td>

                    {/* COMPLETED INTERVIEWS */}
                    <td className="py-3.5 px-3.5 text-xs text-[#334155] font-normal whitespace-nowrap">
                      {item.completedInterviews}
                    </td>

                    {/* STATUS */}
                    <td className="py-3.5 px-3.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                          isActive
                            ? "bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]"
                            : "bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    {/* ACTION */}
                    <td className="py-3.5 px-3.5 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectOpportunity(item);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-md border border-[#BFDBFE] text-[#2563EB] hover:bg-blue-50 text-xs font-semibold transition cursor-pointer shadow-2xs"
                      >
                        <span>View Details</span>
                        <ExternalLink className="w-3 h-3 stroke-[2.2]" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Unified Admin Pagination - exactly like Student Accounts */}
      <CommonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        rowsPerPage={rowsPerPage}
        pageSizeOptions={[10, 25, 50, 100]}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
        itemLabel="opportunities"
      />
    </div>
  );
};

export default memo(OpportunityTable);

