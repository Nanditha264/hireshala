import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";

function SaveAndContinue({
  onClick,
  onBack,
  label = "Save & Continue",
  backLabel = "Back",
  isLoading = false,
  disabled = false,
  loadingText = "Saving...",
}) {
  const isButtonDisabled = isLoading || disabled;

  return (
    // Phones: both buttons share the row via flex-1, matching the design.
    // From 768px up this is the original fixed-width layout.
    <div
      className={`flex items-center gap-3 mt-6 md:gap-0 md:mt-8 ${
        onBack ? "md:justify-between" : "md:justify-end"
      }`}
    >
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          disabled={isLoading}
          className="flex-1 md:flex-none w-full md:w-[161px] h-[48px] md:h-[53px] py-[10px] px-2 md:px-[32px] rounded-[8px] border-2 border-[#003EA8] text-[#003EA8] text-[15px] md:text-[16px] font-bold bg-white flex items-center justify-center gap-2 hover:bg-[#EEF4FF] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
        >
          <ArrowLeft size={19} strokeWidth={3.5} className="shrink-0" />
          <span>{backLabel}</span>
        </button>
      )}

      <button
        type="button"
        onClick={onClick}
        disabled={isButtonDisabled}
        className="flex-[1.6] md:flex-none w-full md:w-[202px] h-[48px] md:h-[53px] px-2 md:px-0 rounded-[12px] bg-[linear-gradient(180deg,_#003996_0%,_#005DF6_100%)] text-white text-[16px] md:text-[18px] font-medium flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition-all duration-300 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed whitespace-nowrap"
      >
        {isLoading ? (
          <>
            <Loader2 size={20} className="animate-spin shrink-0 text-white" />
            <span>{loadingText}</span>
          </>
        ) : (
          <>
            <span>{label}</span>
            <ArrowRight size={20} strokeWidth={3.5} className="shrink-0" />
          </>
        )}
      </button>
    </div>
  );
}

export default SaveAndContinue;