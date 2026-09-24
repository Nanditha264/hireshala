import { X, User, FileText } from "lucide-react";

const getStatusColor = (status) => {
  switch (status) {
    case "Pending":
      return "text-[#EA580C]";
    case "Resolved":
    case "Completed":
      return "text-[#16A34A]";
    case "Rejected":
      return "text-[#DC2626]";
    case "Running":
    case "Running Internship":
      return "text-[#2563EB]";
    default:
      return "text-gray-600";
  }
};

const DEFAULT_STATUS_OPTIONS = [
  { label: "Pending", value: "Pending", bg: "bg-[#FFF7ED]", border: "border-[#FDBA74]", text: "text-[#EA580C]" },
  { label: "Completed", value: "Completed", bg: "bg-[#ECFDF5]", border: "border-[#86EFAC]", text: "text-[#16A34A]" },
  { label: "Running", value: "Running", bg: "bg-[#EFF6FF]", border: "border-[#93C5FD]", text: "text-[#2563EB]" },
];

export default function ViewProfileModal({
  isOpen,
  onClose,
  enquiry,
  enrollment,
  onUpdateStatus,
  title,
  statusOptions = DEFAULT_STATUS_OPTIONS,
}) {
  const item = enquiry || enrollment;
  if (!isOpen || !item) return null;

  const selectedStatus = item.status || "";
  const modalTitle = title || (enquiry ? "Enquiry Details" : "Candidate Details");

  const handleStatusChange = (newStatus) => {
    if (onUpdateStatus) {
      onUpdateStatus(item.id, newStatus);
    }
  };

  const getWordCount = (text) => {
    if (!text) return 0;
    return text.trim().split(/\s+/).filter(Boolean).length;
  };

  const descriptionText =
    item.requirement ||
    "I want guidance on skills, projects, internships, and career planning.";

  const phoneValue = item.whatsapp || item.phone || "N/A";

  const STATUS_STYLE_MAP = {
    Pending: { bg: "bg-[#FFF7ED]", border: "border-[#FDBA74]", text: "text-[#EA580C]" },
    Completed: { bg: "bg-[#ECFDF5]", border: "border-[#86EFAC]", text: "text-[#16A34A]" },
    Resolved: { bg: "bg-[#ECFDF5]", border: "border-[#86EFAC]", text: "text-[#16A34A]" },
    Running: { bg: "bg-[#EFF6FF]", border: "border-[#93C5FD]", text: "text-[#2563EB]" },
    "Running Internship": { bg: "bg-[#EFF6FF]", border: "border-[#93C5FD]", text: "text-[#2563EB]" },
    Rejected: { bg: "bg-[#FEF2F2]", border: "border-[#FCA5A5]", text: "text-[#DC2626]" },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close modal backdrop"
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity animate-in fade-in duration-200 border-0 w-full h-full cursor-default"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-white rounded-[24px] shadow-2xl overflow-hidden z-10 animate-in zoom-in-95 duration-200 p-6 sm:p-7 font-['Inter'] flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 shrink-0">
          <h3 className="text-lg font-bold text-[#1E293B]">{modalTitle}</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-gray-200 text-gray-400 hover:text-gray-600 flex items-center justify-center transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="py-4 space-y-4 overflow-y-auto flex-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pr-1">
          {/* User Header Profile Badge Box */}
          <div className="bg-[#EFF4FB] rounded-[16px] p-4 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-[12px] bg-[#002068] flex items-center justify-center text-white shrink-0 shadow-2xs">
              <User className="w-6 h-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-[15px] text-[#1E293B]">
                  {item.name}
                </span>
                <span className="text-gray-400 text-xs">•</span>
                <span className={`text-xs font-semibold ${getStatusColor(selectedStatus)}`}>
                  {selectedStatus}
                </span>
              </div>
              <p className="text-xs text-[#64748B] font-normal truncate mt-0.5">
                {item.email}
              </p>
            </div>
          </div>

          {/* Details Form Card Container */}
          <div className="bg-[#F8FAFC] rounded-[16px] p-4 sm:p-5 border border-gray-100 space-y-3.5">
            {/* Name Row */}
            <div className="flex items-center pb-3 border-b border-gray-200/60">
              <span className="text-xs text-[#94A3B8] font-normal w-24 sm:w-28 shrink-0">
                Name
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#1E293B]">
                {item.name}
              </span>
            </div>

            {/* Email Row */}
            <div className="flex items-center pb-3 border-b border-gray-200/60">
              <span className="text-xs text-[#94A3B8] font-normal w-24 sm:w-28 shrink-0">
                Email
              </span>
              <span className="text-xs sm:text-sm font-normal text-[#1E293B] truncate">
                {item.email}
              </span>
            </div>

            {/* Mobile No. Row */}
            <div className="flex items-center pb-3 border-b border-gray-200/60">
              <span className="text-xs text-[#94A3B8] font-normal w-24 sm:w-28 shrink-0">
                Mobile No.
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#1E293B]">
                {phoneValue}
              </span>
            </div>

            {item.timeCycle && (
              <div className="flex items-center pb-3 border-b border-gray-200/60">
                <span className="text-xs text-[#94A3B8] font-normal w-24 sm:w-28 shrink-0">
                  Time Cycle
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#1E293B]">
                  {item.timeCycle}
                </span>
              </div>
            )}

            {/* Description Box */}
            <div className="pt-1">
              <span className="text-xs text-[#94A3B8] font-normal block mb-2">
                Description
              </span>
              <div className="bg-white rounded-xl border border-gray-200/80 p-3 flex flex-col justify-between gap-2 shadow-2xs">
                <div className="flex items-start gap-2 text-xs text-[#334155] leading-relaxed">
                  <FileText className="w-4 h-4 text-[#94A3B8] shrink-0 mt-0.5" />
                  <span>{descriptionText}</span>
                </div>
                <span className="text-[10px] text-[#94A3B8] font-medium text-right block pt-1">
                  {getWordCount(descriptionText)} / 500 WORDS
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Status Buttons */}
        <div className="pt-3 border-t border-gray-100 shrink-0">
          <div className={`grid gap-3 ${statusOptions.length === 3 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4"}`}>
            {statusOptions.map((opt) => {
              const optionValue = typeof opt === "string" ? opt : opt.value;
              const optionLabel = typeof opt === "string" ? opt : opt.label;

              const fallback = STATUS_STYLE_MAP[optionValue] || { bg: "bg-gray-100", border: "border-gray-300", text: "text-gray-700" };

              const bgClass = (typeof opt === "object" && opt.bg) ? opt.bg : fallback.bg;
              const borderClass = (typeof opt === "object" && opt.border) ? opt.border : fallback.border;
              const textClass = (typeof opt === "object" && opt.text) ? opt.text : fallback.text;

              const isSelected = selectedStatus === optionValue;

              return (
                <button
                  key={optionValue}
                  type="button"
                  onClick={() => handleStatusChange(optionValue)}
                  className={`py-3 px-2 rounded-[12px] text-xs sm:text-sm font-bold transition-all flex items-center justify-center cursor-pointer border ${
                    isSelected
                      ? `${bgClass} ${borderClass} ${textClass} opacity-100 shadow-2xs ring-1 ring-current/20 scale-[1.02]`
                      : `${bgClass} border-transparent ${textClass} opacity-65 hover:opacity-100 hover:${borderClass}`
                  }`}
                >
                  {optionLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
