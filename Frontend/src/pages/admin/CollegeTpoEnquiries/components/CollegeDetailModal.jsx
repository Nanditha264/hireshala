import { useState } from "react";
import {
  X,
  Mail,
  Phone,
  MapPin,
  Building2,
  User,
  Tag,
  CheckCircle2,
} from "lucide-react";

export default function CollegeDetailModal({
  isOpen,
  onClose,
  enquiry,
  onUpdateStatus,
}) {
  const [prevEnquiryKey, setPrevEnquiryKey] = useState(null);
  const [currentStatus, setCurrentStatus] = useState(enquiry?.status || "");
  const [internalNotes, setInternalNotes] = useState(enquiry?.notes || "");
  const [savedSuccess, setSavedSuccess] = useState(false);

  const enquiryKey = enquiry ? `${enquiry.id}-${enquiry.status}-${enquiry.notes || ""}` : null;
  if (enquiryKey && enquiryKey !== prevEnquiryKey) {
    setPrevEnquiryKey(enquiryKey);
    setCurrentStatus(enquiry.status || "");
    setInternalNotes(enquiry.notes || "");
    setSavedSuccess(false);
  }

  if (!isOpen || !enquiry) return null;

  const handleStatusChange = (newStatus) => {
    setCurrentStatus(newStatus);
  };

  const handleSave = () => {
    if (onUpdateStatus) {
      onUpdateStatus(enquiry.id, currentStatus, internalNotes);
    }
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 600);
  };

  const getStatusBadge = (st) => {
    switch (st) {
      case "New":
        return "bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]";
      case "In Progress":
        return "bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A]";
      case "Contacted":
        return "bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]";
      default:
        return "bg-slate-100 text-slate-600 border border-slate-200";
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#0a1223]/55 p-4 overflow-y-auto"
      style={{
        background: "rgba(8, 14, 30, 0.6)",
        backdropFilter: "blur(4px)",
        WebKitBackdropFilter: "blur(4px)",
      }}>
      {/* Backdrop */}
      <button
        type="button"
        className="ce-backdrop cursor-default"
        tabIndex={-1}
        onClick={onClose}
        aria-label="Close modal"
      />

      {/* Modal Dialog */}
      <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center font-bold text-base border border-[#BFDBFE]">
              <Building2 size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-[#0F172A]">
                  {enquiry.collegeName}
                </h3>
                <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-slate-200/70 text-slate-700 font-semibold">
                  {enquiry.id}
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                {enquiry.city}, {enquiry.state}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* QUICK STATS STRIP */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-100">
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Placement Pool
              </span>
              <span className="text-sm font-bold text-[#0F172A] mt-0.5 block">
                {enquiry.placementStrength} Students
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Internship Pool
              </span>
              <span className="text-sm font-bold text-[#0F172A] mt-0.5 block">
                {enquiry.internshipStrength} Students
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Submitted Date
              </span>
              <span className="text-sm font-semibold text-[#0F172A] mt-0.5 block">
                {enquiry.submittedDate}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Status
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold mt-1 ${getStatusBadge(
                  currentStatus
                )}`}
              >
                {currentStatus}
              </span>
            </div>
          </div>

          {/* CONTACT DETAILS CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* College Contact Info */}
            <div className="p-4 rounded-xl border border-slate-100 space-y-2.5 bg-white">
              <h4 className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-1.5">
                <Building2 size={13} className="text-[#2563EB]" />
                Institution Details
              </h4>
              <div className="flex items-center gap-2.5 text-xs text-slate-700">
                <Mail size={15} className="text-[#2563EB] shrink-0" />
                <a
                  href={`mailto:${enquiry.collegeEmail}`}
                  className="font-medium text-[#2563EB] hover:underline"
                >
                  {enquiry.collegeEmail}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-700">
                <Phone size={15} className="text-[#2563EB] shrink-0" />
                <a
                  href={`tel:${enquiry.collegeContact}`}
                  className="font-medium text-[#2563EB] hover:underline"
                >
                  {enquiry.collegeContact}
                </a>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-700 pt-1">
                <MapPin size={15} className="text-slate-400 shrink-0 mt-0.5" />
                <span className="text-slate-600">
                  {enquiry.address || `${enquiry.city}, ${enquiry.state}`}
                </span>
              </div>
            </div>

            {/* TPO Contact Info */}
            <div className="p-4 rounded-xl border border-slate-100 space-y-2.5 bg-white">
              <h4 className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-1.5">
                <User size={13} className="text-[#2563EB]" />
                TPO / Placement Head
              </h4>
              <div className="text-xs font-bold text-[#0F172A] pb-1">
                {enquiry.tpoName}
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-700">
                <Mail size={15} className="text-[#2563EB] shrink-0" />
                <a
                  href={`mailto:${enquiry.tpoEmail}`}
                  className="font-medium text-[#2563EB] hover:underline"
                >
                  {enquiry.tpoEmail}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-700">
                <Phone size={15} className="text-[#2563EB] shrink-0" />
                <a
                  href={`tel:${enquiry.tpoContact}`}
                  className="font-medium text-[#2563EB] hover:underline"
                >
                  {enquiry.tpoContact}
                </a>
              </div>
            </div>
          </div>

          {/* REQUIREMENTS TAGS */}
          <div className="p-4 rounded-xl border border-slate-100 bg-white">
            <h4 className="text-xs font-semibold text-slate-500 mb-2.5 flex items-center gap-1.5">
              <Tag size={13} className="text-[#2563EB]" />
              Partnership Requirements
            </h4>
            <div className="flex flex-wrap gap-2">
              {enquiry.requirements.map((req) => (
                <span
                  key={req}
                  className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200/60"
                >
                  {req}
                </span>
              ))}
            </div>
          </div>

          {/* STATUS ACTION BUTTONS */}
          <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/60">
            <h4 className="text-xs font-semibold text-slate-600 mb-2">
              Update Enquiry Status
            </h4>
            <div className="flex items-center gap-2 pt-1 flex-wrap">
              <button
                type="button"
                onClick={() => handleStatusChange("New")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  currentStatus === "New"
                    ? "bg-[#2563EB] text-white shadow-xs"
                    : "border border-slate-200 text-slate-600 bg-white hover:bg-slate-50"
                }`}
              >
                Mark as New
              </button>
              <button
                type="button"
                onClick={() => handleStatusChange("In Progress")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  currentStatus === "In Progress"
                    ? "bg-[#D97706] text-white shadow-xs"
                    : "border border-slate-200 text-slate-600 bg-white hover:bg-slate-50"
                }`}
              >
                Mark as In Progress
              </button>
              <button
                type="button"
                onClick={() => handleStatusChange("Contacted")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  currentStatus === "Contacted"
                    ? "bg-[#059669] text-white shadow-xs"
                    : "border border-slate-200 text-slate-600 bg-white hover:bg-slate-50"
                }`}
              >
                Mark as Contacted
              </button>
            </div>
          </div>

          {/* INTERNAL NOTES */}
          <div>
            <label htmlFor="internal-team-notes" className="text-xs font-semibold text-slate-700 block mb-1">
              Internal Team Notes
            </label>
            <textarea
              id="internal-team-notes"
              value={internalNotes}
              onChange={(e) => setInternalNotes(e.target.value)}
              placeholder="Add follow-up notes, discussion summary, or next actions..."
              rows={3}
              className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] resize-none"
            />
          </div>
        </div>

        {/* FOOTER */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <div className="text-xs text-slate-500">
            {savedSuccess && (
              <span className="inline-flex items-center gap-1.5 text-emerald-600 font-semibold">
                <CheckCircle2 size={14} /> Saved successfully!
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/60 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors shadow-xs cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
