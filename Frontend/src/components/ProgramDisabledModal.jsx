import React from "react";
import { AlertCircle, X } from "lucide-react";
import Modal from "./Common_ui/Modal/Modal";

export default function ProgramDisabledModal({
  isOpen,
  onClose,
  programName = "This Program",
  message = "This program is currently not accepting new applications. Please check back later.",
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="max-w-md">
      <div className="relative p-6 bg-white rounded-2xl shadow-xl text-center">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-full hover:bg-slate-100 cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Warning Icon Badge */}
        <div className="mx-auto w-14 h-14 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center mb-4">
          <AlertCircle className="w-8 h-8 text-amber-500" />
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 mb-2">
          {programName} Unavailable
        </h3>

        {/* Disabled Notice Message from Admin */}
        <div className="p-3.5 bg-amber-50/70 border border-amber-100 rounded-xl mb-6">
          <p className="text-sm text-slate-700 leading-relaxed font-medium">
            {message ||
              "This program is currently closed for new enrollments. Please check back later."}
          </p>
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 px-4 bg-[#0052CC] hover:bg-[#0041a8] text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow transition-all cursor-pointer"
        >
          Understood
        </button>
      </div>
    </Modal>
  );
}
