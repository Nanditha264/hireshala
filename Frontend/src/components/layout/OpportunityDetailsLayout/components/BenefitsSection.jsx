import React from "react";

const getBenefitIcon = (benefitName) => {
  const name = benefitName.toLowerCase();
  if (name.includes("health")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#003D9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M8 11h8M12 7v8" />
      </svg>
    );
  }
  if (name.includes("leave") || name.includes("paid")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#003D9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="M9 16l2 2 4-4" />
      </svg>
    );
  }
  if (name.includes("hour") || name.includes("flexible")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#003D9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    );
  }
  if (name.includes("remote") || name.includes("work")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#003D9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    );
  }
  if (name.includes("budget") || name.includes("l&d") || name.includes("learning")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#003D9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c0 2 2.5 3 6 3s6-1 6-3v-5" />
      </svg>
    );
  }
  if (name.includes("wellness")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#003D9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    );
  }
  if (name.includes("gym") || name.includes("membership")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#003D9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M6.5 6.5h11M6.5 17.5h11M3 10h3M18 10h3M3.5 6.5v11M20.5 6.5v11" />
      </svg>
    );
  }
  if (name.includes("bonus") || name.includes("stock") || name.includes("share") || name.includes("option")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="#003D9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#003D9B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
};

export default function BenefitsSection({ isJob, benefits }) {
  return (
    <div className="flex flex-col gap-4 mt-8">
      <h2 className="text-lg font-bold text-[#0D1B3E] tracking-tight">
        {isJob ? "Employee Benefits" : "Perks & Benefits"}
      </h2>

      {!isJob ? (
        /* Original Internship Perks & Benefits Cards Grid */
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
          {/* 1. Real-world Project Exposure */}
          <div className="bg-white border border-slate-100/85 rounded-xl sm:rounded-2xl p-2 sm:p-3.5 md:p-4 flex flex-col items-center justify-center text-center shadow-[0_4px_15px_rgba(1,44,149,0.02)] min-h-[72px] sm:min-h-[92px] md:min-h-[110px] hover:shadow-[0_6px_20px_rgba(1,44,149,0.04)] transition-all">
            <div className="text-[#3B82F6] mb-1 sm:mb-2 md:mb-2.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                <path d="M2 12h20" />
              </svg>
            </div>
            <span className="text-[10.5px] sm:text-[12px] md:text-[13.5px] font-bold text-[#334155] leading-tight sm:leading-snug max-w-[170px]">
              Real-world Project Exposure
            </span>
          </div>

          {/* 2. Mentorship from Industry Experts */}
          <div className="bg-white border border-slate-100/85 rounded-xl sm:rounded-2xl p-2 sm:p-3.5 md:p-4 flex flex-col items-center justify-center text-center shadow-[0_4px_15px_rgba(1,44,149,0.02)] min-h-[72px] sm:min-h-[92px] md:min-h-[110px] hover:shadow-[0_6px_20px_rgba(1,44,149,0.04)] transition-all">
            <div className="text-[#3B82F6] mb-1 sm:mb-2 md:mb-2.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <span className="text-[10.5px] sm:text-[12px] md:text-[13.5px] font-bold text-[#334155] leading-tight sm:leading-snug max-w-[170px]">
              Mentorship from Industry Experts
            </span>
          </div>

          {/* 3. Certificate of Internship */}
          <div className="bg-white border border-slate-100/85 rounded-xl sm:rounded-2xl p-2 sm:p-3.5 md:p-4 flex flex-col items-center justify-center text-center shadow-[0_4px_15px_rgba(1,44,149,0.02)] min-h-[72px] sm:min-h-[92px] md:min-h-[110px] hover:shadow-[0_6px_20px_rgba(1,44,149,0.04)] transition-all">
            <div className="text-[#3B82F6] mb-1 sm:mb-2 md:mb-2.5">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 11 11 13 15 9" />
              </svg>
            </div>
            <span className="text-[10.5px] sm:text-[12px] md:text-[13.5px] font-bold text-[#334155] leading-tight sm:leading-snug max-w-[170px]">
              Certificate of Internship
            </span>
          </div>

          {/* 4. Performance-based Stipend */}
          <div className="bg-white border border-slate-100/85 rounded-xl sm:rounded-2xl p-2 sm:p-3.5 md:p-4 flex flex-col items-center justify-center text-center shadow-[0_4px_15px_rgba(1,44,149,0.02)] min-h-[72px] sm:min-h-[92px] md:min-h-[110px] hover:shadow-[0_6px_20px_rgba(1,44,149,0.04)] transition-all">
            <div className="text-[#003D9B] mb-1 sm:mb-2 md:mb-2.5">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6">
                <path d="M6 3h12"/>
                <path d="M6 8h12"/>
                <path d="m6 13 8.5 8"/>
                <path d="M6 13h3"/>
                <path d="M9 13c6.667 0 6.667-10 0-10"/>
              </svg>
            </div>
            <span className="text-[10.5px] sm:text-[12px] md:text-[13.5px] font-bold text-[#334155] leading-tight sm:leading-snug max-w-[170px]">
              Performance-based Stipend
            </span>
          </div>
        </div>
      ) : (
        /* Dynamic Job Employee Benefits Cards Grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {benefits && benefits.map((benefit) => (
            <div
              key={benefit}
              className="bg-[#F8FAFC] border border-[#CBD5E1] rounded-[10px] sm:rounded-xl px-3 sm:px-4 flex items-center gap-2 shadow-sm hover:shadow-md transition-all h-[42px] sm:h-[52px]"
            >
              <div className="text-[#003D9B] flex-shrink-0">
                {getBenefitIcon(benefit)}
              </div>
              <span className="text-[12px] sm:text-[14px] font-bold text-[#0D1B3E] whitespace-nowrap truncate">
                {benefit}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
