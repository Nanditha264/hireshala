import { useState, useRef, useEffect } from "react";
import { Inbox, MoreVertical, Eye, CheckCircle, Calendar, XCircle } from "lucide-react";
import CommonPagination from "../../../components/admin/common/CommonPagination";

const ITEMS_PER_PAGE = 10;

const ShortlistedTable = ({
  candidates = [],
  loading = false,
  onViewProfile,
  onScheduleInterview,
  onUpdateStatus,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [openActionMenuId, setOpenActionMenuId] = useState(null);
  const actionMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (actionMenuRef.current && !actionMenuRef.current.contains(e.target)) {
        setOpenActionMenuId(null);
      }
    };
    if (openActionMenuId) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [openActionMenuId]);

  const totalItems = candidates.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentCandidates = candidates.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      {/* Card Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200/80">
        <h2 className="text-lg font-bold text-slate-900">Shortlisted Candidates</h2>
        <span className="text-sm font-medium text-slate-400">
          {totalItems} Candidates
        </span>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[950px]">
          <thead>
            <tr className="border-b border-slate-200/80 bg-slate-50/60 text-slate-400 text-[11px] font-bold uppercase tracking-wider h-12">
              <th className="px-6 py-3">S.NO.</th>
              <th className="px-6 py-3">CANDIDATE</th>
              <th className="px-6 py-3">POSITION</th>
              <th className="px-6 py-3">TYPE</th>
              <th className="px-6 py-3">EXPERIENCE</th>
              <th className="px-6 py-3">SKILLS</th>
              <th className="px-6 py-3">SALARY / STIPEND</th>
              <th className="px-6 py-3">SHORTLISTED ON</th>
              <th className="px-6 py-3 text-center">ACTION</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {loading ? (
              [1, 2, 3].map((i) => (
                <tr key={i} className="h-16 animate-pulse">
                  <td colSpan={9} className="px-6 py-4">
                    <div className="h-5 bg-slate-100 rounded w-full" />
                  </td>
                </tr>
              ))
            ) : currentCandidates.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-12 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <Inbox className="size-8 text-slate-300 mb-2" />
                    <p className="text-sm font-semibold text-slate-700">
                      No shortlisted candidates found
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      Try changing your filter selections
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              currentCandidates.map((candidate, idx) => {
                const rowId = candidate.id || candidate.applicationId || candidate._id || idx;

                return (
                  <tr
                    key={rowId}
                    className="hover:bg-slate-50/60 transition-colors"
                  >
                    {/* S.NO. */}
                    <td className="px-6 py-4 text-sm font-medium text-slate-400">
                      {String(startIndex + idx + 1).padStart(2, "0")}
                    </td>

                    {/* CANDIDATE */}
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-900">{candidate.name}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{candidate.email}</p>
                    </td>

                    {/* POSITION */}
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-900 whitespace-nowrap">
                        {candidate.role || "Software Developer"}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{candidate.department || "Engineering"}</p>
                    </td>

                    {/* TYPE */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                          (candidate.type || "").toLowerCase() === "internship"
                            ? "bg-[#ECFDF5] text-[#059669]"
                            : "bg-[#EFF6FF] text-[#2563EB]"
                        }`}
                      >
                        {candidate.type || "Job"}
                      </span>
                    </td>

                    {/* EXPERIENCE */}
                    <td className="px-6 py-4 text-sm font-medium text-slate-700 whitespace-nowrap">
                      {candidate.experience || "1 Year"}
                    </td>

                    {/* SKILLS */}
                    <td className="px-6 py-4 text-xs font-medium text-slate-600 max-w-[180px] truncate">
                      {candidate.skills || "React, Node.js, SQL"}
                    </td>

                    {/* SALARY / STIPEND */}
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-900 whitespace-nowrap">
                        {candidate.salary || "₹5–7 LPA"}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5 whitespace-nowrap">
                        {candidate.salarySubtext || "Salary"}
                      </p>
                    </td>

                    {/* SHORTLISTED ON */}
                    <td className="px-6 py-4 text-sm font-medium text-slate-600 whitespace-nowrap">
                      {candidate.shortlistedOn || "04 Oct 2026"}
                    </td>

                    {/* ACTION (3-DOT DROPDOWN MENU) */}
                    <td className="px-6 py-4 text-center">
                      <div className="relative inline-block text-left">
                        <button
                          type="button"
                          title="Actions"
                          onMouseDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenActionMenuId(openActionMenuId === rowId ? null : rowId);
                          }}
                          className="size-8 inline-flex items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
                        >
                          <MoreVertical className="size-4" />
                        </button>

                        {openActionMenuId === rowId && (
                          <div
                            ref={actionMenuRef}
                            onMouseDown={(e) => e.stopPropagation()}
                            onClick={(e) => e.stopPropagation()}
                            className="absolute right-0 top-[calc(100%+4px)] z-50 min-w-[170px] bg-white rounded-xl border border-slate-200 py-1.5 shadow-xl text-left"
                          >
                            <button
                              type="button"
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenActionMenuId(null);
                                onViewProfile?.(candidate);
                              }}
                              className="w-full flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                            >
                              <Eye className="size-3.5 text-slate-400" />
                              <span>View Profile</span>
                            </button>

                            <button
                              type="button"
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenActionMenuId(null);
                                onUpdateStatus?.(candidate, "ACCEPTED", "Selected");
                              }}
                              className="w-full flex items-center gap-2 px-4 py-2 text-xs font-semibold text-emerald-600 hover:bg-emerald-50 transition cursor-pointer"
                            >
                              <CheckCircle className="size-3.5 text-emerald-500" />
                              <span>Select Candidate</span>
                            </button>

                            <button
                              type="button"
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenActionMenuId(null);
                                onScheduleInterview?.(candidate);
                              }}
                              className="w-full flex items-center gap-2 px-4 py-2 text-xs font-semibold text-purple-600 hover:bg-purple-50 transition cursor-pointer"
                            >
                              <Calendar className="size-3.5 text-purple-500" />
                              <span>Schedule Interview</span>
                            </button>

                            <button
                              type="button"
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenActionMenuId(null);
                                onUpdateStatus?.(candidate, "REJECTED", "Rejected");
                              }}
                              className="w-full flex items-center gap-2 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 transition cursor-pointer border-t border-slate-100"
                            >
                              <XCircle className="size-3.5 text-red-500" />
                              <span>Reject Candidate</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <CommonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        rowsPerPage={ITEMS_PER_PAGE}
        onPageChange={(p) => setCurrentPage(p)}
      />
    </div>
  );
};

export default ShortlistedTable;
