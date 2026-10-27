import React from "react";
import {
  X,
  Building2,
  Mail,
  Phone,
  Globe,
  MapPin,
  Calendar,
  Briefcase,
  Users,
  DollarSign,
  Clock,
} from "lucide-react";

export default function CompanyDetailModal({ isOpen, onClose, enquiry }) {
  if (!isOpen || !enquiry) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="fixed inset-0 cursor-default" onClick={onClose} />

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
                  {enquiry.companyName}
                </h3>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-200">
                  {enquiry.hiringType}
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                {enquiry.jobLocation}, {enquiry.country} • Submitted {enquiry.enquiryDate}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* QUICK METRICS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-100">
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Job Role
              </span>
              <span className="text-xs font-bold text-[#0F172A] mt-0.5 block">
                {enquiry.jobRole}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                No. of Openings
              </span>
              <span className="text-xs font-bold text-[#0F172A] mt-0.5 block">
                {enquiry.openings} Positions
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Experience
              </span>
              <span className="text-xs font-semibold text-[#0F172A] mt-0.5 block">
                {enquiry.experienceRequired}
              </span>
            </div>
            <div>
              <span className="text-[11px] text-slate-500 font-medium block">
                Salary / Stipend
              </span>
              <span className="text-xs font-bold text-[#059669] mt-0.5 block">
                {enquiry.salaryRange}
              </span>
            </div>
          </div>

          {/* CONTACT & COMPANY INFO */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Contact Person */}
            <div className="p-4 rounded-xl border border-slate-100 space-y-2.5 bg-white">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Contact Person Details
              </h4>
              <div className="text-xs font-bold text-[#0F172A]">
                {enquiry.contactPerson}
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <Mail size={14} className="text-[#2563EB] shrink-0" />
                <a
                  href={`mailto:${enquiry.workEmail}`}
                  className="font-medium text-[#2563EB] hover:underline"
                >
                  {enquiry.workEmail}
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <Phone size={14} className="text-[#2563EB] shrink-0" />
                <span className="font-medium text-slate-800">
                  {enquiry.mobileNo}
                </span>
              </div>
            </div>

            {/* Company Info */}
            <div className="p-4 rounded-xl border border-slate-100 space-y-2.5 bg-white">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Company Information
              </h4>
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <Globe size={14} className="text-[#2563EB] shrink-0" />
                <a
                  href={
                    enquiry.companyWebsite?.startsWith("http")
                      ? enquiry.companyWebsite
                      : `https://${enquiry.companyWebsite}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#2563EB] hover:underline"
                >
                  {enquiry.companyWebsite}
                </a>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <MapPin size={14} className="text-slate-400 shrink-0 mt-0.5" />
                <span className="text-slate-600">
                  {enquiry.companyAddress}, {enquiry.jobLocation},{" "}
                  {enquiry.country}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <Clock size={14} className="text-[#EA580C] shrink-0" />
                <span className="text-slate-600">
                  Timeline: <strong>{enquiry.timeline}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* NOTES / REMARKS */}
          {enquiry.notes && (
            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/60">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                Hiring Requirements & Notes
              </h4>
              <p className="text-xs text-slate-700 leading-relaxed">
                {enquiry.notes}
              </p>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
