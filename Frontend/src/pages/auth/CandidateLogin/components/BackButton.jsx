import React from "react";
import { ArrowLeft } from "lucide-react";

export default function BackButton({ onClick, className = "" }) {
  return (
    <button
      type="button"
      aria-label="Go back"
      onClick={onClick}
      className={`absolute flex h-9 w-9 items-center justify-center rounded-full text-[#0B4FD9] stroke-[4] transition-all duration-150 hover:-translate-x-0.5 hover:bg-slate-100 ${className}`}
    >
      <ArrowLeft size={20} />
    </button>
  );
}