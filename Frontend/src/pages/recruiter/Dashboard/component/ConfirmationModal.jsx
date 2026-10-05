import React, { memo, useEffect } from "react";
import {
  X,
  Edit3,
  AlertTriangle,
  RotateCcw,
  Trash2,
  Info,
  CheckCircle2,
  Loader2,
} from "lucide-react";

// Predefined dynamic configuration presets
const PRESET_CONFIGS = {
  edit: {
    icon: Edit3,
    iconColor: "text-[#1E40AF]",
    iconBgColor: "bg-blue-50",
    title: "Edit Opportunity",
    confirmText: "Yes, Edit",
    loadingText: "Redirecting...",
    confirmButtonStyle: {
      background: "linear-gradient(135deg, #1E40AF 0%, #2563EB 100%)",
    },
    renderMessage: (name) => (
      <p>
        Are you sure you want to edit{" "}
        <strong className="text-gray-900">"{name}"</strong>? You will be
        redirected to the edit form.
      </p>
    ),
  },
  close: {
    icon: AlertTriangle,
    iconColor: "text-[#F59E0B]",
    iconBgColor: "bg-amber-50",
    title: "Close Opportunity",
    confirmText: "Yes, Close",
    loadingText: "Closing...",
    confirmButtonClass: "bg-[#F59E0B] hover:bg-[#D97706]",
    renderMessage: (name) => (
      <p>
        Are you sure you want to close{" "}
        <strong className="text-gray-900">"{name}"</strong>? Once closed,
        candidates will no longer be able to submit new applications for this
        position.
      </p>
    ),
  },
  reopen: {
    icon: RotateCcw,
    iconColor: "text-[#059669]",
    iconBgColor: "bg-emerald-50",
    title: "ReOpen Opportunity",
    confirmText: "Yes, ReOpen",
    loadingText: "Reopening...",
    confirmButtonClass: "bg-[#059669] hover:bg-[#047857]",
    renderMessage: (name) => (
      <p>
        Are you sure you want to reopen{" "}
        <strong className="text-gray-900">"{name}"</strong>? It will become
        active again and candidates will be able to apply.
      </p>
    ),
  },
  delete: {
    icon: Trash2,
    iconColor: "text-[#DC2626]",
    iconBgColor: "bg-red-50",
    title: "Delete Opportunity",
    confirmText: "Yes, Delete",
    loadingText: "Deleting...",
    confirmButtonClass: "bg-[#DC2626] hover:bg-[#B91C1C]",
    renderMessage: (name) => (
      <p>
        Are you sure you want to delete{" "}
        <strong className="text-gray-900">"{name}"</strong>? This action cannot
        be undone and will permanently remove this opportunity.
      </p>
    ),
  },
  info: {
    icon: Info,
    iconColor: "text-blue-600",
    iconBgColor: "bg-blue-50",
    title: "Information",
    confirmText: "Continue",
    loadingText: "Processing...",
    confirmButtonClass: "bg-blue-600 hover:bg-blue-700",
    renderMessage: (name) => <p>Are you sure you want to proceed with {name}?</p>,
  },
  success: {
    icon: CheckCircle2,
    iconColor: "text-emerald-600",
    iconBgColor: "bg-emerald-50",
    title: "Success",
    confirmText: "Done",
    loadingText: "Processing...",
    confirmButtonClass: "bg-emerald-600 hover:bg-emerald-700",
    renderMessage: (name) => <p>Action completed for {name}.</p>,
  },
};

const ConfirmationModal = ({
  isOpen,
  type = "info", // "edit" | "close" | "reopen" | "delete" | "info" | "success"
  itemName = "Opportunity",
  title,
  message,
  children,
  confirmText,
  cancelText = "Cancel",
  loadingText,
  isLoading = false,
  icon: CustomIcon,
  iconBgColor,
  iconColor,
  confirmButtonClass,
  confirmButtonStyle,
  onClose,
  onConfirm,
}) => {
  // Close on Escape key press
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !isLoading) {
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isLoading, onClose]);

  if (!isOpen) return null;

  // Resolve config from type preset with custom prop overrides
  const preset = PRESET_CONFIGS[type] || PRESET_CONFIGS.info;
  const ModalIcon = CustomIcon || preset.icon;
  const resolvedTitle = title || preset.title;
  const resolvedIconColor = iconColor || preset.iconColor;
  const resolvedIconBgColor = iconBgColor || preset.iconBgColor;
  const resolvedConfirmText = confirmText || preset.confirmText;
  const resolvedLoadingText = loadingText || preset.loadingText;
  const resolvedButtonClass = confirmButtonClass || preset.confirmButtonClass || "";
  const resolvedButtonStyle = confirmButtonStyle || preset.confirmButtonStyle;

  // Backdrop click handler (closes if clicked outside dialog)
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget && !isLoading) {
      onClose?.();
    }
  };

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100 flex flex-col gap-4 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className={`flex items-center gap-2.5 ${resolvedIconColor}`}>
            <div
              className={`w-10 h-10 rounded-full ${resolvedIconBgColor} flex items-center justify-center`}
            >
              <ModalIcon size={20} />
            </div>
            <h3 className="text-lg font-bold text-gray-900">{resolvedTitle}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-lg cursor-pointer transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="text-sm text-gray-600">
          {children || message || (preset.renderMessage && preset.renderMessage(itemName))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 mt-3 pt-3 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90 cursor-pointer shadow-sm flex items-center gap-2 ${resolvedButtonClass}`}
            style={resolvedButtonStyle}
          >
            {isLoading && <Loader2 size={16} className="animate-spin" />}
            {isLoading ? resolvedLoadingText : resolvedConfirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default memo(ConfirmationModal);
