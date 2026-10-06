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
    <div className="w-full bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      {/* Card Header */}
      <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-100 bg-white">
        <div className="flex items-center gap-2.5">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">
            Shortlisted Candidates
          </h2>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#003996] border border-blue-200/70">
            {totalItems} Candidates
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[950px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 text-xs font-bold uppercase tracking-wider h-12">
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
                const skillsList = (candidate.skills || "")
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean);

                return (
                  <tr
                    key={rowId}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    {/* S.NO. */}
                    <td className="px-6 py-4 text-xs font-semibold text-slate-400">
                      {String(startIndex + idx + 1).padStart(2, "0")}
                    </td>

                    {/* CANDIDATE AVATAR + DETAILS */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#003996] to-[#005DF6] text-white flex items-center justify-center font-bold text-xs shadow-2xs shrink-0">
                          {getInitials(candidate.name)}
                        </div>
                        <div className="min-w-0">
                          <p
                            onClick={() => onViewProfile?.(candidate)}
                            className="text-sm font-bold text-slate-900 hover:text-[#003996] transition-colors cursor-pointer truncate"
                          >
                            {candidate.name}
                          </p>
                          <p className="text-xs text-slate-400 truncate">{candidate.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* POSITION */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm font-bold text-slate-900">
                        {candidate.role || "Software Developer"}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{candidate.department || "Engineering"}</p>
                    </td>

                    {/* TYPE */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                          (candidate.type || "").toLowerCase() === "internship"
                            ? "bg-purple-50 text-[#7C3AED] border-purple-200/60"
                            : "bg-blue-50 text-[#003996] border-blue-200/60"
                        }`}
                      >
                        {candidate.type || "Job"}
                      </span>
                    </td>

                    {/* EXPERIENCE */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200/60">
                        {candidate.experience || "Fresher"}
                      </span>
                    </td>

                    {/* SKILLS */}
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap items-center gap-1.5 max-w-[220px]">
                        {skillsList.slice(0, 2).map((skill, sIdx) => {
                          const themes = [
                            "bg-blue-50/90 text-[#003996] border-blue-200/80",
                            "bg-indigo-50/90 text-indigo-700 border-indigo-200/80",
                            "bg-violet-50/90 text-violet-700 border-violet-200/80",
                            "bg-emerald-50/90 text-emerald-700 border-emerald-200/80",
                          ];
                          return (
                            <span
                              key={sIdx}
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${themes[sIdx % themes.length]} shadow-2xs whitespace-nowrap`}
                            >
                              {skill}
                            </span>
                          );
                        })}
                        {skillsList.length > 2 && (
                          <span
                            title={skillsList.slice(2).join(", ")}
                            className="px-2 py-0.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 text-[10px] font-bold border border-slate-200/80 cursor-help transition-colors"
                          >
                            +{skillsList.length - 2}
                          </span>
                        )}
                        {skillsList.length === 0 && (
                          <span className="text-xs text-slate-400 italic">Not specified</span>
                        )}
                      </div>
                    </td>

                    {/* SALARY / STIPEND */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm font-bold text-slate-900">
                        {candidate.salary || "₹5–7 LPA"}
                      </p>
                      <p className="text-[11px] font-medium text-slate-400 mt-0.5">
                        {candidate.salarySubtext || "Salary"}
                      </p>
                    </td>

                    {/* SHORTLISTED ON */}
                    <td className="px-6 py-4 text-xs font-semibold text-slate-600 whitespace-nowrap">
                      {candidate.shortlistedOn || "04 Oct 2026"}
                    </td>

                    {/* ACTION (SCHEDULE + VIEW + 3-DOT DROPDOWN MENU) */}
                    <td className="px-6 py-4 text-center whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onScheduleInterview?.(candidate)}
                          className="px-3 py-1.5 text-xs font-bold text-[#003996] hover:text-white bg-blue-50 hover:bg-[#003996] rounded-xl transition-all border border-blue-200/80 inline-flex items-center gap-1.5 shadow-2xs cursor-pointer active:scale-95"
                          title="Schedule Interview"
                        >
                          <Calendar size={13} />
                          <span>Schedule</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onViewProfile?.(candidate)}
                          className="h-8 px-2.5 text-xs font-semibold text-slate-700 hover:text-[#003996] bg-white hover:bg-slate-50 rounded-xl transition-colors border border-slate-200 inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
                          title="View Profile"
                        >
                          <Eye size={13} />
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
                            className="size-8 inline-flex items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer border border-slate-200/60"
                          >
                            <MoreVertical className="size-4" />
                          </button>

                          {openActionMenuId === rowId && (
                            <div
                              ref={actionMenuRef}
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={(e) => e.stopPropagation()}
                              className="absolute right-0 top-[calc(100%+4px)] z-50 min-w-[175px] bg-white rounded-xl border border-slate-200 py-1.5 shadow-xl text-left animate-in fade-in zoom-in-95 duration-100"
                            >
                              <button
                                type="button"
                                onMouseDown={(e) => e.stopPropagation()}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenActionMenuId(null);
                                  onViewProfile?.(candidate);
                                }}
                                className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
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
                                className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-emerald-600 hover:bg-emerald-50 transition cursor-pointer"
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
                                className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-purple-600 hover:bg-purple-50 transition cursor-pointer"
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
                                className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 transition cursor-pointer border-t border-slate-100"
                              >
                                <XCircle className="size-3.5 text-red-500" />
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
