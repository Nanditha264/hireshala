import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "../../../components/Common_ui/Loader/Loader";
import CommonPagination from "../../../components/admin/common/CommonPagination";
import {
  MoreVertical,
  Edit3,
  Lock,
  Unlock,
  Trash2,
  Users,
  Briefcase,
  GraduationCap,
} from "lucide-react";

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
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      {/* Card Header */}
      <div className="px-6 py-5 border-b border-slate-200/80 flex items-center justify-between">
        <h2 className="text-base sm:text-lg font-bold text-slate-900">
          Posted Opportunities
        </h2>
        <span className="text-xs sm:text-sm font-semibold text-slate-400">
          {listings.length} Opportunities
        </span>
      </div>

      {/* Table Content */}
      <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead>
            <tr className="border-b border-slate-200/80 bg-slate-50/70 text-slate-400 text-[11px] font-bold uppercase tracking-wider h-12">
              <th className="py-3 px-6 text-left whitespace-nowrap">S.NO.</th>
              <th className="py-3 px-6 text-left whitespace-nowrap">POSITION</th>
              <th className="py-3 px-6 text-left whitespace-nowrap">TYPE</th>
              <th className="py-3 px-6 text-left whitespace-nowrap">DEPARTMENT</th>
              <th className="py-3 px-6 text-left whitespace-nowrap">LOCATION</th>
              <th className="py-3 px-6 text-left whitespace-nowrap">MODE</th>
              <th className="py-3 px-6 text-center whitespace-nowrap">APPLICATIONS</th>
              <th className="py-3 px-6 text-left whitespace-nowrap">STATUS</th>
              <th className="py-3 px-6 text-center whitespace-nowrap">ACTIONS</th>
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
                <td colSpan="9" className="py-14 text-center text-slate-400 text-sm font-medium">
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
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    {/* S.NO */}
                    <td className="py-4 px-6 text-xs text-slate-400 font-semibold whitespace-nowrap text-left">
                      {String(sno).padStart(2, "0")}
                    </td>

                    {/* POSITION */}
                    <td className="py-4 px-6 whitespace-nowrap text-left">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                            item.isInternship
                              ? "bg-purple-50 border-purple-200/60 text-[#7C3AED]"
                              : "bg-blue-50 border-blue-200/60 text-[#003996]"
                          }`}
                        >
                          {item.isInternship ? (
                            <GraduationCap className="w-4 h-4" />
                          ) : (
                            <Briefcase className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <div
                            onClick={() =>
                              navigate(`/recruiter/candidates?jobId=${item.id || item._id}`)
                            }
                            className="font-bold text-slate-900 text-sm hover:text-[#003996] transition-colors cursor-pointer capitalize"
                          >
                            {item.jobTitle}
                          </div>
                          <div className="text-xs text-slate-400 font-medium mt-0.5">
                            {item.openings || 1}{" "}
                            {Number(item.openings) === 1 ? "Opening" : "Openings"}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* TYPE */}
                    <td className="py-4 px-6 whitespace-nowrap text-left">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${
                          item.isInternship
                            ? "bg-purple-50 text-[#7C3AED] border-purple-200/60"
                            : "bg-blue-50 text-[#003996] border-blue-200/60"
                        }`}
                      >
                        {item.isInternship ? "Internship" : "Job"}
                      </span>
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
                    <td className="py-4 px-6 whitespace-nowrap text-left">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200/70 uppercase">
                        {safeField(item.mode, "Hybrid")}
                      </span>
                    </td>

                    {/* APPLICATIONS */}
                    <td className="py-4 px-6 whitespace-nowrap text-center">
                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/recruiter/candidates?jobId=${item.id || item._id}`)
                        }
                        className="h-7 px-3 bg-blue-50 hover:bg-blue-100/80 text-[#003996] font-bold text-xs rounded-full inline-flex items-center gap-1.5 border border-blue-200/60 transition-colors cursor-pointer"
                        title="View candidates"
                      >
                        <Users className="w-3.5 h-3.5" />
                        <span>{item.applicationsCount || 0}</span>
                      </button>
                    </td>

                    {/* STATUS */}
                    <td className="py-4 px-6 whitespace-nowrap text-left">
                      {isActiveStatus ? (
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/60 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Active
                        </span>
                      ) : (
                        <span className="bg-rose-50 text-rose-700 border border-rose-200/60 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                          Closed
                        </span>
                      )}
                    </td>

                    {/* ACTIONS */}
                    <td className="py-4 px-6 whitespace-nowrap text-center">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(`/recruiter/candidates?jobId=${item.id || item._id}`)
                          }
                          className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-[#003996] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                          title="View candidates"
                        >
                          <Users className="w-3.5 h-3.5" />
                          <span>Candidates</span>
                        </button>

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
                            className="size-8 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                            aria-label="More options"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>

                          {activeActionMenuId === item.id && (
                            <div
                              ref={actionMenuRef}
                              onMouseDown={(e) => e.stopPropagation()}
                              onClick={(e) => e.stopPropagation()}
                              className="absolute right-0 top-[calc(100%+4px)] w-40 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1.5 overflow-hidden text-left"
                            >
                              <button
                                type="button"
                                onMouseDown={(e) => e.stopPropagation()}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveActionMenuId(null);
                                  onEditListing?.(item);
                                }}
                                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5 text-slate-400" />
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
                                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                              >
                                {isActiveStatus ? (
                                  <>
                                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                                    <span>Close</span>
                                  </>
                                ) : (
                                  <>
                                    <Unlock className="w-3.5 h-3.5 text-slate-400" />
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
                                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors text-left border-t border-slate-100 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                                <span>Delete</span>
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
