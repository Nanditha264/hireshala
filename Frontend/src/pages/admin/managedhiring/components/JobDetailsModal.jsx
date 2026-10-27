import React, { memo } from "react";
import { X } from "lucide-react";

const JobDetailsModal = memo(function JobDetailsModal({
  job,
  isOpen,
  onClose,
}) {
  if (!isOpen || !job) return null;

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/30 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="w-full max-w-xl bg-white rounded-2xl border border-slate-200/90 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 font-['Inter',sans-serif]"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="p-6 pb-4 border-b border-slate-100 flex items-start justify-between">
          <div>
            <h3 className="text-xl font-semibold text-slate-800 tracking-tight">
              {job.jobTitle}
            </h3>
            <p className="text-xs text-slate-400 font-normal mt-0.5">
              {job.jobId} · {job.companyName}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          {/* Top 5 Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
              <span className="text-[11px] text-slate-400 block font-normal mb-1">
                Category
              </span>
              <span className="text-xs font-normal text-[#005DF6] block truncate">
                {job.category}
              </span>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
              <span className="text-[11px] text-slate-400 block font-normal mb-1">
                Applications
              </span>
              <span className="text-base font-medium text-slate-700 block">
                {job.applicationsReceived}
              </span>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
              <span className="text-[11px] text-slate-400 block font-normal mb-1">
                Interview completed
              </span>
              <span className="text-base font-medium text-slate-700 block">
                {job.interviewCompleted}
              </span>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
              <span className="text-[11px] text-slate-400 block font-normal mb-1">
                Pending interview
              </span>
              <span className="text-base font-medium text-slate-700 block">
                {job.pendingInterview}
              </span>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs col-span-2 sm:col-span-1">
              <span className="text-[11px] text-slate-400 block font-normal mb-1">
                Job status
              </span>
              <span
                className={`text-xs font-normal block ${
                  job.jobStatus === "Active"
                    ? "text-[#005DF6]"
                    : "text-slate-500"
                }`}
              >
                {job.jobStatus}
              </span>
            </div>
          </div>

          {/* Job Description */}
          <div>
            <h4 className="text-xs font-semibold text-slate-800 mb-2">
              Job Description
            </h4>
            <div className="p-3.5 bg-blue-50/40 rounded-xl border border-blue-100/70 text-xs text-slate-600 leading-relaxed font-normal">
              {job.description ||
                "Assist with campaign research, content planning, social media coordination and marketing reports."}
            </div>
          </div>

          {/* Posting Information */}
          <div>
            <h4 className="text-xs font-semibold text-slate-800 mb-2">
              Posting Information
            </h4>
            <div className="p-3.5 bg-blue-50/40 rounded-xl border border-blue-100/70 text-xs text-slate-600 leading-relaxed font-normal whitespace-pre-line font-mono">
              {`Job ID: ${job.jobId}\nCompany: ${job.companyName}\nAssigned HR: ${job.assignedHr}\nCategory: ${job.category}`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default JobDetailsModal;
