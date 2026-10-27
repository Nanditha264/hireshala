import React, { memo, useState } from "react";
import { X } from "lucide-react";
import JobDetailsModal from "./JobDetailsModal";

const ViewHrModal = memo(function ViewHrModal({ hr, isOpen, onClose }) {
  const [selectedJob, setSelectedJob] = useState(null);
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);

  if (!isOpen || !hr) return null;

  const handleOpenJob = (job) => {
    setSelectedJob(job);
    setIsJobModalOpen(true);
  };

  const handleCloseJob = () => {
    setSelectedJob(null);
    setIsJobModalOpen(false);
  };

  const postedJobs = hr.postedJobs || [];
  const jobsCount = postedJobs.length > 0 ? postedJobs.length : (hr.categories?.length || 2);
  const totalApps = hr.allTime || 1430;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-xs animate-in fade-in duration-200">
        <div
          className="w-full max-w-4xl bg-white rounded-2xl border border-slate-200/90 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[92vh] font-['Inter',sans-serif]"
          role="dialog"
          aria-modal="true"
        >
          {/* Header */}
          <div className="p-6 pb-4 border-b border-slate-100 flex items-start justify-between">
            <div>
              <h3 className="text-xl font-semibold text-slate-800 tracking-tight">
                {hr.name} · {hr.hrId}
              </h3>
              <p className="text-xs text-slate-400 font-normal mt-0.5">
                {hr.email} · {hr.mobile} · {hr.role || "Senior HR Executive"}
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

          {/* Modal Body */}
          <div className="p-6 overflow-y-auto space-y-5">
            {/* 5 KPI Stat Cards in a row */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[11px] text-slate-400 block font-normal mb-1">
                  Jobs Assigned / Posted
                </span>
                <span className="text-xl font-medium text-slate-700 block">
                  {jobsCount}
                </span>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[11px] text-slate-400 block font-normal mb-1">
                  Total Applications Received
                </span>
                <span className="text-xl font-medium text-slate-700 block">
                  {totalApps.toLocaleString()}
                </span>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[11px] text-slate-400 block font-normal mb-1">
                  Today
                </span>
                <span className="text-xl font-medium text-slate-700 block">
                  {hr.today}
                </span>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-[11px] text-slate-400 block font-normal mb-1">
                  This Month
                </span>
                <span className="text-xl font-medium text-slate-700 block">
                  {hr.thisMonth}
                </span>
              </div>

              <div className="p-4 bg-white rounded-xl border border-slate-200/80 shadow-2xs col-span-2 sm:col-span-1">
                <span className="text-[11px] text-slate-400 block font-normal mb-1">
                  This Year
                </span>
                <span className="text-xl font-medium text-slate-700 block">
                  {hr.thisYear}
                </span>
              </div>
            </div>

            {/* Blue Banner: Payment collected this month */}
            <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
              <div>
                <span className="text-slate-500 block text-[11px] font-normal mb-0.5">
                  Payment collected this month
                </span>
                <span className="text-xl font-semibold text-[#005DF6] tracking-tight">
                  ₹{hr.paymentCollectedThisMonth || "37,674"}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-slate-500 pt-3 sm:pt-0">
                <span className="text-slate-300">·</span>
                <span className="font-normal text-slate-600">Status:</span>
                <span
                  className={`font-normal ${
                    hr.status === "Active"
                      ? "text-emerald-600"
                      : "text-slate-500"
                  }`}
                >
                  {hr.status}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-slate-500 pt-3 sm:pt-0">
                <span className="text-slate-300">·</span>
                <span className="font-normal text-slate-600">Portal expiry:</span>
                <span className="text-slate-700 font-mono">
                  {hr.portalExpiry || "2026-12-31"}
                </span>
              </div>
            </div>

            {/* Jobs posted by HR Section */}
            <div>
              <h4 className="text-sm font-semibold text-slate-800 tracking-tight mb-3">
                Jobs posted by {hr.name}
              </h4>

              <div className="rounded-xl border border-slate-200/80 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-200 text-[10px] uppercase font-medium text-slate-500 tracking-wider">
                        <th className="py-3 px-3.5">JOB ID</th>
                        <th className="py-3 px-3.5">JOB TITLE</th>
                        <th className="py-3 px-3.5">COMPANY NAME</th>
                        <th className="py-3 px-3.5">CATEGORY</th>
                        <th className="py-3 px-3.5">APPLICATIONS RECEIVED</th>
                        <th className="py-3 px-3.5">INTERVIEW COMPLETED</th>
                        <th className="py-3 px-3.5">PENDING INTERVIEW</th>
                        <th className="py-3 px-3.5">JOB STATUS</th>
                        <th className="py-3 px-3.5 text-right">ACTION</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs text-slate-600">
                      {postedJobs.length === 0 ? (
                        <tr>
                          <td
                            colSpan={9}
                            className="py-6 text-center text-slate-400 font-normal"
                          >
                            No jobs currently posted by this HR.
                          </td>
                        </tr>
                      ) : (
                        postedJobs.map((job) => (
                          <tr
                            key={job.jobId}
                            className="hover:bg-slate-50/60 transition-colors"
                          >
                            <td className="py-3.5 px-3.5 font-medium text-slate-700 whitespace-nowrap">
                              {job.jobId}
                            </td>
                            <td className="py-3.5 px-3.5 font-normal text-slate-700 whitespace-nowrap">
                              {job.jobTitle}
                            </td>
                            <td className="py-3.5 px-3.5 text-slate-500 font-normal whitespace-nowrap">
                              {job.companyName}
                            </td>
                            <td className="py-3.5 px-3.5 text-slate-500 font-normal whitespace-nowrap">
                              {job.category}
                            </td>
                            <td className="py-3.5 px-3.5 font-normal text-slate-600">
                              {job.applicationsReceived}
                            </td>
                            <td className="py-3.5 px-3.5 font-normal text-slate-600">
                              {job.interviewCompleted}
                            </td>
                            <td className="py-3.5 px-3.5 font-normal text-slate-600">
                              {job.pendingInterview}
                            </td>
                            <td className="py-3.5 px-3.5 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-normal ${
                                  job.jobStatus === "Active"
                                    ? "bg-emerald-50 text-emerald-600 border border-emerald-200/80"
                                    : "bg-slate-100 text-slate-500 border border-slate-200"
                                }`}
                              >
                                {job.jobStatus}
                              </span>
                            </td>
                            <td className="py-3.5 px-3.5 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => handleOpenJob(job)}
                                className="px-3 py-1 rounded-lg text-xs font-normal text-[#005DF6] hover:bg-blue-50 transition-colors cursor-pointer"
                              >
                                View
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sub-modal: Job Details */}
      <JobDetailsModal
        job={selectedJob}
        isOpen={isJobModalOpen}
        onClose={handleCloseJob}
      />
    </>
  );
});

export default ViewHrModal;
