import React, { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";

/* Team components */
import HelpModal from "../../../landing_page/Premium/components/HelpModal";

/* Page sections */
import HeroSection from "./components/HeroSection";
import StrugglingSection from "./components/StrugglingSection";
import UnlockYourFuture from "./components/UnlockYourFuture";
import WhoThisIsFor from "./components/WhoThisIsFor";
import FaqSection from "./components/FaqSection";

export default function StudentInternshipProgram() {
  const navigate = useNavigate();
  const context = useOutletContext();
  const isSidebarOpen = context?.isSidebarOpen ?? true;

  const [helpOpen, setHelpOpen] = useState(false);

  const handleOpenHelp = () => setHelpOpen(true);
  const handleCloseHelp = () => setHelpOpen(false);

  const handleApply = () => {
    navigate("/candidate/premium/internship-program/apply");
  };

  return (
    <main className="grow bg-white pb-20 relative">
      <HeroSection />
      <StrugglingSection onHelp={handleOpenHelp} />
      <UnlockYourFuture onApply={handleApply} isSidebarOpen={isSidebarOpen} />
      <WhoThisIsFor />
      <FaqSection />

      {/* Single Floating Action Button: NEED HELP */}
   <div className="fixed right-6 sm:right-10 md:right-16 bottom-32 sm:bottom-40 md:bottom-48 z-50 pointer-events-auto">
 
  <div className="fixed right-6 sm:right-10 md:right-16 bottom-16 sm:bottom-24 md:bottom-32 z-50 pointer-events-auto">
        <button
          type="button"
          onClick={handleOpenHelp}
          className="inline-flex items-center  justify-center bg-[#e3b224] hover:bg-[#f0c33a] text-[#00174B] font-hanken font-extrabold px-6 sm:px-8 py-3.5 sm:py-4 rounded-[16px] shadow-[0_8px_25px_rgba(227,178,36,0.5)] border border-amber-300/40 hover:scale-[1.05] active:scale-[0.97] transition-all duration-200 cursor-pointer select-none focus:outline-none text-sm sm:text-base whitespace-nowrap"
        >
          Need Help ?
        </button>
      </div>
</div>

      <HelpModal
        isOpen={helpOpen}
        onClose={handleCloseHelp}
        defaultProgram="Internship Program"
      />
    </main>
  );
}