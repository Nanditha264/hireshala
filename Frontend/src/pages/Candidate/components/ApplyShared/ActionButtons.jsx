import { ChevronRight } from "lucide-react";

const ActionButtons = ({ canSubmit, isSubmitting = false, onSubmit, onCancel }) => {
  const isButtonDisabled = !canSubmit || isSubmitting;

  return (
    <div className="w-full mt-6 sm:mt-7.5 flex flex-col sm:flex-row items-center sm:justify-between gap-3 sm:gap-4">
      {/* On sm+, Cancel button is on the left. On mobile, rendered below Submit Application */}
      <button
        type="button"
        disabled={isSubmitting}
        onClick={onCancel}
        className="order-2 sm:order-1 w-full sm:w-auto h-10 sm:h-12 px-8 rounded-xl sm:border sm:border-[#475569] bg-transparent sm:bg-white text-[#475569] sm:text-[#334155] font-semibold text-[14px] sm:text-[15px] hover:text-gray-900 sm:hover:bg-slate-50 transition cursor-pointer text-center disabled:opacity-50"
      >
        Cancel
      </button>

      {/* Submit Button */}
      <button
        type="button"
        disabled={isButtonDisabled}
        onClick={onSubmit}
        style={
          canSubmit && !isSubmitting
            ? { background: "linear-gradient(180deg, #003996 0%, #005DF6 100%)" }
            : {}
        }
        className={`order-1 sm:order-2 w-full sm:w-auto h-12 px-8 rounded-xl flex items-center justify-center gap-2 text-[15px] font-semibold transition-all ${
          canSubmit && !isSubmitting
            ? "text-white hover:brightness-110 active:scale-[0.99] cursor-pointer shadow-md"
            : "bg-[#CBD5E1] text-[#94A3B8] cursor-not-allowed"
        }`}
      >
        {isSubmitting ? (
          <>
            <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin shrink-0" />
            <span>Submitting Application...</span>
          </>
        ) : (
          <>
            <span>Submit Application</span>
            <ChevronRight size={18} strokeWidth={2.5} />
          </>
        )}
      </button>
    </div>
  );
};

export default ActionButtons;
