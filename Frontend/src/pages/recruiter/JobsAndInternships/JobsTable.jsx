import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../../../components/Common_ui/Loader/Loader";
import CommonPagination from "../../../components/admin/common/CommonPagination";
import { MoreVertical, Edit3, Lock, Unlock, Trash2, Users } from "lucide-react";

const ITEMS_PER_PAGE = 10;

const safeLocation = (loc) => {
  if (!loc) return "Bengaluru";
  if (typeof loc === "string") return loc;
  if (typeof loc === "object") {
    const parts = [];
    if (loc.city) parts.push(loc.city);
    if (loc.state) parts.push(loc.state);
    if (parts.length > 0) return parts.join(", ");
    if (loc.country) return loc.country;
    if (loc.name) return loc.name;
    return "Bengaluru";
  }
  return String(loc);
};

const safeField = (val, fallback = "") => {
  if (!val) return fallback;
  if (typeof val === "string") return val;
  if (typeof val === "object") return val.name || val.title || val.label || fallback;
  return String(val);
};

const JobsTable = ({
  listings = [],
  loading = false,
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  onEditListing,
  onToggleCloseJob,
  onDeleteJob,
}) => {
  const navigate = useNavigate();
  const [activeActionMenuId, setActiveActionMenuId] = useState(null);
  const actionMenuRef = useRef(null);

  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (actionMenuRef.current && !actionMenuRef.current.contains(e.target)) {
        setActiveActionMenuId(null);
      }
    };
    if (activeActionMenuId) {
      document.addEventListener("mousedown", handleDocumentClick);
    }
    return () => document.removeEventListener("mousedown", handleDocumentClick);
  }, [activeActionMenuId]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">

      {/* Card Header */}
      <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3">
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          Posted Opportunities
        </h2>
        <span className="text-slate-300 font-light">|</span>
        <span className="text-slate-400 text-sm font-normal">
          {listings.length} Opportunities
        </span>
      </div>

      {/* Table Content */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">S.NO.</th>
              <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">POSITION</th>
              <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">TYPE</th>
              <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">DEPARTMENT</th>
              <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">LOCATION</th>
              <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">MODE</th>
              <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-center whitespace-nowrap">APPLICATIONS</th>
              <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">STATUS</th>
              <th className="py-3.5 px-6 text-[11px] font-bold tracking-wider text-slate-400 uppercase text-left whitespace-nowrap">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr>
                <td colSpan="9" className="py-12 text-center text-slate-400">
                  <Loader size="medium" text="Loading opportunities..." />
                </td>
              </tr>
            ) : listings.length === 0 ? (
              <tr>
                <td colSpan="9" className="py-12 text-center text-slate-400 text-sm">
                  No posted opportunities found.
                </td>
              </tr>
            ) : (
              listings.map((item, index) => {
                const sno = (currentPage - 1) * ITEMS_PER_PAGE + index + 1;
                const isActiveStatus = item.status === "Active";

                return (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/60 transition-colors"
                  >
                    {/* S.NO */}
                    <td className="py-4 px-6 text-sm text-slate-500 font-medium whitespace-nowrap text-left">
                      {sno}
                    </td>

                    {/* POSITION */}
                    <td className="py-4 px-6 whitespace-nowrap text-left">
                      <div className="font-semibold text-slate-900 text-sm sm:text-base capitalize">
                        {item.jobTitle}
                      </div>
                      <div className="text-xs text-slate-400 font-normal mt-0.5">
                        {item.openings} Openings
                      </div>
                    </td>

                    {/* TYPE */}
                    <td className="py-4 px-6 whitespace-nowrap text-left">
                      {item.isInternship ? (
                        <span className="bg-[#F3E8FF] text-[#7E22CE] px-3.5 py-1 rounded-full text-xs font-semibold inline-block">
                          Internship
                        </span>
                      ) : (
                        <span className="bg-[#E7EEF8] text-[#012C95] px-3.5 py-1 rounded-full text-xs font-semibold inline-block">
                          Job
                        </span>
                      )}
                    </td>

                    {/* DEPARTMENT */}
                    <td className="py-4 px-6 text-sm text-slate-600 font-medium whitespace-nowrap text-left capitalize">
                      {safeField(item.department, "Engineering")}
                    </td>

                    {/* LOCATION */}
                    <td className="py-4 px-6 text-sm text-slate-600 font-medium whitespace-nowrap text-left capitalize">
                      {safeLocation(item.location)}
                    </td>

                    {/* MODE */}
                    <td className="py-4 px-6 text-sm text-slate-600 font-medium whitespace-nowrap text-left uppercase">
                      {safeField(item.mode, "Hybrid")}
                    </td>

                    {/* APPLICATIONS */}
                    <td className="py-4 px-6 whitespace-nowrap text-center">
                      <button
                        type="button"
                        onClick={() => navigate(`/recruiter/candidates?jobId=${item.id || item._id}`)}
                        className="h-7 px-3 bg-blue-50 hover:bg-blue-100 text-[#003996] font-bold text-xs rounded-full inline-flex items-center justify-center transition-colors cursor-pointer"
                        title="View candidates"
                      >
                        {item.applicationsCount}
                      </button>
                    </td>

                    {/* STATUS */}
                    <td className="py-4 px-6 whitespace-nowrap text-left">
                      {isActiveStatus ? (
                        <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Active
                        </span>
                      ) : (
                        <span className="bg-rose-50 text-rose-600 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                          Closed
                        </span>
                      )}
                    </td>

                    {/* ACTIONS */}
                    <td className="py-4 px-6 whitespace-nowrap text-left">
                      <div className="relative inline-block">
                        <button
                          type="button"
                          onMouseDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveActionMenuId((prev) =>
                              prev === item.id ? null : item.id
                            );
                          }}
                          className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors flex items-center justify-center bg-white shadow-sm cursor-pointer"
                          aria-label="More options"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {/* 3-Dots Dropdown Menu */}
                        {activeActionMenuId === item.id && (
                          <div
                            ref={actionMenuRef}
                            onMouseDown={(e) => e.stopPropagation()}
                            onClick={(e) => e.stopPropagation()}
                            className="absolute right-0 top-full mt-1.5 w-36 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1.5 overflow-hidden"
                          >
                            <button
                              type="button"
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveActionMenuId(null);
                                navigate(`/recruiter/candidates?jobId=${item.id || item._id}`);
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                            >
                              <Users className="w-3.5 h-3.5 text-[#003996]" />
                              <span>Candidates</span>
                            </button>

                            <button
                              type="button"
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveActionMenuId(null);
                                onEditListing?.(item);
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                              <span>Edit</span>
                            </button>

                            <button
                              type="button"
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveActionMenuId(null);
                                onToggleCloseJob?.(item);
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                            >
                              {isActiveStatus ? (
                                <>
                                  <Lock className="w-3.5 h-3.5 text-slate-500" />
                                  <span>Close</span>
                                </>
                              ) : (
                                <>
                                  <Unlock className="w-3.5 h-3.5 text-slate-500" />
                                  <span>Reopen</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveActionMenuId(null);
                                onDeleteJob?.(item);
                              }}
                              className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors text-left border-t border-slate-100 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5 text-red-500" />
                              <span>Delete</span>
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

      {/* Footer / Common Pagination */}
      <CommonPagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={listings.length}
        rowsPerPage={ITEMS_PER_PAGE}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default JobsTable;
