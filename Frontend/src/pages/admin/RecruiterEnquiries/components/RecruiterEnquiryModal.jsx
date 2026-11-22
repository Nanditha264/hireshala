import { memo } from "react";
import { X, Mail, Phone, Building, Briefcase, Calendar, Tag, CheckCircle2, Clock } from "lucide-react";

const RecruiterEnquiryModal = ({ isOpen, onClose, enquiry, onToggleStatus }) => {
  if (!isOpen || !enquiry) return null;

  const isPending = enquiry.status === "Pending";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-900">
                {enquiry.uniqueId}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                  isPending
                    ? "bg-amber-50 text-amber-700 border-amber-200/80"
                    : "bg-emerald-50 text-emerald-700 border-emerald-200/80"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isPending ? "bg-amber-500" : "bg-emerald-500"
                  }`}
                />
                {enquiry.status}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Enquiry Details & Management
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="px-6 py-5 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Recruiter & Company Summary */}
          <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-900">
                {enquiry.recruiterName}
              </h4>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-white border border-slate-200 px-2 py-0.5 rounded-md">
                <Briefcase className="w-3 h-3 text-slate-400" />
                {enquiry.designation || "Recruiter"}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Building className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="font-medium text-slate-800">{enquiry.companyName}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 border-t border-slate-200/50">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <a
                  href={`mailto:${enquiry.email}`}
                  className="hover:text-blue-600 transition truncate"
                >
                  {enquiry.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <a
                  href={`tel:${enquiry.mobile}`}
                  className="hover:text-blue-600 transition truncate"
                >
                  {enquiry.mobile}
                </a>
              </div>
            </div>
          </div>

          {/* Meta Information */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl border border-slate-200/80 bg-white">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 mb-0.5">
                <Tag className="w-3.5 h-3.5 text-slate-400" />
                <span>Category</span>
              </div>
              <p className="text-xs font-semibold text-slate-800">
                {enquiry.category}
              </p>
            </div>

            <div className="p-3 rounded-xl border border-slate-200/80 bg-white">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 mb-0.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Enquiry Date</span>
              </div>
              <p className="text-xs font-semibold text-slate-800">
                {enquiry.enquiryDate}
              </p>
            </div>
          </div>

          {/* Subject & Query */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">
              Subject
            </label>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium text-slate-800">
              {enquiry.subject}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">
              Enquiry Message / Description
            </label>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed min-h-[90px]">
              {enquiry.message || "No additional message provided."}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-3.5 border-t border-slate-100 bg-slate-50/50">
          <button
            type="button"
            onClick={() => onToggleStatus(enquiry.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
              isPending
                ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                : "bg-amber-600 hover:bg-amber-700 text-white"
            }`}
          >
            {isPending ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Mark as Resolved</span>
              </>
            ) : (
              <>
                <Clock className="w-3.5 h-3.5" />
                <span>Mark as Pending</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-medium transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default memo(RecruiterEnquiryModal);

