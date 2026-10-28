import React from "react";
import { X, Building2, Globe, User, MapPin, Briefcase, CheckCircle2 } from "lucide-react";

export default function CompanyDetailsViewModal({ isOpen, onClose, company }) {
  if (!isOpen || !company) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="fixed inset-0 cursor-default" onClick={onClose} />

      <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#165DF5]/10 text-[#165DF5] flex items-center justify-center font-bold text-base border border-[#165DF5]/20">
              {company.companyIcon ? (
                <img
                  src={company.companyIcon}
                  alt={company.companyName}
                  className="w-6 h-6 object-contain"
                />
              ) : (
                <Building2 size={20} />
              )}
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0F172A]">
                {company.companyName}
              </h3>
              <p className="text-xs text-slate-500">
                {company.companyType || "Company Details"}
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
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3.5 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div>
              <span className="text-[11px] font-semibold text-slate-400 block uppercase">
                Website
              </span>
              <a
                href={company.companyWebsite || company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-600 hover:underline font-medium break-all"
              >
                {company.companyWebsite || company.website || "N/A"}
              </a>
            </div>

            <div>
              <span className="text-[11px] font-semibold text-slate-400 block uppercase">
                Company Type
              </span>
              <span className="text-xs font-bold text-slate-800">
                {company.companyType || "Enterprise"}
              </span>
            </div>

            {company.recruiterName && (
              <div>
                <span className="text-[11px] font-semibold text-slate-400 block uppercase">
                  Recruiter Contact
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {company.recruiterName}
                </span>
              </div>
            )}

            {company.workEmail && (
              <div>
                <span className="text-[11px] font-semibold text-slate-400 block uppercase">
                  Work Email
                </span>
                <span className="text-xs font-semibold text-slate-800">
                  {company.workEmail}
                </span>
              </div>
            )}

            {company.location && (
              <div className="col-span-2">
                <span className="text-[11px] font-semibold text-slate-400 block uppercase">
                  Location
                </span>
                <span className="text-xs font-medium text-slate-700">
                  {company.location}
                </span>
              </div>
            )}
          </div>

          {/* METRICS */}
          {company.totalRecruiters !== undefined && (
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-3 text-center">
                <span className="text-[11px] text-blue-600 font-medium block">
                  Recruiters
                </span>
                <span className="text-base font-bold text-blue-900">
                  {company.totalRecruiters}
                </span>
              </div>
              <div className="bg-purple-50/60 border border-purple-100 rounded-xl p-3 text-center">
                <span className="text-[11px] text-purple-600 font-medium block">
                  Total Posts
                </span>
                <span className="text-base font-bold text-purple-900">
                  {company.totalPost}
                </span>
              </div>
              <div className="bg-emerald-50/60 border border-emerald-100 rounded-xl p-3 text-center">
                <span className="text-[11px] text-emerald-600 font-medium block">
                  Selections
                </span>
                <span className="text-base font-bold text-emerald-700">
                  {company.totalSelections}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div className="px-6 py-3.5 bg-[#F8FAFC] border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
