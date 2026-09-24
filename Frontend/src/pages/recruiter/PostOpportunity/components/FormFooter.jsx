import React from 'react';
import { Save } from 'lucide-react';

/**
 * FormFooter — "Draft auto-saved" status + Save as Draft + Review & Publish buttons.
 *
 * Props:
 *  - onSaveDraft: () => void
 *  - isSavingDraft: boolean
 *  - isSubmitting: boolean
 */
const FormFooter = ({ onSaveDraft, isSavingDraft = false, isSubmitting = false }) => {
  const isAnyLoading = isSavingDraft || isSubmitting;

  return (
    <div className="pt-4 sm:pt-6 border-t border-gray-100 flex flex-col gap-3 sm:gap-0 sm:flex-row items-stretch sm:items-center justify-between">
      <div className="flex items-center gap-2 text-xs text-gray-400">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        Draft auto-saved
      </div>
      <div className="flex items-stretch sm:items-center gap-2 sm:gap-3 mt-2 mb-2 w-full sm:w-auto">
        <button
          type="button"
          disabled={isAnyLoading}
          onClick={onSaveDraft}
          className={`flex-1 h-13 w-60 sm:flex-none flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2 sm:py-2.5 border border-[#52525280] bg-gradient-to-r from-[#EAF3FF] to-[#F7FAFF] text-[#2E4A7A] hover:from-[#E0EDFF] hover:to-[#FFFFFF] rounded-xl font-semibold text-base transition-all shadow-xs ${
            isAnyLoading ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
          }`}
        >
          {isSavingDraft ? (
            <>
              <span className="w-4 h-4 rounded-full border-2 border-[#2E4A7A] border-t-transparent animate-spin shrink-0" />
              <span>Saving Draft...</span>
            </>
          ) : (
            <>
              <Save size={16} />
              <span>Save as Draft</span>
            </>
          )}
        </button>

        <button
          type="submit"
          disabled={isAnyLoading}
          className={`flex-1 h-13 w-60 sm:flex-none flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2 sm:py-2.5 bg-gradient-to-r from-[#003996] to-[#005DF6] text-white rounded-xl font-semibold text-base shadow-[0_6px_16px_rgba(0,89,246,0.22)] transition-all ${
            isAnyLoading ? "opacity-60 cursor-not-allowed" : "cursor-pointer hover:brightness-110"
          }`}
        >
          {isSubmitting ? (
            <>
              <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin shrink-0" />
              <span>Publishing...</span>
            </>
          ) : (
            <span>Review &amp; Publish</span>
          )}
        </button>
      </div>
    </div>
  );
};
export default FormFooter;
