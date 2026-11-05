import React, { useState } from "react";
import { X, Plus, MapPin } from "lucide-react";

export default function AddStateModal({ isOpen, onClose, onAddState, existingStates }) {
  const [stateName, setStateName] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = stateName.trim();
    if (!trimmed) {
      setError("Please enter a state name.");
      return;
    }
    if (existingStates.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setError("This state already exists.");
      return;
    }
    onAddState(trimmed);
    setStateName("");
    setError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
      <div className="fixed inset-0 cursor-default" onClick={onClose} />

      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-[#F8FAFC]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
              <MapPin size={17} />
            </div>
            <h3 className="text-sm font-bold text-[#0F172A]">Add New State</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              State / Region Name
            </label>
            <input
              type="text"
              value={stateName}
              onChange={(e) => {
                setStateName(e.target.value);
                if (error) setError("");
              }}
              placeholder="e.g. Telangana, Gujarat, Rajasthan..."
              className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
              autoFocus
            />
            {error && <p className="text-[11px] text-rose-500 mt-1">{error}</p>}
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Plus size={14} /> Add State
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
