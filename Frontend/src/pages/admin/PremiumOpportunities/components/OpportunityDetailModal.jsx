import { memo } from "react";
import { X, ExternalLink } from "lucide-react";

const OpportunityDetailModal = ({ isOpen, onClose, opportunity }) => {
  if (!isOpen || !opportunity) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto font-['Inter',sans-serif]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden my-6 max-h-[92vh] flex flex-col animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 sm:py-5 border-b border-slate-100 flex items-start justify-between bg-white shrink-0">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight">
              {opportunity.profile} · {opportunity.jobId}
            </h2>
            <p className="text-xs text-[#64748B] mt-1">
              {opportunity.companyName || "Hireshala Partner"} · {opportunity.type}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-[#F8FAFC] hover:bg-slate-100 border border-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:text-[#0F172A] transition cursor-pointer shrink-0"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1 bg-white">
          {/* Section 1: Overview */}
          <div className="border border-[#E2E8F0] rounded-xl overflow-hidden bg-white shadow-2xs">
            <div className="bg-[#F8FAFC] px-5 py-3 border-b border-[#F1F5F9] font-bold text-xs text-[#0F172A]">
              1. Opportunity Details
            </div>
            <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Job ID</label>
                <p className="text-xs font-bold text-[#2563EB]">{opportunity.jobId}</p>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Profile</label>
                <p className="text-xs font-bold text-[#0F172A]">{opportunity.profile}</p>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Opportunity Type</label>
                <p className="text-xs font-bold text-[#0F172A]">{opportunity.type}</p>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Status</label>
                <span className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                  opportunity.status === "Active"
                    ? "bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]"
                    : "bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]"
                }`}>
                  {opportunity.status}
                </span>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Posted Date</label>
                <p className="text-xs font-bold text-[#0F172A]">{opportunity.postedDate}</p>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Location</label>
                <p className="text-xs font-bold text-[#0F172A]">{opportunity.location || "Remote"}</p>
              </div>
              <div className="sm:col-span-3">
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Job Description</label>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {opportunity.description || "Premium verified role with dedicated recruiter support and fast-tracked interview rounds."}
                </p>
              </div>
            </div>
          </div>

          {/* Section 2: Recruiter Info */}
          <div className="border border-[#E2E8F0] rounded-xl overflow-hidden bg-white shadow-2xs">
            <div className="bg-[#F8FAFC] px-5 py-3 border-b border-[#F1F5F9] font-bold text-xs text-[#0F172A]">
              2. Recruiter Information
            </div>
            <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Recruiter Name</label>
                <p className="text-xs font-bold text-[#0F172A]">{opportunity.recruiterName}</p>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Recruiter ID</label>
                <p className="text-xs font-bold text-[#0F172A]">{opportunity.recruiterId}</p>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Mobile Number</label>
                <p className="text-xs font-bold text-[#0F172A]">{opportunity.mobile}</p>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-medium text-[#64748B] mb-1">Email ID</label>
                <p className="text-xs font-bold text-[#0F172A] break-all">{opportunity.email}</p>
              </div>
            </div>
          </div>

          {/* Section 3: Applications & Interviews Pipeline */}
          <div className="border border-[#E2E8F0] rounded-xl overflow-hidden bg-white shadow-2xs">
            <div className="bg-[#F8FAFC] px-5 py-3 border-b border-[#F1F5F9] font-bold text-xs text-[#0F172A]">
              3. Applications & Interview Activity
            </div>
            <div className="p-5 grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#F1F5F9] text-center">
                <label className="block text-[10px] font-medium text-[#64748B]">Total</label>
                <p className="text-base font-bold text-[#0F172A] mt-0.5">{opportunity.totalApplications}</p>
              </div>
              <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#F1F5F9] text-center">
                <label className="block text-[10px] font-medium text-[#64748B]">Today</label>
                <p className="text-base font-bold text-[#2563EB] mt-0.5">{opportunity.today}</p>
              </div>
              <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#F1F5F9] text-center">
                <label className="block text-[10px] font-medium text-[#64748B]">This Month</label>
                <p className="text-base font-bold text-[#0F172A] mt-0.5">{opportunity.thisMonth}</p>
              </div>
              <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#F1F5F9] text-center">
                <label className="block text-[10px] font-medium text-[#64748B]">Pending</label>
                <p className="text-base font-bold text-[#D97706] mt-0.5">{opportunity.pendingInterviews}</p>
              </div>
              <div className="bg-[#F8FAFC] p-3 rounded-lg border border-[#F1F5F9] text-center">
                <label className="block text-[10px] font-medium text-[#64748B]">Completed</label>
                <p className="text-base font-bold text-[#059669] mt-0.5">{opportunity.completedInterviews}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 border-t border-slate-100 flex items-center justify-end bg-white shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default memo(OpportunityDetailModal);

