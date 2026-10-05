import { useState, useRef, useEffect, useMemo } from "react";
import { Inbox, Loader2, MoreVertical } from "lucide-react";
import { DEFAULT_MOCK_CANDIDATES } from "./applicationMockData";
import CommonPagination from "../../../components/admin/common/CommonPagination";

const ApplicationTable = ({
  candidates = [],
  loading = false,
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

    // 1. Filter by Opportunity Type (filterType: "All" | "Jobs" | "Internships")
    if (filterType && filterType !== "All") {
      const targetType = filterType === "Jobs" ? "job" : "internship";
      list = list.filter((item) => (item.type || "").toLowerCase() === targetType);
    }

    // 2. Filter by Status (status: "All" | "Applied" | "Shortlisted" | "Selected" | "Under Review" | "Rejected")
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
  }, [candidates, loading, filterType, status]);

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
    <div className="w-full bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      {/* Table Card Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200/80">
        <h2 className="text-lg font-bold text-slate-900">Candidate Applications</h2>
        <span className="text-sm font-medium text-slate-400">{totalItems} Applications</span>
      </div>

      {/* Table Container */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="border-b border-slate-200/80 bg-slate-50/60 text-slate-400 text-[11px] font-bold uppercase tracking-wider h-12">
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
                    <div className="h-5 bg-slate-100 rounded w-full" />
                  </td>
                </tr>
              ))
            ) : currentCandidates.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-12 text-center">
                  <div className="flex flex-col items-center justify-center">
                    <Inbox className="size-8 text-slate-300 mb-2" />
                    <p className="text-sm font-semibold text-slate-700">No applications found</p>
                    <p className="text-xs text-slate-400 mt-1">Try changing your filters</p>
                  </div>
                </td>
              </tr>
            ) : (
              currentCandidates.map((candidate, idx) => {
                const isUpdating =
                  updatingCandidateId === (candidate.applicationId || candidate.id || candidate._id);
                const currentStatus = candidate.status || "Applied";
                const rowId = candidate.applicationId || candidate.id || candidate._id;

                return (
                  <tr
                    key={candidate.id || candidate._id || idx}
                    className="hover:bg-slate-50/60 transition-colors"
                  >
                    {/* S.NO. */}
                    <td className="px-6 py-4 text-sm font-medium text-slate-400">
                      {String(startIndex + idx + 1).padStart(2, "0")}
                    </td>

                    {/* CANDIDATE */}
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-900">{candidate.name}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{candidate.email || "rahul@example.com"}</p>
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
                          candidate.type === "Internship"
                            ? "bg-[#ECFDF5] text-[#059669]"
                            : "bg-[#EFF6FF] text-[#2563EB]"
                        }`}
                      >
                        {candidate.type || "Job"}
                      </span>
                    </td>

                    {/* EXPERIENCE */}
                    <td className="px-6 py-4 text-sm font-medium text-slate-700 whitespace-nowrap">
                      {candidate.experience || "Fresher"}
                    </td>

                    {/* SKILLS */}
                    <td className="px-6 py-4 text-xs font-medium text-slate-600 max-w-[180px] truncate">
                      {candidate.skills || "JavaScript, React, HTML, CSS"}
                    </td>

                    {/* SALARY / STIPEND */}
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-900 whitespace-nowrap">
                        {candidate.salary || (candidate.type === "Internship" ? "₹15,000" : "₹4–6 LPA")}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5 whitespace-nowrap">
                        {candidate.salarySubtext || (candidate.type === "Internship" ? "Stipend / Month" : "Salary")}
                      </p>
                    </td>

                    {/* STATUS */}
                    <td className="px-6 py-4">
                      {isUpdating ? (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-600">
                          <Loader2 className="size-3 animate-spin" /> Updating...
                        </span>
                      ) : (
                        <span
                          className={`inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold ${
                            currentStatus === "Shortlisted"
                              ? "bg-[#FEF3C7] text-[#D97706]"
                              : currentStatus === "Selected" || currentStatus === "Accepted"
                              ? "bg-[#ECFDF5] text-[#059669]"
                              : currentStatus === "Rejected"
                              ? "bg-[#FEF2F2] text-[#DC2626]"
                              : "bg-[#EFF6FF] text-[#2563EB]"
                          }`}
                        >
                          {currentStatus}
                        </span>
                      )}
                    </td>

                    {/* ACTION (3-DOT MENU) */}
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
                            className="absolute right-0 top-[calc(100%+4px)] z-50 min-w-[160px] bg-white rounded-xl border border-slate-200 py-1.5 shadow-lg text-left"
                          >
                            <button
                              type="button"
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                setOpenActionMenuId(null);
                                onViewProfile?.(candidate);
                              }}
                              className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                            >
                              View Profile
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
                                  className="w-full text-left px-4 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50 transition cursor-pointer"
                                >
                                  Shortlist
                                </button>
                                <button
                                  type="button"
                                  onMouseDown={(e) => e.stopPropagation()}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenActionMenuId(null);
                                    onUpdateStatus?.(candidate, "REJECTED", "Rejected");
                                  }}
                                  className="w-full text-left px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 transition cursor-pointer"
                                >
                                  Reject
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
                                  className="w-full text-left px-4 py-2 text-xs font-semibold text-emerald-600 hover:bg-emerald-50 transition cursor-pointer"
                                >
                                  Select
                                </button>
                                <button
                                  type="button"
                                  onMouseDown={(e) => e.stopPropagation()}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenActionMenuId(null);
                                    onScheduleInterview?.(candidate);
                                  }}
                                  className="w-full text-left px-4 py-2 text-xs font-semibold text-purple-600 hover:bg-purple-50 transition cursor-pointer"
                                >
                                  Schedule Interview
                                </button>
                                <button
                                  type="button"
                                  onMouseDown={(e) => e.stopPropagation()}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenActionMenuId(null);
                                    onUpdateStatus?.(candidate, "REJECTED", "Rejected");
                                  }}
                                  className="w-full text-left px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 transition cursor-pointer"
                                >
                                  Reject
                                </button>
                              </>
                            )}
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
