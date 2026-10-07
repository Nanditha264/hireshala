import { useState, useEffect } from "react";
import { Inbox, Eye, CheckCircle, XCircle } from "lucide-react";
import CommonPagination from "../../../components/admin/common/CommonPagination";

const ShortlistedTable = ({
  candidates = [],
  loading = false,
  onViewProfile,
  onSelectCandidate,
  onRejectCandidate,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const totalItems = candidates.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));

  // Reset to page 1 if totalPages reduces below currentPage
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [totalPages, currentPage]);

  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentCandidates = candidates.slice(startIndex, startIndex + rowsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleRowsPerPageChange = (newLimit) => {
    setRowsPerPage(newLimit);
    setCurrentPage(1);
  };

  return (
    <div className="w-full bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
      {/* Table Card Header */}
      <div className="flex items-center justify-between px-4 py-3 sm:px-5 border-b border-slate-100 bg-white">
        <div className="flex items-center gap-2">
          <h2 className="text-sm sm:text-base font-medium text-slate-900">
            Shortlisted Candidates
          </h2>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/70">
            {totalItems} Candidates
          </span>
        </div>
      </div>

      {/* Table Container */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="border-b border-slate-200/80 bg-slate-50/70 text-slate-500 text-[11px] font-medium uppercase tracking-wider h-9">
              <th className="px-4 py-2">S.NO.</th>
              <th className="px-4 py-2">CANDIDATE</th>
              <th className="px-4 py-2">POSITION</th>
              <th className="px-4 py-2">TYPE</th>
              <th className="px-4 py-2">EXPERIENCE</th>
              <th className="px-4 py-2">SKILLS</th>
              <th className="px-4 py-2">SALARY / STIPEND</th>
              <th className="px-4 py-2">SHORTLISTED ON</th>
              <th className="px-4 py-2 text-center">ACTION</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {loading ? (
              [1, 2, 3].map((i) => (
                <tr key={i} className="h-12 animate-pulse">
                  <td colSpan={9} className="px-4 py-2.5">
                    <div className="h-4 bg-slate-100 rounded w-full" />
                  </td>
                </tr>
              ))
            ) : currentCandidates.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-10 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-center text-slate-400 mb-2 shadow-2xs">
                      <Inbox className="size-5" />
                    </div>
                    <p className="text-xs font-medium text-slate-700">
                      No shortlisted candidates found
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Try adjusting your filters or search query
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              currentCandidates.map((candidate, idx) => {
                const rowId = candidate.id || candidate.applicationId || idx;
                const isInternship = (candidate.type || "").toLowerCase() === "internship";

                const skillsList = (candidate.skills || "")
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean);

                return (
                  <tr
                    key={rowId}
                    className="hover:bg-slate-50/60 transition-colors"
                  >
                    {/* S.NO. */}
                    <td className="px-4 py-2.5 text-xs font-medium text-slate-400 whitespace-nowrap">
                      {String(startIndex + idx + 1).padStart(2, "0")}
                    </td>

                    {/* CANDIDATE DETAILS */}
                    <td className="px-4 py-2.5">
                      <div className="min-w-0">
                        <p
                          onClick={() => onViewProfile?.(candidate)}
                          className="text-xs font-medium text-slate-900 hover:text-blue-600 transition-colors cursor-pointer truncate"
                        >
                          {candidate.name}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate mt-0.5">
                          {candidate.email}
                        </p>
                      </div>
                    </td>

                    {/* POSITION */}
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <p className="text-xs font-medium text-slate-900">
                        {candidate.role || "Software Developer"}
                      </p>
                      <p className="text-[11px] text-slate-400 font-normal mt-0.5">
                        {candidate.department || "Engineering"}
                      </p>
                    </td>

                    {/* TYPE */}
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border ${
                          isInternship
                            ? "bg-purple-50 text-purple-700 border-purple-200/60"
                            : "bg-blue-50 text-blue-700 border-blue-200/60"
                        }`}
                      >
                        {candidate.type || (isInternship ? "Internship" : "Job")}
                      </span>
                    </td>

                    {/* EXPERIENCE */}
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium text-slate-600 bg-slate-50 border border-slate-200/60">
                        {candidate.experience || "Fresher"}
                      </span>
                    </td>

                    {/* SKILLS */}
                    <td className="px-4 py-2.5">
                      <span
                        className="text-xs text-slate-600 font-normal leading-relaxed max-w-[240px] block truncate"
                        title={skillsList.length > 0 ? skillsList.join(", ") : candidate.skills}
                      >
                        {skillsList.length > 0 ? skillsList.join(", ") : candidate.skills}
                      </span>
                    </td>

                    {/* SALARY / STIPEND */}
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <p className="text-xs font-medium text-slate-900">
                        {candidate.salary || (isInternship ? "₹15,000" : "₹5–7 LPA")}
                      </p>
                      <p className="text-[11px] font-normal text-slate-400 mt-0.5">
                        {candidate.salarySubtext || (isInternship ? "Stipend / Month" : "Salary")}
                      </p>
                    </td>

                    {/* SHORTLISTED ON */}
                    <td className="px-4 py-2.5 text-xs font-medium text-slate-500 whitespace-nowrap">
                      {candidate.shortlistedOn || "04 Oct 2026"}
                    </td>

                    {/* ACTION */}
                    <td className="px-4 py-2.5 text-center whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        {/* View Button */}
                        <button
                          type="button"
                          onClick={() => onViewProfile?.(candidate)}
                          className="h-7 px-2 text-xs font-medium text-slate-700 hover:text-blue-600 bg-white hover:bg-slate-50 rounded-md transition-colors border border-slate-200 inline-flex items-center gap-1 cursor-pointer"
                          title="View Profile"
                        >
                          <Eye size={12} />
                          <span>View</span>
                        </button>

                        {/* Select Button */}
                        <button
                          type="button"
                          onClick={() => onSelectCandidate?.(candidate)}
                          className="h-7 px-2.5 text-xs font-medium text-emerald-700 hover:bg-emerald-100 bg-emerald-50 rounded-md transition-all border border-emerald-200/70 inline-flex items-center gap-1 cursor-pointer"
                          title="Select Candidate"
                        >
                          <CheckCircle size={12} />
                          <span>Select</span>
                        </button>

                        {/* Reject Button */}
                        <button
                          type="button"
                          onClick={() => onRejectCandidate?.(candidate)}
                          className="h-7 px-2.5 text-xs font-medium text-rose-700 hover:bg-rose-100 bg-rose-50 rounded-md transition-all border border-rose-200/70 inline-flex items-center gap-1 cursor-pointer"
                          title="Reject Candidate"
                        >
                          <XCircle size={12} />
                          <span>Reject</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer / Common Pagination */}
      <CommonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        rowsPerPage={rowsPerPage}
        onPageChange={handlePageChange}
        onRowsPerPageChange={handleRowsPerPageChange}
      />
    </div>
  );
};

export default ShortlistedTable;
