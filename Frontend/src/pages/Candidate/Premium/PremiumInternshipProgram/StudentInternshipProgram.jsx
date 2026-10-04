import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HelpCircle } from "lucide-react";

/* Team components */
import HelpModal from "../../../landing_page/Premium/components/HelpModal";

/* Page sections */
import HeroBanner from "./components/HeroBanner";
import ProgramOverview from "./components/ProgramOverview";
import HowItWorks from "./components/HowItWorks";
import AssuranceBanner from "./components/AssuranceBanner";
import EnrollmentBar from "./components/EnrollmentBar";
import FaqSection from "./components/FaqSection";
import EnrollmentModal from "./components/EnrollmentModal";

export default function StudentInternshipProgram() {
  const navigate = useNavigate();
  const [helpOpen, setHelpOpen] = useState(false);
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);

  const handleOpenHelp = () => setHelpOpen(true);
  const handleCloseHelp = () => setHelpOpen(false);

  const handleOpenEnrollment = () => setEnrollmentOpen(true);
  const handleCloseEnrollment = () => setEnrollmentOpen(false);

  const handleHowItWorks = () => {
    const el = document.getElementById("how-it-works-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-16 pt-3 sm:pt-5">
      <div className=" mx-auto w-full px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <HeroBanner onEnroll={handleOpenEnrollment} onHowItWorks={handleHowItWorks} />
        <ProgramOverview />
        <div id="how-it-works-section">
          <HowItWorks />
        </div>
        <AssuranceBanner />
        <EnrollmentBar onEnroll={handleOpenEnrollment} />
        <FaqSection />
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

      <HelpModal
        isOpen={helpOpen}
        onClose={handleCloseHelp}
        defaultProgram="Internship Program"
      />

      <EnrollmentModal
        isOpen={enrollmentOpen}
        onClose={handleCloseEnrollment}
      />
    </main>
  );
}