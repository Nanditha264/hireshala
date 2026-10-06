import { useState, useRef, useEffect, useMemo } from "react";
import { Inbox, Loader2, MoreVertical, Eye, Calendar, UserCheck } from "lucide-react";
import { DEFAULT_MOCK_CANDIDATES } from "./applicationMockData";
import CommonPagination from "../../../components/admin/common/CommonPagination";

const getInitials = (name) => {
  if (!name) return "C";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const ApplicationTable = ({
  candidates = [],
  loading = false,
  searchTerm = "",
  filterType = "All",
  status = "All",
  updatingCandidateId = null,
  pagination = null,
  onPageChange,
  onLimitChange,
  onViewProfile,
  onScheduleInterview,
  onUpdateStatus,
}) => {
  const [localPage, setLocalPage] = useState(1);
  const [localLimit, setLocalLimit] = useState(10);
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

  const displayCandidates = useMemo(() => {
    let list =
      candidates && candidates.length > 0
        ? candidates
        : loading
        ? []
        : DEFAULT_MOCK_CANDIDATES;

    // 1. Search term filter
    if (searchTerm && searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      list = list.filter((item) => {
        return (
          (item.name || "").toLowerCase().includes(q) ||
          (item.role || "").toLowerCase().includes(q) ||
          (item.email || "").toLowerCase().includes(q) ||
          (item.skills || "").toLowerCase().includes(q) ||
          (item.department || "").toLowerCase().includes(q)
        );
      });
    }

    // 2. Filter by Opportunity Type (filterType: "All" | "Jobs" | "Internships")
    if (filterType && filterType !== "All") {
      const targetType = filterType === "Jobs" ? "job" : "internship";
      list = list.filter((item) => (item.type || "").toLowerCase() === targetType);
    }

    // 3. Filter by Status (status: "All" | "Applied" | "Shortlisted" | "Selected" | "Under Review" | "Rejected")
    if (status && status !== "All") {
      const targetStatus = status.toLowerCase().replace(/[\s-]+/g, "_");
      list = list.filter((item) => {
        const itemSt = (item.status || "").toLowerCase().replace(/[\s-]+/g, "_");
        if (targetStatus === "applied" || targetStatus === "new") {
          return itemSt === "applied" || itemSt === "new";
        }
        if (targetStatus === "selected" || targetStatus === "accepted") {
          return itemSt === "selected" || itemSt === "accepted";
        }
        return itemSt === targetStatus;
      });
    }

    return list;
  }, [candidates, loading, searchTerm, filterType, status]);

  const isServerPagination = Boolean(pagination);
  const currentPage = isServerPagination ? pagination.page || 1 : localPage;
  const itemsPerPage = isServerPagination ? pagination.limit || 10 : localLimit;
  const totalItems = displayCandidates.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);

  const currentCandidates = displayCandidates.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      if (isServerPagination) {
        onPageChange?.(page);
      } else {
        setLocalPage(page);
      }
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      {/* Table Card Header */}
      <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-200/80">
        <div className="flex items-center gap-2.5">
          <h2 className="text-base sm:text-lg font-bold text-slate-900">Candidate Applications</h2>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#003996] border border-blue-200/70">
            {totalItems} Applications
          </span>
        </div>
      </div>

      {/* Table Container */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-700 text-xs font-bold uppercase tracking-wider h-12">
              <th className="px-6 py-3">S.NO.</th>
              <th className="px-6 py-3">CANDIDATE</th>
              <th className="px-6 py-3">POSITION</th>
              <th className="px-6 py-3">TYPE</th>
              <th className="px-6 py-3">EXPERIENCE</th>
              <th className="px-6 py-3">SKILLS</th>
              <th className="px-6 py-3">SALARY / STIPEND</th>
              <th className="px-6 py-3">STATUS</th>
              <th className="px-6 py-3 text-center">ACTION</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {loading ? (
              [1, 2, 3].map((i) => (
                <tr key={i} className="h-16 animate-pulse">
                  <td colSpan={9} className="px-6 py-4">
                    <div className="h-5 bg-slate-100 rounded-lg w-full" />
                  </td>
                </tr>
              ))
            ) : currentCandidates.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-14 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200/60 flex items-center justify-center text-slate-400 mb-3 shadow-2xs">
                      <Inbox className="size-6" />
                    </div>
                    <p className="text-sm font-bold text-slate-700">No applications found</p>
                    <p className="text-xs text-slate-400 mt-1">Try adjusting your filters or search query</p>
                  </div>
                </td>
              </tr>
            ) : (
              currentCandidates.map((candidate, idx) => {
                const isUpdating =
                  updatingCandidateId === (candidate.applicationId || candidate.id || candidate._id);
                const currentStatus = candidate.status || "Applied";
                const rowId = candidate.applicationId || candidate.id || candidate._id || idx;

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
                          <p className="text-xs text-slate-400 truncate mt-0.5">
                            {candidate.email || "rahul@example.com"}
                          </p>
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
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200/70">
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
                        {candidate.salary || (candidate.type === "Internship" ? "₹15,000" : "₹4–6 LPA")}
                      </p>
                      <p className="text-[11px] font-medium text-slate-400 mt-0.5">
                        {candidate.salarySubtext || (candidate.type === "Internship" ? "Stipend / Month" : "Per Annum")}
                      </p>
                    </td>

                    {/* STATUS */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      {isUpdating ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#003996]">
                          <Loader2 className="size-3.5 animate-spin" /> Updating...
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                            currentStatus === "Shortlisted"
                              ? "bg-amber-50 text-amber-700 border-amber-200/60"
                              : currentStatus === "Selected" || currentStatus === "Accepted"
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200/60"
                              : currentStatus === "Rejected"
                              ? "bg-rose-50 text-rose-700 border-rose-200/60"
                              : "bg-blue-50 text-[#003996] border-blue-200/60"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              currentStatus === "Shortlisted"
                                ? "bg-amber-500"
                                : currentStatus === "Selected" || currentStatus === "Accepted"
                                ? "bg-emerald-500"
                                : currentStatus === "Rejected"
                                ? "bg-rose-500"
                                : "bg-[#005DF6]"
                            }`}
                          />
                          {currentStatus}
                        </span>
                      )}
                    </td>

                    {/* ACTION (QUICK SHORTLIST / SCHEDULE + VIEW + 3-DOT MENU) */}
                    <td className="px-6 py-4 text-center whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        {(currentStatus === "Applied" || currentStatus === "New") && (
                          <button
                            type="button"
                            onClick={() => onUpdateStatus?.(candidate, "SHORTLISTED", "Shortlisted")}
                            className="px-3 py-1.5 text-xs font-bold text-[#003996] hover:text-white bg-blue-50 hover:bg-[#003996] rounded-xl transition-all border border-blue-200/80 inline-flex items-center gap-1.5 shadow-2xs cursor-pointer active:scale-95"
                            title="Shortlist Candidate"
                          >
                            <UserCheck size={13} />
                            <span>Shortlist</span>
                          </button>
                        )}

                        {currentStatus === "Shortlisted" && (
                          <button
                            type="button"
                            onClick={() => onScheduleInterview?.(candidate)}
                            className="px-3 py-1.5 text-xs font-bold text-[#7C3AED] hover:text-white bg-purple-50 hover:bg-[#7C3AED] rounded-xl transition-all border border-purple-200/80 inline-flex items-center gap-1.5 shadow-2xs cursor-pointer active:scale-95"
                            title="Schedule Interview"
                          >
                            <Calendar size={13} />
                            <span>Schedule</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => onViewProfile?.(candidate)}
                          className="h-8 px-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-[#003996] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                          title="View candidate details"
                        >
                          <Eye className="size-3.5" />
                          <span>View</span>
                        </button>

                        <div className="relative inline-block text-left">
                          <button
                            type="button"
                            title="More actions"
                            onMouseDown={(e) => e.stopPropagation()}
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenActionMenuId(openActionMenuId === rowId ? null : rowId);
                            }}
                            className="size-8 inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer border border-slate-200/60"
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
                                className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                              >
                                <Eye className="size-3.5 text-slate-400" />
                                <span>View Profile</span>
                              </button>

                              {(currentStatus === "Applied" || currentStatus === "New") && (
                                <>
                                  <button
                                    type="button"
                                    onMouseDown={(e) => e.stopPropagation()}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setOpenActionMenuId(null);
                                      onUpdateStatus?.(candidate, "SHORTLISTED", "Shortlisted");
                                    }}
                                    className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#003996] hover:bg-blue-50 transition cursor-pointer"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#003996]" />
                                    <span>Shortlist</span>
                                  </button>
                                  <button
                                    type="button"
                                    onMouseDown={(e) => e.stopPropagation()}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setOpenActionMenuId(null);
                                      onUpdateStatus?.(candidate, "REJECTED", "Rejected");
                                    }}
                                    className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                                    <span>Reject</span>
                                  </button>
                                </>
                              )}

                              {currentStatus === "Shortlisted" && (
                                <>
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
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                    <span>Select</span>
                                  </button>
                                  <button
                                    type="button"
                                    onMouseDown={(e) => e.stopPropagation()}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setOpenActionMenuId(null);
                                      onScheduleInterview?.(candidate);
                                    }}
                                    className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-[#7C3AED] hover:bg-purple-50 transition cursor-pointer"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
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
                                    className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                                    <span>Reject</span>
                                  </button>
                                </>
                              )}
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

      {/* Footer / Common Pagination */}
      <CommonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={totalItems}
        rowsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
        onRowsPerPageChange={(newLimit) => onLimitChange?.(newLimit)}
      />
    </div>
  );
};

export default ApplicationTable;
