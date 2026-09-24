import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { FILTER_OPTIONS } from "./data";

export default function StatusDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selected = FILTER_OPTIONS.find((o) => o.value === value) || FILTER_OPTIONS[0];

  return (
    <div className="relative shrink-0" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between gap-2 w-full sm:w-36 h-10 px-4 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 hover:border-gray-300 transition-colors"
      >
        <span>{selected.value === "ALL" ? "Status" : selected.label}</span>
        <ChevronDown
          size={16}
          className={`text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute z-20 mt-2 w-44 rounded-xl border border-gray-200 bg-white shadow-lg py-2 right-0 sm:right-auto">
          <button
            onClick={() => {
              onChange("ALL");
              setOpen(false);
            }}
            className="w-full text-left px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-50"
          >
            ALL
          </button>
          <div className="my-1 border-t border-gray-100" />
          {FILTER_OPTIONS.filter((o) => o.value !== "ALL").map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`w-full text-left px-4 py-2 text-sm font-medium hover:bg-gray-50 ${opt.color}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}