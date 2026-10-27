import React, { memo, useState, useMemo } from "react";
import {
  Eye,
  ChevronLeft,
  ChevronRight,
  X,
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  Award,
  Trash2,
  Ban,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

/**
 * Reusable Candidate Profile Modal for "View" action (Modern & Premium Design)
 */
export const CandidateViewModal = memo(function CandidateViewModal({
  user,
  onClose,
  onBlock,
  onDelete,
}) {
  if (!user) return null;

  const isBlocked = Boolean(user.isBlocked || user.status === "Blocked");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200/80 w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col font-['Inter'] animate-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 bg-slate-50/50 rounded-t-2xl sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0A58D0] flex items-center justify-center font-medium text-base border border-blue-100 shrink-0">
              {user.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-sm sm:text-base font-medium text-slate-700 tracking-tight">
                  {user.name}
                </h3>
                {user.gender && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-normal bg-slate-100 text-slate-500 border border-slate-200/60">
                    {user.gender}
                  </span>
                )}
                {(() => {
                  if (isBlocked) {
                    return (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-normal border bg-rose-50 text-rose-600 border-rose-200/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                        Blocked Account
                      </span>
                    );
                  }
                  const isComplete =
                    user.status === "Complete Profile" ||
                    user.status === "Completed" ||
                    user.status === "Active" ||
                    user.profileCompleted === true;
                  const pct =
                    typeof user.profilePercentage === "number"
                      ? user.profilePercentage
                      : parseInt(user.profilePercentage, 10) || (isComplete ? 100 : 45);
                  return (
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-normal border ${isComplete
                            ? "bg-emerald-50 text-emerald-600 border-emerald-200/70"
                            : "bg-amber-50 text-amber-600 border-amber-200/70"
                          }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${isComplete ? "bg-emerald-500" : "bg-amber-500"
                            }`}
                        />
                        {isComplete ? "Complete Profile" : "Incomplete Profile"}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-normal border ${pct >= 100
                            ? "bg-emerald-50 text-emerald-600 border-emerald-200/70"
                            : pct >= 50
                              ? "bg-blue-50 text-blue-600 border-blue-200/70"
                              : "bg-amber-50 text-amber-600 border-amber-200/70"
                          }`}
                      >
                        Profile: {pct}%
                      </span>
                    </div>
                  );
                })()}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[11px] font-mono font-normal text-[#0A58D0] bg-blue-50/70 px-2 py-0.5 rounded-md border border-blue-100">
                  ID: {user.uniqueId}
                </span>
                {(user.whichRoleLookingFor || user.preferredProfile) && (
                  <span className="text-[11px] text-slate-400 font-normal truncate">
                    • {user.whichRoleLookingFor || user.preferredProfile}
                  </span>
                )}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 space-y-5 overflow-y-auto flex-1 text-[11px] font-normal text-slate-600">
          {/* 1. Contact Details */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <div className="w-5 h-5 rounded-md bg-blue-50 flex items-center justify-center text-[#0A58D0]">
                <Mail className="w-3 h-3" />
              </div>
              <h4 className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
                Contact Information
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 bg-[#FAFBFD] rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Email
                </span>
                <span className="font-semibold text-slate-800 break-all">
                  {user.email || "N/A"}
                </span>
              </div>
              <div className="p-3.5 bg-[#FAFBFD] rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Mobile Number
                </span>
                <span className="font-semibold text-slate-800">
                  {user.mobileNo || "N/A"}
                </span>
              </div>
            </div>
          </div>

          {/* 2. Location Details */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center text-[#0A58D0]">
                <MapPin className="w-3.5 h-3.5" />
              </div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Location Information
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-[#FAFBFD] rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Current City
                </span>
                <span className="font-semibold text-slate-800">
                  {user.currentCity || "N/A"}
                </span>
              </div>
              <div className="p-3.5 bg-[#FAFBFD] rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Current State
                </span>
                <span className="font-semibold text-slate-800">
                  {user.currentState || "N/A"}
                </span>
              </div>
              <div className="p-3.5 bg-[#FAFBFD] rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Birthplace State
                </span>
                <span className="font-semibold text-slate-800">
                  {user.birthplaceState || "N/A"}
                </span>
              </div>
            </div>
          </div>

          {/* 3. Academic Details */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center text-[#0A58D0]">
                <GraduationCap className="w-3.5 h-3.5" />
              </div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Academic Information
              </h4>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 bg-[#FAFBFD] rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs col-span-2">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  College Name
                </span>
                <span className="font-semibold text-slate-800">
                  {user.collegeName || "N/A"}
                </span>
              </div>
              <div className="p-3.5 bg-[#FAFBFD] rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  College State
                </span>
                <span className="font-semibold text-slate-800">
                  {user.collegeState || "N/A"}
                </span>
              </div>
              <div className="p-3.5 bg-[#FAFBFD] rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Degree
                </span>
                <span className="font-semibold text-slate-800">
                  {user.degree || "N/A"}
                </span>
              </div>
              <div className="p-3.5 bg-[#FAFBFD] rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Passing Year
                </span>
                <span className="font-semibold text-slate-800">
                  {user.passingYear || "N/A"}
                </span>
              </div>
              <div className="p-3 bg-[#FAFBFD] rounded-xl border border-slate-200/70 shadow-2xs">
                <span className="text-[10px] font-normal text-slate-400 uppercase tracking-wider block mb-1">
                  10th Percentage
                </span>
                <span className="text-xs font-normal text-slate-700 bg-slate-50 px-2 py-0.5 rounded-md inline-block border border-slate-200">
                  {user.tenthPercentage || "N/A"}
                </span>
              </div>
              <div className="p-3 bg-[#FAFBFD] rounded-xl border border-slate-200/70 shadow-2xs">
                <span className="text-[10px] font-normal text-slate-400 uppercase tracking-wider block mb-1">
                  12th Percentage
                </span>
                <span className="text-xs font-normal text-slate-700 bg-slate-50 px-2 py-0.5 rounded-md inline-block border border-slate-200">
                  {user.twelfthPercentage || "N/A"}
                </span>
              </div>
              <div className="p-3.5 bg-[#FAFBFD] rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                  Which role are you looking for? <span className="text-red-500">*</span>
                </span>
                <span className="font-semibold text-[#0A58D0] bg-blue-50 px-2 py-0.5 rounded-md inline-block border border-blue-100 truncate max-w-full">
                  {user.whichRoleLookingFor || user.role || user.preferredProfile || "N/A"}
                </span>
              </div>
            </div>
          </div>

          {/* 4. Experience */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center text-[#0A58D0]">
                <Briefcase className="w-3.5 h-3.5" />
              </div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Experience
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-[#FAFBFD] rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs flex flex-col justify-between">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1.5">
                  Internship Exp.
                </span>
                <div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${user.internshipExp === "Yes"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-slate-100 text-slate-600 border border-slate-200"
                      }`}
                  >
                    {user.internshipExp || "No"}
                  </span>
                </div>
              </div>

              <div className="p-3.5 bg-[#FAFBFD] rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs flex flex-col justify-between">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1.5">
                  Full Time Exp.
                </span>
                <div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${user.fullTimeExp === "Yes"
                      ? "bg-blue-50 text-[#0A58D0] border border-blue-200"
                      : "bg-slate-100 text-slate-600 border border-slate-200"
                      }`}
                  >
                    {user.fullTimeExp || "No"}
                  </span>
                </div>
              </div>

              <div className="p-3.5 bg-[#FAFBFD] rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs flex flex-col justify-between">
                <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1.5">
                  Total Experience
                </span>
                <span className="font-semibold text-slate-800 text-sm">
                  {user.totalExp || "0 yrs"}
                </span>
              </div>
            </div>
          </div>

          {/* 5. Career Preferences */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-lg bg-blue-50 flex items-center justify-center text-[#0A58D0]">
                <Briefcase className="w-3.5 h-3.5" />
              </div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Career Preferences
              </h4>
            </div>
            <div className="p-3.5 bg-[#FAFBFD] rounded-2xl border border-slate-200/80 hover:border-slate-300 transition-colors shadow-2xs">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-1">
                Which role are you looking for? <span className="text-red-500">*</span>
              </span>
              <span className="font-semibold text-slate-800 text-sm">
                {user.whichRoleLookingFor || user.role || user.preferredProfile || "N/A"}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Footer with Block and Delete Actions */}
        <div className="px-5 py-3 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 bg-slate-50/70 rounded-b-2xl">
          <div className="flex items-center gap-2">
            {/* Delete Button */}
            {onDelete && (
              <button
                type="button"
                onClick={() => {
                  onDelete(user);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-rose-200/80 bg-rose-50/70 hover:bg-rose-600 text-rose-600 hover:text-white text-[11px] font-normal transition-all cursor-pointer shadow-2xs"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Account</span>
              </button>
            )}

            {/* Block / Unblock Button */}
            {onBlock && (
              <button
                type="button"
                onClick={() => {
                  onBlock(user);
                  onClose();
                }}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-normal transition-all cursor-pointer shadow-2xs ${
                  isBlocked
                    ? "border-emerald-200/80 bg-emerald-50 hover:bg-emerald-600 text-emerald-600 hover:text-white"
                    : "border-amber-200/80 bg-amber-50/70 hover:bg-amber-600 text-amber-700 hover:text-white"
                }`}
              >
                {isBlocked ? (
                  <>
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Unblock Account</span>
                  </>
                ) : (
                  <>
                    <Ban className="w-3.5 h-3.5" />
                    <span>Block Account</span>
                  </>
                )}
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-normal rounded-lg shadow-2xs transition-all cursor-pointer text-center"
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
export const UserTableRow = memo(function UserTableRow({
  user,
  onView,
  onBlock,
  onDelete,
}) {
  const isBlocked = Boolean(user.isBlocked || user.status === "Blocked");

  return (
    <tr
      className={`transition-colors border-b border-slate-100 text-[11px] font-normal ${
        isBlocked
          ? "bg-rose-50/25 hover:bg-rose-50/40 text-slate-500"
          : "hover:bg-blue-50/30 text-slate-600"
      }`}
    >
      <td className="px-3 py-2.5 text-center font-normal text-slate-400">
        {user.sNo}
      </td>
      <td className="px-3 py-2.5 font-normal text-slate-700 whitespace-nowrap">
        {user.name}
      </td>
      <td className="px-3 py-2.5 font-normal text-blue-600 whitespace-nowrap">
        {user.uniqueId}
      </td>
      <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
        {user.email}
      </td>
      <td className="px-3 py-2.5 text-slate-500 whitespace-nowrap font-normal">
        {user.mobileNo}
      </td>
      <td className="px-3 py-2.5 whitespace-nowrap">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-normal ${user.gender === "Female"
            ? "bg-purple-50 text-purple-600 border border-purple-200/60"
            : user.gender === "Male"
              ? "bg-blue-50 text-blue-600 border border-blue-200/60"
              : "bg-slate-50 text-slate-600 border border-slate-200/60"
            }`}
        >
          {user.gender}
        </span>
      </td>
      <td className="px-3 py-2.5 text-center whitespace-nowrap font-normal text-slate-500">
        {user.passingYear}
      </td>
      <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-500">{user.currentState}</td>
      <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-500">{user.currentCity}</td>
      <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-500">{user.birthplaceState}</td>
      <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-500">{user.collegeState}</td>
      <td className="px-3 py-2.5 text-center font-normal text-slate-600 whitespace-nowrap">
        {user.tenthPercentage}
      </td>
      <td className="px-3 py-2.5 text-center font-normal text-slate-600 whitespace-nowrap">
        {user.twelfthPercentage}
      </td>
      <td className="px-3 py-2.5 font-normal text-slate-600 whitespace-nowrap max-w-[140px] truncate" title={user.collegeName}>
        {user.collegeName}
      </td>
      <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-500">{user.degree}</td>
      <td className="px-3 py-2.5 text-center whitespace-nowrap">
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${user.internshipExp === "Yes"
            ? "bg-emerald-50 text-emerald-600 border border-emerald-200/60"
            : "bg-slate-100 text-slate-500"
            }`}
        >
          {user.internshipExp}
        </span>
      </td>
      <td className="px-3 py-2.5 text-center whitespace-nowrap">
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-normal ${user.fullTimeExp === "Yes"
            ? "bg-blue-50 text-blue-600 border border-blue-200/60"
            : "bg-slate-100 text-slate-500"
            }`}
        >
          {user.fullTimeExp}
        </span>
      </td>
      <td className="px-3 py-2.5 text-center whitespace-nowrap font-normal text-slate-500">{user.totalExp}</td>
      <td className="px-3 py-2.5 whitespace-nowrap font-normal text-slate-700">
        {user.whichRoleLookingFor || user.role || user.preferredProfile || "N/A"}
      </td>
      <td className="px-3 py-2.5 text-center whitespace-nowrap">
        {(() => {
          const isComplete =
            user.status === "Complete Profile" ||
            user.status === "Completed" ||
            user.status === "Active" ||
            user.profileCompleted === true;
          const pct =
            typeof user.profilePercentage === "number"
              ? user.profilePercentage
              : parseInt(user.profilePercentage, 10) || (isComplete ? 100 : 45);
          const isFull = pct >= 100;
          return (
            <div className="inline-flex items-center gap-1.5 justify-center">
              <span
                className={`text-[11px] font-normal min-w-[28px] text-right ${
                  isFull
                    ? "text-emerald-600"
                    : pct >= 50
                    ? "text-blue-600"
                    : "text-amber-600"
                }`}
              >
                {pct}%
              </span>
              <div className="w-12 h-1.5 bg-slate-100 rounded-full overflow-hidden inline-block">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isFull
                      ? "bg-emerald-500"
                      : pct >= 50
                      ? "bg-[#0A58D0]"
                      : "bg-amber-500"
                  }`}
                  style={{ width: `${Math.min(100, Math.max(0, pct))}%` }}
                />
              </div>
            </div>
          );
        })()}
      </td>
      <td className="px-3 py-2.5 text-center whitespace-nowrap">
        {(() => {
          if (isBlocked) {
            return (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-normal border bg-rose-50 text-rose-600 border-rose-200/70">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                Blocked
              </span>
            );
          }
          const isComplete =
            user.status === "Complete Profile" ||
            user.status === "Completed" ||
            user.status === "Active" ||
            user.profileCompleted === true;
          return (
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-normal border ${isComplete
                  ? "bg-emerald-50 text-emerald-600 border-emerald-200/70"
                  : "bg-amber-50 text-amber-600 border-amber-200/70"
                }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${isComplete ? "bg-emerald-500" : "bg-amber-500"
                  }`}
              />
              {isComplete ? "Complete Profile" : "Incomplete Profile"}
            </span>
          );
        })()}
      </td>
      <td className="px-3 py-2 text-center whitespace-nowrap sticky right-0 bg-white group-hover:bg-[#F6F9FE] border-l border-slate-100/90 shadow-[-4px_0_8px_-2px_rgba(0,0,0,0.04)] z-10 transition-colors">
        <button
          type="button"
          onClick={() => onView(user)}
          title="View Candidate Profile"
          className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50/70 hover:bg-[#0A58D0] text-[#0A58D0] hover:text-white border border-blue-200/80 hover:border-[#0A58D0] rounded-md text-[11px] font-normal transition-all cursor-pointer shadow-2xs"
        >
          <Eye className="w-3 h-3" />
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
  onRecordsPerPageChange,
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

  const PAGE_SIZE_OPTIONS = [10, 25, 50, 100, 500, 1000];

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 bg-white border-t border-slate-100 rounded-b-2xl text-[11px] text-slate-400 font-normal">
      <div>
        Showing <span className="font-medium text-slate-600">{startRecord}</span> -{" "}
        <span className="font-medium text-slate-600">{endRecord}</span> of{" "}
        <span className="font-medium text-slate-600">{totalRecords.toLocaleString()}</span> users
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        {/* Rows Per Page Selector */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-slate-400 font-normal">Rows per page:</span>
          <select
            value={recordsPerPage}
            onChange={(e) => onRecordsPerPageChange?.(Number(e.target.value))}
            className="h-7 px-2 rounded-md border border-slate-200 bg-white text-[11px] text-slate-600 outline-none hover:border-slate-300 focus:border-[#0A58D0] cursor-pointer font-normal shadow-2xs"
          >
            {PAGE_SIZE_OPTIONS.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        {/* Page Numbers */}
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="w-7 h-7 rounded-md border border-slate-200 text-slate-500 flex items-center justify-center hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          {pageNumbers.map((p, idx) => {
            if (p === "...") {
              return (
                <span
                  key={`dots-${idx}`}
                  className="w-6 h-7 flex items-center justify-center text-[11px] text-slate-300 select-none"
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
                className={`h-7 min-w-[28px] px-2 rounded-md text-[11px] font-normal transition-all cursor-pointer ${isActive
                  ? "bg-[#0A58D0] text-white shadow-2xs font-medium"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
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
            className="w-7 h-7 rounded-md border border-slate-200 text-slate-500 flex items-center justify-center hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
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
  onPageSizeChange,
  isLoading = false,
  onBlock,
  onDelete,
}) {
  const [selectedUser, setSelectedUser] = useState(null);

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  return (
    <>
      <div className="w-full">
        {/* Responsive Table Scroll Container */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1800px]">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200/70 text-[11px] font-medium text-slate-500">
                <th className="px-3 py-2.5 text-center">S.No</th>
                <th className="px-3 py-2.5">Name</th>
                <th className="px-3 py-2.5">Unique ID</th>
                <th className="px-3 py-2.5">Email ID</th>
                <th className="px-3 py-2.5">Mobile No</th>
                <th className="px-3 py-2.5">Gender</th>
                <th className="px-3 py-2.5 text-center">Passing Year</th>
                <th className="px-3 py-2.5">Current State</th>
                <th className="px-3 py-2.5">Current City</th>
                <th className="px-3 py-2.5">Birthplace State</th>
                <th className="px-3 py-2.5">College State</th>
                <th className="px-3 py-2.5 text-center">10th %</th>
                <th className="px-3 py-2.5 text-center">12th %</th>
                <th className="px-3 py-2.5">College Name</th>
                <th className="px-3 py-2.5">Degree</th>
                <th className="px-3 py-2.5 text-center">Internship Exp.</th>
                <th className="px-3 py-2.5 text-center">Full Time Exp.</th>
                <th className="px-3 py-2.5 text-center">Total Exp.</th>
                <th className="px-3 py-2.5 whitespace-nowrap">
                  Which role are you looking for? <span className="text-red-500">*</span>
                </th>
                <th className="px-3 py-2.5 text-center whitespace-nowrap">Profile %</th>

                <th className="px-3 py-2.5 text-center whitespace-nowrap">Status</th>
                <th className="px-3 py-2.5 text-center sticky right-0 bg-[#F8FAFC] border-l border-slate-200/70 text-slate-500 font-medium z-20">Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={22} className="py-12 text-center text-slate-400">
                    <div className="inline-flex items-center gap-2 text-sm">
                      <div className="w-4 h-4 border-2 border-[#0A58D0] border-t-transparent rounded-full animate-spin" />
                      <span>Loading registered users...</span>
                    </div>
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={22} className="py-12 text-center text-slate-400 text-sm">
                    No users found matching your selected filters.
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <UserTableRow
                    key={user.id || user.uniqueId}
                    user={user}
                    onView={(u) => setSelectedUser(u)}
                    onBlock={onBlock}
                    onDelete={onDelete}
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
          onRecordsPerPageChange={onPageSizeChange}
        />
      </div>

      {/* Modal on View */}
      {selectedUser && (
        <CandidateViewModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
          onBlock={onBlock}
          onDelete={onDelete}
        />
      )}
    </>
  );
});

export default UserManagementTable;
