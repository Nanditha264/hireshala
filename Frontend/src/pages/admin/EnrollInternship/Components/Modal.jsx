import React, { useEffect, useRef } from "react";
import { X, FileText } from "lucide-react";

/* ─── Status pill (Completed / Ongoing / Pending) ─────────────────────── */
const PILL_STYLES = {
  Completed: "bg-[#e8fadf] text-[#15803d] border-[#bbf7d0]",
  Ongoing:   "bg-[#dbeafe] text-[#1d4ed8] border-[#bfdbfe]",
  Pending:   "bg-[#fef3c7] text-[#b45309] border-[#fde68a]",
};

function StatusPill({ status }) {
  const style = PILL_STYLES[status] || "bg-gray-100 text-gray-700 border-gray-200";
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold ${style}`}>
      {status}
    </span>
  );
}

/* ─── Status action buttons ─────────────────────────────────────────────── */
const ACTION_CONFIGS = [
  { status: "Pending",   style: "bg-[#fff8ee] text-[#f59e0b] border-[#fde68a] hover:bg-[#fef3c7]" },
  { status: "Ongoing",   style: "bg-[#dbeafe] text-[#1d4ed8] border-[#bfdbfe] hover:bg-[#eff6ff]" },
  { status: "Completed", style: "bg-[#e6fcf0] text-[#10b981] border-[#a7f3d0] hover:bg-[#d1fae5]" },
];

function StatusActionButtons({ activeStatus, onSelect }) {
  return (
    <div className="flex gap-3 pt-1">
      {ACTION_CONFIGS.map(({ status, style }) => (
        <button
          key={status}
          type="button"
          onClick={() => onSelect(status)}
          className={`flex-1 rounded-2xl border py-3.5 text-sm font-bold transition-all ${style} ${
            activeStatus === status ? "ring-2 ring-offset-1 ring-current" : ""
          }`}
        >
          {status}
        </button>
      ))}
    </div>
  );
}

/* ─── Main Modal ─────────────────────────────────────────────────────────── */
export default function EnquiryModal({ row, onClose, onStatusChange }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const node = dialogRef.current;
    if (row && node) {
      if (!node.open) node.showModal();
    } else if (node?.open) {
      node.close();
    }
  }, [row]);

  if (!row) return null;

  const wordCount = row.description
    ? row.description.trim().split(/\s+/).filter(Boolean).length
    : 0;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="enroll-modal-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      className="m-auto max-h-[calc(100vh-40px)] w-full max-w-[540px] p-0 overflow-hidden rounded-2xl border-none bg-transparent shadow-2xl backdrop:bg-slate-900/30"
    >
      {/* Backdrop click */}
      <button
        type="button"
        aria-label="Close dialog backdrop"
        className="fixed inset-0 -z-10 h-full w-full cursor-default bg-transparent border-none outline-none"
        onClick={onClose}
      />

      <div className="relative flex flex-col gap-4 max-h-[85vh] w-full overflow-hidden bg-white p-6 rounded-2xl font-['Inter']">

        {/* ── Header ───────────────────────────────────────────────── */}
        <div className="flex items-center justify-between pb-3 border-b border-blue-200 shrink-0">
          <h2 id="enroll-modal-title" className="text-xl font-bold text-gray-900">
            Enquiry Details
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-500 transition hover:bg-gray-50 cursor-pointer"
          >
            <X strokeWidth={2} className="h-4 w-4" />
          </button>
        </div>

        {/* ── Scrollable Body ──────────────────────────────────────── */}
        <div className="flex flex-col gap-4 overflow-y-auto flex-1 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pr-1">

          {/* ── Profile summary ──────────────────────────────────────── */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-[#e5e9f2] bg-[#f8fafd] p-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0f3eb5] text-white shadow-sm">
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
            <div className="flex min-w-0 flex-col gap-0.5">
              <div className="flex items-center gap-2.5">
                <span className="text-base font-bold text-[#111827] leading-tight">{row.name}</span>
                <StatusPill status={row.status} />
              </div>
              <span className="text-sm font-normal text-[#8a94a6] leading-tight">{row.email}</span>
            </div>
          </div>

          {/* ── Detail fields ────────────────────────────────────────── */}
          <div className="rounded-2xl border border-gray-100 bg-[#f8f9fc]/60 p-5 flex flex-col gap-3">
            {/* Name */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-200/60">
              <span className="w-1/3 text-sm font-medium text-gray-400">Name</span>
              <span className="w-2/3 text-sm font-bold text-gray-900">{row.name}</span>
            </div>
            {/* Email */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-200/60">
              <span className="w-1/3 text-sm font-medium text-gray-400">Email</span>
              <span className="w-2/3 text-sm font-bold text-gray-900">{row.email}</span>
            </div>
            {/* Phone */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-200/60">
              <span className="w-1/3 text-sm font-medium text-gray-400">Mobile No.</span>
              <span className="w-2/3 text-sm font-bold text-gray-900">{row.phone}</span>
            </div>
            {/* Description */}
            <div className="flex flex-col gap-2 pt-1">
              <span className="text-sm font-medium text-gray-400">Discription</span>
              <div className="relative rounded-xl border border-gray-100 bg-[#f0f3f8]/70 p-4 pl-10 pb-8 min-h-[90px]">
                <FileText className="absolute top-4 left-3.5 h-4 w-4 text-gray-400" />
                <p className="text-xs font-normal text-gray-500 m-0">{row.description}</p>
                <span className="absolute bottom-2.5 right-4 text-[10px] font-semibold tracking-wider text-gray-400 uppercase">
                  {wordCount} / 500 WORDS
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Status action buttons (Fixed Footer) ──────────────────── */}
        <div className="pt-2 border-t border-gray-100 shrink-0">
          <StatusActionButtons
            activeStatus={row.status}
            onSelect={(status) => onStatusChange?.(row.sno, status)}
          />
        </div>
      </div>
    </dialog>
  );
}
