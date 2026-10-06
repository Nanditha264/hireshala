
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Save } from 'lucide-react';

/**
 * FormFooter — Summary Card (Opportunity Type, Posting Plan, Application Limit, Total)
 * + Action Buttons (Cancel, Pay & Publish / Publish, Save as Draft).
 *
 * Props:
 *  - opportunityType: 'Job' | 'Internship'
 *  - postingPlan: 'free' | 'premium'
 *  - onSaveDraft: () => void
 *  - onCancel: () => void
 *  - isSavingDraft: boolean
 *  - isSubmitting: boolean
 */
const FormFooter = ({
  opportunityType = "Job",
  postingPlan = "free",
  onSaveDraft,
  onCancel,
  isSavingDraft = false,
  isSubmitting = false,
}) => {
  const navigate = useNavigate();
  const isPremium = String(postingPlan).toLowerCase() === "premium";
  const isInternship = String(opportunityType).toLowerCase().includes("intern");
  const isAnyLoading = isSavingDraft || isSubmitting;

  const handleCancel = () => {
    if (onCancel) {
      onCancel();
    } else {
      navigate('/recruiter/jobs');
    }
  };

  return (
    <div className="pt-6 border-t border-gray-100">
      {/* ---------------- SUMMARY CARD ---------------- */}
      <div className="w-full bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 mb-6 shadow-xs">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#64748B]">Opportunity Type</span>
            <span className="font-bold text-gray-900">
              {isInternship ? 'Internship' : 'Job'}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-[#64748B]">Posting Plan</span>
            <span className="font-bold text-gray-900">
              {isPremium ? 'Premium' : 'Free'}
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-[#64748B]">Application Limit</span>
            <span className="font-bold text-gray-900">
              {isPremium ? '1,000 applications' : '50 applications'}
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#E2E8F0] my-4" />

        {/* Total */}
        <div className="flex items-center justify-between">
          <span className="text-base font-bold text-gray-900">Total</span>
          <span className="text-xl font-bold text-[#1565C0]">
            {isPremium ? '₹2,999' : '₹0'}
          </span>
        </div>
      </div>

      {/* ---------------- ACTION BUTTONS ---------------- */}
      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Left: Save as Draft secondary button */}
        <div>
          {onSaveDraft && (
            <button
              type="button"
              disabled={isAnyLoading}
              onClick={onSaveDraft}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#52525280] bg-gradient-to-r from-[#EAF3FF] to-[#F7FAFF] text-[#2E4A7A] hover:from-[#E0EDFF] hover:to-[#FFFFFF] font-semibold text-sm transition-all shadow-xs ${isAnyLoading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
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
          )}
        </div>

        {/* Right: Cancel & Publish Buttons */}
        <div className="flex items-center justify-end gap-3.5 w-full sm:w-auto">
          <button
            type="button"
            disabled={isAnyLoading}
            onClick={handleCancel}
            className={`flex-1 sm:flex-none px-6 py-2.5 rounded-xl border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 font-semibold text-sm transition-all shadow-xs ${isAnyLoading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
              }`}
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isAnyLoading}
            className={`flex-1 sm:flex-none px-10 py-2.5 rounded-lg w-full sm:w-auto bg-gradient-to-r from-[#003996] to-[#005DF6] hover:brightness-110 text-white font-semibold text-sm shadow-[0_6px_16px_rgba(0,89,246,0.22)] transition-all flex items-center justify-center gap-2 ${isAnyLoading ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
              }`}
          >
            {isSubmitting ? (
              <>
                <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin shrink-0" />
                <span>Publishing...</span>
              </>
            ) : isPremium ? (
              'Pay ₹2,999 & Publish'
            ) : (
              `Publish ${isInternship ? 'Internship' : 'Job'}`
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FormFooter;
