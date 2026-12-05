import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { LogOut } from "lucide-react";

const LogoutModal = ({ isOpen, onClose, onConfirm, panelName = "the portal" }) => {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setLoading(false);
      onClose();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !loading) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [loading, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 animate-in fade-in duration-150"
    >
      <button
        type="button"
        aria-label="Close modal"
        onClick={() => {
          if (!loading) onClose();
        }}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm cursor-default"
      />
      <div className="relative z-10 bg-white rounded-2xl w-full max-w-[400px] p-4 sm:p-6 shadow-2xl flex flex-col items-center border border-slate-100 mx-4 animate-in zoom-in-95 duration-150">
        {/* Top red icon */}
        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-red-100 flex items-center justify-center mb-4">
  <LogOut className="w-7 h-7 sm:w-8 sm:h-8 text-red-600" />
</div>

        {/* Title */}
        <h2 className="text-[#002068] font-bold text-sm sm:text-xl text-center mb-2 leading-snug">
  Are you sure you want to logout ?
</h2>

        {/* Subtitle */}
        <p className="text-slate-500 text-xs sm:text-sm text-center mb-6 leading-relaxed px-2">
  You will be logged out of {panelName}.
</p>

        {/* Divider */}
        <div className="w-full border-t-3 border-[#0000002E] mb-6" />

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full">
  <button
    type="button"
    onClick={onClose}
    disabled={loading}
    className={`w-full sm:flex-1 h-11 border border-[#002068] text-[#002068] font-semibold rounded-lg text-sm transition-all duration-200 ${
      loading
        ? "opacity-50 cursor-not-allowed"
        : "cursor-pointer hover:bg-[#002068] hover:text-white hover:shadow-lg hover:scale-[1.02]"
    }`}
  >
    No, Stay Logged In
  </button>

  <button
    type="button"
    onClick={handleConfirm}
    disabled={loading}
    className={`w-full sm:flex-1 h-11 bg-[#CC0000] text-white font-semibold rounded-lg text-sm flex items-center justify-center gap-2 transition-all duration-200 ${
      loading
        ? "opacity-50 cursor-not-allowed"
        : "cursor-pointer hover:bg-red-700 hover:shadow-lg hover:scale-[1.02]"
    }`}
  >
    <LogOut size={16} />
    {loading ? "Logging out..." : "Yes, Logout"}
  </button>
</div>
      </div>
    </div>,
    document.body
  );
};

export default LogoutModal;