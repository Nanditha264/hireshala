import React from "react";
import { createPortal } from "react-dom";
import { LuTrash2, LuPencil, LuBan } from "react-icons/lu";

const variants = {
  delete: {
    icon: <LuTrash2 className="w-8 h-8 text-red-600" />,
    iconBg: "bg-red-100",
    button: "bg-red-600 hover:bg-red-700",
    loadingText: "Deleting...",
  },

  edit: {
    icon: <LuPencil className="w-8 h-8 text-blue-600" />,
    iconBg: "bg-blue-100",
    button: "bg-blue-600 hover:bg-blue-700",
    loadingText: "Saving...",
  },

  block: {
    icon: <LuBan className="w-8 h-8 text-yellow-600" />,
    iconBg: "bg-yellow-100",
    button: "bg-yellow-500 hover:bg-yellow-600",
    loadingText: "Blocking...",
  },
};

const DeleteModal = ({
  isOpen,
  onClose,
  onConfirm,
  variant = "delete",
  title,
  message,
  confirmText,
  cancelText = "Cancel",
  loading = false,
}) => {
  if (!isOpen) return null;

  const config = variants[variant];

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">

        <div className="p-6 flex flex-col items-center">
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center mb-5 ${config.iconBg}`}
          >
            {config.icon}
          </div>

          <h2 className="text-xl font-bold text-[#002068] text-center">
            {title}
          </h2>

          <p className="mt-3 text-sm text-slate-500 text-center leading-6">
            {message}
          </p>
        </div>

        <div className="border-t border-slate-200 p-5 flex gap-3">
          <button
            onClick={onClose}
            disabled={loading}
            className="flex-1 h-11 rounded-lg border border-[#002068] text-[#002068] font-semibold hover:bg-[#002068] hover:text-white transition disabled:opacity-50"
          >
            {cancelText}
          </button>

          <button
            onClick={onConfirm}
            disabled={loading}
            className={`flex-1 h-11 rounded-lg text-white font-semibold transition disabled:opacity-50 ${config.button}`}
          >
            {loading ? config.loadingText : confirmText}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default DeleteModal;