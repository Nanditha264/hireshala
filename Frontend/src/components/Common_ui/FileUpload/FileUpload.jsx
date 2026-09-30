import React from "react";

export default function FileUpload({
    label,
    onChange,
    file,
    accept = ".pdf,.doc,.docx",
    placeholder = "Select PDF / DOC (Max 2MB)",
    className = "",
}) {
    return (
        <div className={className}>
            {label && (
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 text-left">
                    {label}
                </label>
            )}
            <div className="relative w-full h-24 border-2 border-dashed border-[#BBD9FF] hover:border-[#012C95] rounded-xl flex flex-col items-center justify-center bg-slate-50 cursor-pointer overflow-hidden transition-all">
                <input
                    type="file"
                    accept={accept}
                    onChange={onChange}
                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                    aria-label={label || "Upload file"}
                />
                <svg viewBox="0 0 24 24" fill="none" stroke="#012C95" strokeWidth="2" className="w-6 h-6 mb-1 opacity-70">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                <span className="text-xs text-slate-500 font-bold max-w-[80%] truncate">
                    {file ? file.name : placeholder}
                </span>
            </div>
        </div>
    );
}