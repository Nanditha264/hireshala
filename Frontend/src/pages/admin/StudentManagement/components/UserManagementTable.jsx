import React, { memo, useState, useMemo } from "react";
import { Eye, ChevronLeft, ChevronRight, X, User, Mail, Phone, MapPin, GraduationCap, Briefcase, Award } from "lucide-react";

/**
 * Reusable Candidate Profile Modal for "View" action
 */
export const CandidateViewModal = memo(function CandidateViewModal({
  user,
  onClose,
}) {
  if (!user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-[#F8FAFC] rounded-t-2xl sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#0A58D0]/10 text-[#0A58D0] flex items-center justify-center font-bold text-base">
              {user.name ? user.name.charAt(0) : "U"}
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800">{user.name}</h3>
              <p className="text-xs text-slate-500 font-medium">
                ID: {user.uniqueId} • {user.gender}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6">
          {/* Contact Details */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#0A58D0]" /> Contact Information
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block mb-0.5">Email</span>
                <span className="font-semibold text-slate-800">{user.email || "N/A"}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block mb-0.5">Mobile Number</span>
                <span className="font-semibold text-slate-800">{user.mobileNo || "N/A"}</span>
              </div>
            </div>
          </div>

          {/* Location Details */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#0A58D0]" /> Location Information
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block mb-0.5">Current City</span>
                <span className="font-semibold text-slate-800">{user.currentCity || "N/A"}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block mb-0.5">Current State</span>
                <span className="font-semibold text-slate-800">{user.currentState || "N/A"}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block mb-0.5">Birthplace State</span>
                <span className="font-semibold text-slate-800">{user.birthplaceState || "N/A"}</span>
              </div>
            </div>
          </div>

          {/* Academic Details */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-[#0A58D0]" /> Academic Information
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl col-span-2">
                <span className="text-slate-500 block mb-0.5">College Name</span>
                <span className="font-semibold text-slate-800">{user.collegeName || "N/A"}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block mb-0.5">College State</span>
                <span className="font-semibold text-slate-800">{user.collegeState || "N/A"}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block mb-0.5">Degree</span>
                <span className="font-semibold text-slate-800">{user.degree || "N/A"}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block mb-0.5">Passing Year</span>
                <span className="font-semibold text-slate-800">{user.passingYear || "N/A"}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block mb-0.5">10th Percentage</span>
                <span className="font-semibold text-slate-800">{user.tenthPercentage || "N/A"}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block mb-0.5">12th Percentage</span>
                <span className="font-semibold text-slate-800">{user.twelfthPercentage || "N/A"}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block mb-0.5">Preferred Profile</span>
                <span className="font-semibold text-slate-800">{user.preferredProfile || "N/A"}</span>
              </div>
            </div>
          </div>

          {/* Professional Experience */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-[#0A58D0]" /> Experience
            </h4>
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block mb-0.5">Internship Exp.</span>
                <span className="font-semibold text-slate-800">{user.internshipExp || "No"}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block mb-0.5">Full Time Exp.</span>
                <span className="font-semibold text-slate-800">{user.fullTimeExp || "No"}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-500 block mb-0.5">Total Experience</span>
                <span className="font-semibold text-slate-800">{user.totalExp || "0 yrs"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-slate-100 flex justify-end bg-slate-50 rounded-b-2xl">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
});

/**
 * Memoized User Table Row for peak rendering performance
 */
export const UserTableRow = memo(function UserTableRow({ user, onView }) {
  return (
    <tr className="group hover:bg-[#F6F9FE] transition-colors border-b border-slate-100/90 text-xs text-slate-700">
      <td className="px-3.5 py-3 text-center font-medium text-slate-500">
        {user.sNo}
      </td>
      <td className="px-3.5 py-3 font-semibold text-slate-900 whitespace-nowrap">
        {user.name}
      </td>
      <td className="px-3.5 py-3 font-medium text-slate-600 whitespace-nowrap">
        {user.uniqueId}
      </td>
      <td className="px-3.5 py-3 text-slate-600 whitespace-nowrap">
        {user.email}
      </td>
      <td className="px-3.5 py-3 text-slate-600 whitespace-nowrap">
        {user.mobileNo}
      </td>
      <td className="px-3.5 py-3 whitespace-nowrap">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium ${
            user.gender === "Female"
              ? "bg-purple-50 text-purple-700 border border-purple-200"
              : user.gender === "Male"
              ? "bg-blue-50 text-blue-700 border border-blue-200"
              : "bg-slate-50 text-slate-700 border border-slate-200"
          }`}
        >
          {user.gender}
        </span>
      </td>
      <td className="px-3.5 py-3 text-center whitespace-nowrap">
        {user.passingYear}
      </td>
      <td className="px-3.5 py-3 whitespace-nowrap">{user.currentState}</td>
      <td className="px-3.5 py-3 whitespace-nowrap">{user.currentCity}</td>
      <td className="px-3.5 py-3 whitespace-nowrap">{user.birthplaceState}</td>
      <td className="px-3.5 py-3 whitespace-nowrap">{user.collegeState}</td>
      <td className="px-3.5 py-3 text-center font-medium text-slate-800 whitespace-nowrap">
        {user.tenthPercentage}
      </td>
      <td className="px-3.5 py-3 text-center font-medium text-slate-800 whitespace-nowrap">
        {user.twelfthPercentage}
      </td>
      <td className="px-3.5 py-3 font-medium text-slate-800 whitespace-nowrap max-w-[140px] truncate" title={user.collegeName}>
        {user.collegeName}
      </td>
      <td className="px-3.5 py-3 whitespace-nowrap">{user.degree}</td>
      <td className="px-3.5 py-3 text-center whitespace-nowrap">
        <span
          className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
            user.internshipExp === "Yes"
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {user.internshipExp}
        </span>
      </td>
      <td className="px-3.5 py-3 text-center whitespace-nowrap">
        <span
          className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
            user.fullTimeExp === "Yes"
              ? "bg-blue-50 text-blue-700 border border-blue-200"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {user.fullTimeExp}
        </span>
      </td>
      <td className="px-3.5 py-3 text-center whitespace-nowrap">{user.totalExp}</td>
      <td className="px-3.5 py-3 whitespace-nowrap font-medium text-slate-800">
        {user.preferredProfile}
      </td>
      <td className="px-3.5 py-3 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 transition-colors">
        <button
          type="button"
          onClick={() => onView(user)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50/70 hover:bg-[#0A58D0] text-[#0A58D0] hover:text-white border border-blue-200/90 hover:border-[#0A58D0] rounded-lg text-xs font-semibold transition-all cursor-pointer active:scale-95 shadow-2xs"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>View</span>
        </button>
      </td>
    </tr>
  );
});

/**
 * Reusable Pagination controls with dynamic page windowing
 */
export const TablePagination = memo(function TablePagination({
  currentPage = 1,
  totalPages = 490,
  totalRecords = 4892,
  recordsPerPage = 10,
  onPageChange,
}) {
  const startRecord = (currentPage - 1) * recordsPerPage + 1;
  const endRecord = Math.min(currentPage * recordsPerPage, totalRecords);

  const pageNumbers = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, "...", totalPages];
    }
    if (currentPage >= totalPages - 3) {
      return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
  }, [currentPage, totalPages]);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-4 bg-white border-t border-slate-100 rounded-b-2xl">
      <div className="text-xs text-slate-500 font-medium">
        Showing <span className="font-semibold text-slate-700">{startRecord}</span> -{" "}
        <span className="font-semibold text-slate-700">{endRecord}</span> of{" "}
        <span className="font-semibold text-slate-900">{totalRecords.toLocaleString()}</span> users
      </div>

      {/* Page Numbers */}
      <div className="inline-flex items-center gap-1">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="w-8 h-8 rounded-lg border border-slate-200 text-[#0A58D0] flex items-center justify-center hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {pageNumbers.map((p, idx) => {
          if (p === "...") {
            return (
              <span
                key={`dots-${idx}`}
                className="w-7 h-8 flex items-center justify-center text-xs text-slate-400 select-none"
              >
                ...
              </span>
            );
          }
          const isActive = currentPage === p;
          return (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={`h-8 min-w-[32px] px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#0A58D0] text-white shadow-2xs"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {p}
            </button>
          );
        })}

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="w-8 h-8 rounded-lg border border-slate-200 text-[#0A58D0] flex items-center justify-center hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
});

/**
 * Main UserManagementTable Component
 */
const UserManagementTable = memo(function UserManagementTable({
  users = [],
  totalCount = 4892,
  currentPage = 1,
  pageSize = 10,
  onPageChange,
  isLoading = false,
}) {
  const [selectedUser, setSelectedUser] = useState(null);

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  return (
    <>
      <div className="w-full">
        {/* Responsive Table Scroll Container */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1700px]">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-slate-200 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="px-3.5 py-3 text-center">S.No</th>
                <th className="px-3.5 py-3">Name</th>
                <th className="px-3.5 py-3">Unique ID</th>
                <th className="px-3.5 py-3">Email ID</th>
                <th className="px-3.5 py-3">Mobile No</th>
                <th className="px-3.5 py-3">Gender</th>
                <th className="px-3.5 py-3 text-center">Passing Year</th>
                <th className="px-3.5 py-3">Current State</th>
                <th className="px-3.5 py-3">Current City</th>
                <th className="px-3.5 py-3">Birthplace State</th>
                <th className="px-3.5 py-3">College State</th>
                <th className="px-3.5 py-3 text-center">10th %</th>
                <th className="px-3.5 py-3 text-center">12th %</th>
                <th className="px-3.5 py-3">College Name</th>
                <th className="px-3.5 py-3">Degree</th>
                <th className="px-3.5 py-3 text-center">Internship Exp.</th>
                <th className="px-3.5 py-3 text-center">Full Time Exp.</th>
                <th className="px-3.5 py-3 text-center">Total Exp.</th>
                <th className="px-3.5 py-3">Preferred Profile</th>
                <th className="px-3.5 py-3 text-center sticky right-0 bg-[#F8FAFC] border-l border-slate-200/80 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-20">Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={20} className="py-12 text-center text-slate-400">
                    <div className="inline-flex items-center gap-2 text-sm">
                      <div className="w-4 h-4 border-2 border-[#0A58D0] border-t-transparent rounded-full animate-spin" />
                      <span>Loading registered users...</span>
                    </div>
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={20} className="py-12 text-center text-slate-400 text-sm">
                    No users found matching your selected filters.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <UserTableRow
                    key={user.id || user.uniqueId}
                    user={user}
                    onView={(u) => setSelectedUser(u)}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Reusable Pagination Footer */}
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalRecords={totalCount}
          recordsPerPage={pageSize}
          onPageChange={onPageChange}
        />
      </div>

      {/* Modal on View */}
      {selectedUser && (
        <CandidateViewModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </>
  );
});

export default UserManagementTable;
