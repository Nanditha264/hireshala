import React from "react";
import {
  X,
  CheckCircle,
  Clock,
  Briefcase,
  Users,
  FileText,
  ExternalLink,
  ShieldCheck,
  Building2,
  TrendingUp,
  Hash,
} from "lucide-react";
import Modal from "../../../../components/Common_ui/Modal/Modal";
import CompanyLogo from "./CompanyLogos";

const getSafeWebsiteUrl = (website) => {
  if (!website) return "#";

  const normalized = website.includes("://") ? website : `https://${website}`;

  try {
    const parsed = new URL(normalized);
    return parsed.protocol === "http:" || parsed.protocol === "https:"
      ? parsed.toString()
      : "#";
  } catch {
    return "#";
  }
};

export default function ViewCompanyModal({
  isOpen,
  onClose,
  company,
  onSetStatus,
}) {
  if (!company) return null;

  const webUrl = getSafeWebsiteUrl(company.website);

  const renderStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "verified":
        return (
          <span className="bg-[#DCFCE7] text-[#16A34A] border border-green-200 text-xs px-2.5 py-0.5 rounded-md font-medium inline-flex items-center gap-1 align-middle">
            <CheckCircle className="w-3.5 h-3.5" /> Verified
          </span>
        );
      case "on hold":
        return (
          <span className="bg-[#F3E8FF] text-[#9333EA] border border-purple-200 text-xs px-2.5 py-0.5 rounded-md font-medium inline-flex items-center gap-1 align-middle">
            ⏸ On Hold
          </span>
        );
      default:
        return (
          <span className="bg-[#FFFBEB] text-[#D97706] border border-amber-200 text-xs px-2.5 py-0.5 rounded-md font-medium inline-flex items-center gap-1 align-middle">
            <Clock className="w-3.5 h-3.5" /> Pending
          </span>
        );
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
      <div className="p-6 space-y-4 font-['Inter']">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <h3 className="text-lg font-bold text-gray-900 align-middle">Table Details</h3>
            {renderStatusBadge(company.status)}
          </div>
          <button
            onClick={onClose}
            type="button"
            className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hero Card */}
        <div className="bg-[#F0F5FF] border border-blue-100/60 rounded-xl p-4 flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-white shadow-2xs flex items-center justify-center p-1.5 shrink-0 border border-gray-100">
            <CompanyLogo logoType={company.logoType} name={company.name} />
          </div>
          <div>
            <div className="font-bold text-gray-900 text-[16px] leading-[22px] align-middle">
              {company.name}
            </div>
            <a
              href={webUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[13px] text-[#2563EB] hover:underline inline-flex items-center gap-1 mt-0.5 font-medium leading-[18px] align-middle"
            >
              {company.website}
              <ExternalLink className="w-3.5 h-3.5 text-[#2563EB]" />
            </a>
          </div>
        </div>

        {/* Detail List Rows with exact Inter 500, 14px, 21px line-height */}
        <div className="space-y-0 text-[14px] leading-[21px] tracking-normal divide-y divide-gray-100 pt-1">
          {/* S.No */}
          <div className="py-2.5 flex items-center justify-between align-middle">
            <span className="font-medium text-gray-500 flex items-center gap-2 align-middle">
              <Hash className="w-4 h-4 text-gray-400" /> S.No
            </span>
            <span className="font-medium text-gray-900 align-middle">{company.id}</span>
          </div>

          {/* Company */}
          <div className="py-2.5 flex items-center justify-between align-middle">
            <span className="font-medium text-gray-500 flex items-center gap-2 align-middle">
              <Building2 className="w-4 h-4 text-gray-400" /> Company
            </span>
            <div className="text-right align-middle">
              <div className="font-medium text-gray-900 align-middle">{company.name}</div>
              <a
                href={webUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[12px] text-[#2563EB] hover:underline inline-flex items-center gap-0.5 align-middle"
              >
                {company.website}
                <ExternalLink className="w-3 h-3 text-[#2563EB]" />
              </a>
            </div>
          </div>

          {/* Industry */}
          <div className="py-2.5 flex items-center justify-between align-middle">
            <span className="font-medium text-gray-500 flex items-center gap-2 align-middle">
              <Briefcase className="w-4 h-4 text-gray-400" /> Industry
            </span>
            <span className="font-medium text-gray-900 align-middle">{company.industry}</span>
          </div>

          {/* Recruiters */}
          <div className="py-2.5 flex items-center justify-between align-middle">
            <span className="font-medium text-gray-500 flex items-center gap-2 align-middle">
              <Users className="w-4 h-4 text-gray-400" /> Recruiters
            </span>
            <span className="font-medium text-gray-900 align-middle">{company.recruiters}</span>
          </div>

          {/* Active Jobs */}
          <div className="py-2.5 flex items-center justify-between align-middle">
            <span className="font-medium text-gray-500 flex items-center gap-2 align-middle">
              <TrendingUp className="w-4 h-4 text-gray-400" /> Active Jobs
            </span>
            <span className="font-medium text-gray-900 align-middle">{company.activeJobs}</span>
          </div>

          {/* Applications */}
          <div className="py-2.5 flex items-center justify-between align-middle">
            <span className="font-medium text-gray-500 flex items-center gap-2 align-middle">
              <FileText className="w-4 h-4 text-gray-400" /> Applications
            </span>
            <span className="font-medium text-gray-900 align-middle">{company.applications}</span>
          </div>

          {/* Verification Status */}
          <div className="py-2.5 flex items-center justify-between align-middle">
            <span className="font-medium text-gray-500 flex items-center gap-2 align-middle">
              <ShieldCheck className="w-4 h-4 text-gray-400" /> Verification Status
            </span>
            {renderStatusBadge(company.status)}
          </div>

          {/* Last Activity */}
          <div className="py-2.5 flex items-center justify-between align-middle">
            <span className="font-medium text-gray-500 flex items-center gap-2 align-middle">
              <Clock className="w-4 h-4 text-gray-400" /> Last Activity
            </span>
            <span className="font-medium text-gray-900 flex items-center gap-1.5 align-middle">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              {company.lastActivity || "Today"}
            </span>
          </div>
        </div>

        {/* Action Status Switcher */}
        <div className="grid grid-cols-3 gap-3 pt-3 border-t border-gray-100 font-medium text-[14px] leading-[21px]">
          <button
            type="button"
            onClick={() => onSetStatus(company.id, "Pending")}
            className={`py-2.5 px-3 rounded-lg font-medium text-[14px] leading-[21px] transition text-center align-middle ${
              company.status === "Pending"
                ? "bg-[#FFFBEB] text-[#D97706] border border-amber-300 shadow-2xs font-semibold"
                : "bg-[#FFFBEB]/50 text-[#D97706] hover:bg-[#FFFBEB]"
            }`}
          >
            Pending
          </button>

          <button
            type="button"
            onClick={() => onSetStatus(company.id, "Verified")}
            className={`py-2.5 px-3 rounded-lg font-medium text-[14px] leading-[21px] transition text-center align-middle ${
              company.status === "Verified"
                ? "bg-[#DCFCE7] text-[#16A34A] border border-green-300 shadow-2xs font-semibold"
                : "bg-[#DCFCE7]/50 text-[#16A34A] hover:bg-[#DCFCE7]"
            }`}
          >
            Verified
          </button>

          <button
            type="button"
            onClick={() => onSetStatus(company.id, "On Hold")}
            className={`py-2.5 px-3 rounded-lg font-medium text-[14px] leading-[21px] transition text-center align-middle ${
              company.status === "On Hold"
                ? "bg-[#F3E8FF] text-[#9333EA] border border-purple-300 shadow-2xs font-semibold"
                : "bg-[#F3E8FF]/50 text-[#9333EA] hover:bg-[#F3E8FF]"
            }`}
          >
            On Hold
          </button>
        </div>
      </div>
    </Modal>
  );
}
