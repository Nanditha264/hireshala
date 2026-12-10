import { ArrowRight } from "lucide-react";
import { readLaunchpadPricing } from "../utils/launchpadPricing";

export default function CorporateCtaBar({ onRegister, onTalk, programData, isRegistered = false }) {
  const isAvailable = programData ? programData.isActive !== false : true;
  const canRegister = isAvailable && readLaunchpadPricing(programData).isConfigured;

  return (
    <div className="w-full">
      <div className="relative rounded-2xl sm:rounded-3xl bg-[#0F2D6B] p-5 sm:p-7 lg:p-8 text-white shadow-md overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="relative z-10">
          <h2 className="font-bold text-lg sm:text-xl lg:text-[22px] text-white tracking-tight leading-snug">
            Ready to take your next career step?
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-blue-100/90 font-normal leading-relaxed">
            Register for {programData?.name || "Corporate Launchpad"} or speak with the Hireshala team first.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
          {!isRegistered && (
            <button
              type="button"
              onClick={onRegister}
              className="h-10 sm:h-11 inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-[#0F2D6B] font-bold text-xs sm:text-sm px-5 sm:px-6 rounded-xl shadow-xs transition-all active:scale-98 cursor-pointer select-none whitespace-nowrap"
            >
              <span>{canRegister ? "Register Now" : "View Notice"}</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          )}

          <button
            type="button"
            onClick={onTalk}
            className="h-10 sm:h-11 inline-flex items-center justify-center gap-2 border border-white/30 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm px-5 sm:px-6 rounded-xl transition-all active:scale-98 cursor-pointer select-none whitespace-nowrap"
          >
            <span>Help & Enquiry</span>
          </button>
        </div>
      </div>

      {/* Legal / Policy Disclaimer */}
      <p className="mt-3 text-[10px] sm:text-[11px] text-slate-400 font-normal leading-relaxed">
        Program deployment, payment and refund terms must be provided in a written agreement before payment. A deployment commitment should clearly define the start date, eligibility, meaning of deployment, any candidate obligations, and the refund amount and timeline. This page is a UI draft and does not itself create or process a guarantee or refund.
      </p>
    </div>
  );
}
