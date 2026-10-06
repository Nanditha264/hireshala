import { useState, useRef, useEffect } from "react";
import { Inbox, MoreVertical, Eye, CheckCircle, Calendar, XCircle } from "lucide-react";
import CommonPagination from "../../../components/admin/common/CommonPagination";

const ITEMS_PER_PAGE = 10;

const getInitials = (name = "") => {
  const parts = String(name).trim().split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return (name[0] || "C").toUpperCase();
};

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
    <div className="w-full bg-white rounded-xl border border-slate-200/80 shadow-2xs overflow-hidden">
      {/* Card Header */}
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

      {/* Table */}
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
                    <Inbox className="size-7 text-slate-300 mb-1.5" />
                    <p className="text-xs font-medium text-slate-700">
                      No shortlisted candidates found
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Try changing your filter selections
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              currentCandidates.map((candidate, idx) => {
                const rowId = candidate.id || candidate.applicationId || candidate._id || idx;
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
                        <p className="text-[11px] text-slate-400 truncate">{candidate.email}</p>
                      </div>
                    </td>

                    {/* POSITION */}
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <p className="text-xs font-medium text-slate-900">
                        {candidate.role || "Software Developer"}
                      </p>
                      <p className="text-[11px] text-slate-400 font-normal">{candidate.department || "Engineering"}</p>
                    </td>

                    {/* TYPE */}
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border ${(candidate.type || "").toLowerCase() === "internship"
                          ? "bg-purple-50 text-purple-700 border-purple-200/60"
                          : "bg-blue-50 text-blue-700 border-blue-200/60"
                          }`}
                      >
                        {candidate.type || "Job"}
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
                        title={skillsList.length > 0 ? skillsList.join(", ") : (candidate.skills || "JavaScript, React, HTML, CSS")}
                      >
                        {skillsList.length > 0
                          ? skillsList.join(", ")
                          : (candidate.skills || "JavaScript, React, HTML, CSS")}
                      </span>
                    </td>

                    {/* SALARY / STIPEND */}
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <p className="text-xs font-medium text-slate-900">
                        {candidate.salary || "₹5–7 LPA"}
                      </p>
                      <p className="text-[11px] font-normal text-slate-400">
                        {candidate.salarySubtext || "Salary"}
                      </p>
                    </td>

                    {/* SHORTLISTED ON */}
                    <td className="px-4 py-2.5 text-xs font-medium text-slate-500 whitespace-nowrap">
                      {candidate.shortlistedOn || "04 Oct 2026"}
                    </td>

                    {/* ACTION (SCHEDULE + VIEW + 3-DOT DROPDOWN MENU) */}
                    <td className="px-4 py-2.5 text-center whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onScheduleInterview?.(candidate)}
                          className="h-7 px-2.5 text-xs font-medium text-blue-700 hover:bg-blue-100 bg-blue-50 rounded-md transition-all border border-blue-200/70 inline-flex items-center gap-1 cursor-pointer"
                          title="Schedule Interview"
                        >
                          <Calendar size={12} />
                          <span>Schedule</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onViewProfile?.(candidate)}
                          className="h-7 px-2 text-xs font-medium text-slate-700 hover:text-blue-600 bg-white hover:bg-slate-50 rounded-md transition-colors border border-slate-200 inline-flex items-center gap-1 cursor-pointer"
                          title="View Profile"
                        >
                          <Eye size={12} />
                          <span>View</span>
                        </button>

                        <div className="relative inline-block text-left">
                          <button
                            type="button"
                            title="More Actions"
                            onMouseDown={(e) => e.stopPropagation()}
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenActionMenuId(openActionMenuId === rowId ? null : rowId);
                            }}
                            className="size-7 inline-flex items-center justify-center rounded-md text-slate-400 hover:bg-slate-50 hover:text-slate-700 transition cursor-pointer border border-slate-200"
                          >
                            <MoreVertical className="size-3.5" />
                          </button>

                          {openActionMenuId === rowId && (
                            <div
                              ref={actionMenuRef}
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={(e) => e.stopPropagation()}
                              className="absolute right-0 top-[calc(100%+4px)] z-50 min-w-[170px] bg-white rounded-lg border border-slate-200 py-1 shadow-lg text-left animate-in fade-in zoom-in-95 duration-100"
                            >
                              <button
                                type="button"
                                onMouseDown={(e) => e.stopPropagation()}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenActionMenuId(null);
                                  onViewProfile?.(candidate);
                                }}
                                className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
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
                                className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-emerald-600 hover:bg-emerald-50 transition cursor-pointer"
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
                                className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-purple-600 hover:bg-purple-50 transition cursor-pointer"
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
                                className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 transition cursor-pointer border-t border-slate-100"
                              >
                                <XCircle className="size-3.5 text-rose-500" />
                                <span>Reject Candidate</span>
                              </button>
                            </div>
                          )}
                        </div>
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
