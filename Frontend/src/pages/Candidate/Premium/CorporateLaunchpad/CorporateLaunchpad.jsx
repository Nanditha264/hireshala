import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HelpCircle } from "lucide-react";

/* Team components */
import HelpModal from "../../../landing_page/Premium/components/HelpModal";

/* Page sections */
import CorporateHeroBanner from "./components/CorporateHeroBanner";
import WhatYouBuild from "./components/WhatYouBuild";
import TwelveMonthJourney from "./components/TwelveMonthJourney";
import WhoItsFor from "./components/WhoItsFor";
import ProgramInvestment from "./components/ProgramInvestment";
import CorporateCtaBar from "./components/CorporateCtaBar";
import CorporateFaqSection from "./components/CorporateFaqSection";

export default function CorporateLaunchpad() {
  const navigate = useNavigate();
  const [helpOpen, setHelpOpen] = useState(false);

  const handleOpenHelp = () => setHelpOpen(true);
  const handleCloseHelp = () => setHelpOpen(false);

  const handleScrollToExplore = () => {
    const el = document.getElementById("what-you-build");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleApply = () => {
    navigate("/student/go-premium/corporate-launchpad/apply");
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-16 pt-3 sm:pt-6">
      <div className=" mx-auto w-full px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* 1. Hero Banner matching exact screenshot */}
        <CorporateHeroBanner
          onExplore={handleScrollToExplore}
          onQuestion={handleOpenHelp}
          onApply={handleApply}
        />

        {/* 2. What You Build */}
        <div id="what-you-build" className="scroll-mt-6">
          <WhatYouBuild />
        </div>

        {/* 3. 12-Month Journey */}
        <div id="journey-section" className="scroll-mt-6">
          <TwelveMonthJourney />
        </div>

        {/* 4. Who It's For */}
        <WhoItsFor />

        {/* 5. Program Investment */}
        <ProgramInvestment onEnroll={handleOpenHelp} />

        {/* 6. Frequently Asked Questions */}
        <CorporateFaqSection />

        {/* 7. Ready to Build Experience CTA Bar */}
        <CorporateCtaBar onTalk={handleOpenHelp} />
      </div>

      {/* Floating Action Button: NEED HELP */}
      <div className="fixed right-6 sm:right-10 bottom-8 z-40 pointer-events-auto">
        <button
          type="button"
          onClick={handleOpenHelp}
          className="font-hanken inline-flex items-center gap-2 bg-[#0052CC] hover:bg-[#0041a8] text-white font-bold px-5 py-3 sm:px-6 sm:py-3.5 rounded-full shadow-[0_8px_25px_rgba(0,82,204,0.35)] hover:shadow-[0_10px_30px_rgba(0,82,204,0.45)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer select-none text-xs sm:text-sm whitespace-nowrap"
        >
          <HelpCircle className="w-4 h-4 text-white" />
          <span>Need Help?</span>
        </button>
      </div>

      {/* Need Help / Enquiry Modal */}
      <HelpModal
        isOpen={helpOpen}
        onClose={handleCloseHelp}
        defaultProgram="Corporate Launchpad"
      />
    </main>
  );
}