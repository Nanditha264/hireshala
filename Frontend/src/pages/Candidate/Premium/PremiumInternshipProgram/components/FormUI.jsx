import React from "react";
import { ChevronDown, UploadCloud, Check, X, FileText } from "lucide-react";
import pdfIcon from "../../../../../assets/icons/pdficon.png";

// Flat replacements for the nested ternaries Sonar flagged
export const fieldBorder = (hasError, isLink) => {
  if (hasError) return "border-[#DC2626]";
  return isLink ? "border-[#E2E8F0]" : "border-[#CCCCCC]";
};

export const dropdownBorder = (hasError, isCompact) => {
  if (hasError) return "border-[#DC2626]";
  return isCompact ? "border-[#E2E8F0]" : "border-[#CCCCCC]";
};

export function TextField({ label, placeholder, type = "text", icon = null, className = "", error = "", disabled = false, required = false, ...props }) {
  const id = React.useId();
  const isLink = type === "link";
  const height = isLink ? "h-[42px]" : "h-[46px]";
  const borderClass = fieldBorder(error, isLink);
  const ringClass = error ? "focus:ring-red-500/30" : "focus:ring-[#2563EB]/30";
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      <label htmlFor={id} className="font-inter font-medium text-[14px] leading-5 text-[#0F172A]">{label}{required && <span className="text-[#DC2626]"> *</span>}</label>
      <div className="relative">
        <input id={id} type={isLink ? "text" : type} placeholder={placeholder} disabled={disabled} {...props}
          className={`w-full ${height} px-3 ${isLink ? "pr-10" : ""} py-2.5 rounded-lg border ${borderClass} ${disabled ? "bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed" : "bg-white text-[#6B7280]"} text-[14px] font-inter focus:outline-none focus:ring-2 ${ringClass}`} />
        {icon && <img src={icon} alt="" className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4" />}
      </div>
      {error && <p className="font-inter font-normal text-[12px] leading-4 text-[#DC2626]">{error}</p>}
    </div>
  );
}

export function SelectField({ label, placeholder, className = "" }) {
  const id = React.useId();
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      <label htmlFor={id} className="font-inter font-medium text-[14px] leading-5 text-[#0F172A]">{label}</label>
      <div className="relative">
        <select id={id} defaultValue="" className="w-full h-[46px] pl-3 pr-10 rounded-lg border border-[#CCCCCC] bg-white text-[14px] font-inter text-[#6B7280] appearance-none focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30">
          <option value="" disabled>{placeholder}</option>
        </select>
        <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] pointer-events-none" />
      </div>
    </div>
  );
}

export function Dropdown({ label, placeholder, options, headerLabel = "Select an option", isCompact = false, className = "", value = "", onChange, error, required = false }) {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  const wrapperRef = React.useRef(null);

  React.useEffect(() => {
    const onClickOutside = (e) => {
      if (!wrapperRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const btnBorder = dropdownBorder(error, isCompact);
  const btnClass = isCompact ? `h-[38px] text-[#475569] bg-[#F8FAFC] ${btnBorder}` : `h-[46px] text-[#6B7280] bg-white ${btnBorder}`;

  return (
    <div className={`flex flex-col  gap-1.5 ${isCompact ? "flex-1 min-w-0 sm:min-w-[130px]" : "w-full"} relative ${className}`} ref={wrapperRef}>
      {label && <label htmlFor={id} className={`font-inter font-${isCompact ? "semibold text-[12px]" : "medium text-[14px]"} leading-${isCompact ? "4" : "5"} text-[#0F172A]`}>{label}{required && <span className="text-[#DC2626]"> *</span>}</label>}
      <button id={id} type="button" onClick={() => setOpen(!open)}
        className={`w-full ${btnClass} pl-3 ${isCompact ? "pr-2.5" : "pr-3"} rounded-lg border flex items-center justify-between gap-2 text-left focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 transition-colors ${open ? "border-[#2563EB]" : ""}`}>
        <span className={`truncate ${!value ? "opacity-60" : ""}`}>{value || placeholder}</span>
        <ChevronDown size={isCompact ? 14 : 16} className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className={`absolute z-30 top-full left-0 mt-2 bg-white border border-[#334155] shadow-[0px_10px_30px_rgba(15,23,42,0.12)] overflow-hidden ${isCompact ? "w-[min(163px,80vw)] h-[250px] rounded-[14px]" : "w-[min(330px,90vw)] rounded-2xl"}`}>
         <div className={`w-full h-[47px] flex items-center gap-2 ${isCompact ? "px-3" : "px-4"} border-b border-[#334155]`}>
              <Check strokeWidth={2.5} style={{ width: 15, height: 15 }} className="shrink-0" color="rgba(138,147,168,1)" />
              <span className="font-inter font-normal text-[14px] leading-5 whitespace-nowrap text-[rgba(138,147,168,1)]">{headerLabel}</span>
          </div>
          <div className="flex flex-col w-full py-1 max-h-[234px] overflow-y-auto">
            {options.map((opt) => (
              <button key={opt} type="button" onClick={() => { onChange?.(opt); setOpen(false); }}
                className="w-full h-[40px] flex items-center gap-3 px-4 py-2.5 text-left font-inter font-normal text-[14px] leading-5 text-black hover:bg-[#F8FAFC]">
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}
      {error && <p className="font-inter font-normal text-[12px] leading-4 text-[#DC2626]">{error}</p>}
    </div>
  );
}

export function Checkbox({ children, checked, onChange, error }) {
  return (
    <label className="flex items-start gap-3 cursor-pointer">
      <input type="checkbox" checked={checked} onChange={onChange}
        className={`mt-0.5 w-4 h-4 rounded border ${error ? "border-[#DC2626]" : "border-[#C3CADB]"} accent-[#2563EB] shrink-0`} />
      <span className="font-inter font-normal text-[14px] leading-5 text-[#0F172A]">{children}</span>
    </label>
  );
}

export function StepCard({ stepNumber, title, badge, description, headerRight, children, panelSize = "base" }) {
  const panelSizes = { base: "lg:w-[383px]", program: "lg:w-[383px] h-auto lg:h-[311px]", consent: "lg:w-[383px] h-auto lg:h-[176px]" };
  return (
    <div className="w-full rounded-xl border border-[#E2E8F0] bg-white shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] flex flex-col lg:flex-row">
      <div className={`w-full ${panelSizes[panelSize]} shrink-0 border-b lg:border-b-0 lg:border-r border-[#E2E8F0] ${panelSize === "consent" ? "bg-[rgba(248,250,252,0.5)]" : "bg-[#F8FAFC]/50"} p-4 sm:p-6`}>
        <div className="flex items-start gap-4">
          <span className="hidden lg:flex w-8 h-8 mt-1 rounded-full bg-[#2563EB] items-center justify-center shrink-0 text-white text-[14px] font-medium">{stepNumber}</span>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap sm:flex-nowrap items-start sm:items-center justify-between gap-2 sm:gap-[25px] w-full">
              <h3 className="font-inter font-semibold text-[18px] leading-7 text-[#0F172A] min-w-0">{title}</h3>
              {badge && <span className="h-[28px] px-3 rounded-full bg-[#ECFDF5] flex items-center justify-center font-inter font-bold text-[10px] leading-7 tracking-[0.25px] uppercase text-[#059669] shrink-0 whitespace-nowrap">{badge}</span>}
            </div>
            <p className="mt-1 font-inter font-normal text-[14px] leading-[22.75px] text-[#64748B]">{description}</p>
          </div>
        </div>
      </div>
      <div className="flex-1 p-4 sm:p-6 flex flex-col gap-4 min-w-0">
        {headerRight && <div className="flex justify-end">{headerRight}</div>}
        {children}
      </div>
    </div>
  );
}

const ACCEPTED_RESUME_TYPES = ".pdf,.doc,.docx";
const ACCEPTED_RESUME_EXTS = new Set([".pdf", ".doc", ".docx"]);
const MAX_RESUME_SIZE_MB = 3;

export function ResumeUpload({ onFileSelect, initialResumeUrl }) {
  const inputRef = React.useRef(null);
  const [file, setFile] = React.useState(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [error, setError] = React.useState("");

  const formatSize = (bytes) => (bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(0)} KB` : `${(bytes / (1024 * 1024)).toFixed(2)} MB`);

  const validateAndSetFile = (selectedFile) => {
    if (!selectedFile) return;
    const ext = selectedFile.name.slice(selectedFile.name.lastIndexOf(".")).toLowerCase();
    if (!ACCEPTED_RESUME_EXTS.has(ext)) {
      setError("Unsupported file type. Please upload a PDF, DOC, or DOCX file.");
      setFile(null);
      if (onFileSelect) onFileSelect(null);
      return;
    }
    if (selectedFile.size > MAX_RESUME_SIZE_MB * 1024 * 1024) {
      setError(`File is too large. Maximum size is ${MAX_RESUME_SIZE_MB}MB.`);
      setFile(null);
      if (onFileSelect) onFileSelect(null);
      return;
    }
    setError("");
    setFile(selectedFile);
    if (onFileSelect) onFileSelect(selectedFile);
  };

  const handleInputChange = (e) => validateAndSetFile(e.target.files?.[0]);
  const handleDropzoneClick = () => inputRef.current?.click();
  const handleDrop = (e) => { e.preventDefault(); setIsDragging(false); validateAndSetFile(e.dataTransfer.files?.[0]); };
  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e) => { e.preventDefault(); setIsDragging(false); };
  const handleRemoveFile = (e) => { e.stopPropagation(); setFile(null); setError(""); if (inputRef.current) inputRef.current.value = ""; if (onFileSelect) onFileSelect(null); };

  return (
    <div className="mt-2 w-full rounded-3xl border border-[#C3C6D5] bg-white pt-4 px-4 sm:px-[30px] pb-6">
      <span className="font-inter font-semibold text-[15px] leading-7 text-[#171E21]">Resume / CV</span>
      <input ref={inputRef} type="file" accept={ACCEPTED_RESUME_TYPES} onChange={handleInputChange} className="hidden" />
      {!file ? (
        <button type="button" onClick={handleDropzoneClick}
          onDrop={handleDrop} onDragOver={handleDragOver} onDragLeave={handleDragLeave}
          className={`relative mt-2 w-full rounded-2xl border border-dashed cursor-pointer bg-[#E0E7F7]/[0.58] py-8 sm:py-10 px-4 sm:px-6 flex flex-col items-center text-center transition-colors ${isDragging ? "border-[#2563EB] bg-[#E0E7F7]" : "border-black/20"}`}>
          <div className="w-[62px] h-[62px] rounded-xl bg-[#DBE1FF] flex items-center justify-center">
            <UploadCloud size={32} className="text-[#19409A]" />
          </div>
          <p className="mt-3 font-['Hanken_Grotesk'] font-semibold text-[20px] leading-7 text-[#00205F]">Upload Resume</p>
          <p className="mt-2 max-w-[365px] font-inter font-normal text-[14px] leading-5 text-[#444652]">
            Drag and drop your file here, or click to{" "}
            <span className="font-inter underline decoration-solid decoration-[rgba(0,38,252,1)] underline-offset-2 text-[rgba(0,38,252,1)]">browse</span>{" "}your local computer.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {["PDF", "DOCX", "DOC"].map((type) => (
              <span key={type} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF8FF] border border-[#C4C6D4] font-inter font-bold text-[11px] leading-4 tracking-[0.55px] text-[#747683]">
                <img src={pdfIcon} alt={`${type} icon`} className="w-[12px] h-[12px]" />{type}
              </span>
            ))}
          </div>
          <p className="mt-4 font-['Hanken_Grotesk'] font-semibold text-[14px] leading-4 tracking-[0.24px] text-[#747683]">Maximum file size: {MAX_RESUME_SIZE_MB}MB</p>
        </button>
      ) : (
        <div className="relative mt-2 rounded-2xl border border-[#C3C6D5] bg-[#F8FAFC] py-6 px-4 sm:px-6 flex items-center gap-4">
          <div className="w-[48px] h-[48px] rounded-xl bg-[#DBE1FF] flex items-center justify-center shrink-0"><FileText size={24} className="text-[#19409A]" /></div>
          <div className="flex-1 min-w-0">
            <p className="font-inter font-semibold text-[14px] leading-5 text-[#0F172A] truncate">{file.name}</p>
            <p className="font-inter font-normal text-[12px] leading-4 text-[#64748B] mt-0.5">{formatSize(file.size)}</p>
          </div>
          <button type="button" onClick={handleRemoveFile} aria-label="Remove file" className="w-8 h-8 rounded-full border border-[#E2E8F0] bg-white flex items-center justify-center shrink-0 hover:bg-[#F1F5F9]">
            <X size={16} className="text-[#64748B]" />
          </button>
        </div>
      )}
      {error && <p className="mt-2 font-inter font-normal text-[13px] leading-5 text-[#DC2626]">{error}</p>}
    </div>
  );
}
