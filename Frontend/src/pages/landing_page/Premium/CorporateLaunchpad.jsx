import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  CheckSquare,
  UserCheck,
  TrendingUp,
  Briefcase,
  GraduationCap,
  ArrowLeftRight,
  Zap
} from "lucide-react";

// Golden SVG Icon Imports from assets/icons
import goldenCheckbox from "../../../assets/icons/golden-checkbox.svg";
import goldenProfile from "../../../assets/icons/golden-profile.svg";
import goldenUpparrow from "../../../assets/icons/golden-upparrow.svg";
import goldenJob from "../../../assets/icons/golden-job.svg";

// Components Imports
import PremiumHero from "./components/PremiumHero";
import FeatureCardsSection from "./components/FeatureCardsSection";
import AudienceSection from "./components/AudienceSection";
import HelpModal from "./components/HelpModal";

/* ============================================================================
 * DATA CONSTANTS & MAPPING
 * ============================================================================ */

/** 
 * 4 Feature Cards for "ARE YOU A FRESHER ?" Section
 */
const CORPORATE_FEATURES = [
  {
    icon: goldenCheckbox,
    title: (
      <>
        Work on real company<br />
        projects
      </>
    ),
  },
  {
    icon: goldenProfile,
    title: (
      <>
        Learn from experienced<br />
        professionals
      </>
    ),
  },
  {
    icon: goldenUpparrow,
    title: "Develop problem-solving skills",
  },
  {
    icon: goldenJob,
    title: (
      <>
        Gain practical industry<br />
        experience
      </>
    ),
  },
];

/**
 * 4 Audience Cards for "Who This Is For?" Section
 */
const CORPORATE_AUDIENCE_CARDS = [
  {
    icon: GraduationCap,
    title: "COLLEGE STUDENTS / RECENT GRADUATES",
    subtitle: "Transition smoothly from campus life to a corporate career.",
    highlight: true,
  },
  {
    icon: ArrowLeftRight,
    title: "CAREER SWITCHERS",
    subtitle: "Moving into tech from a different domain? We provide the structural foundation you need.",
    highlight: true,
  },
  {
    icon: Zap,
    title: "STRUGGLING WITH NO EXPERIENCE",
    subtitle: "For those who don't have, but want to lead the next generation of digital products.",
    highlight: true,
  },
  {
    icon: Briefcase,
    title: "WANT REAL INDUSTRY EXPOSURE",
    subtitle: "Get hands-on experience that prepares you for the workplace, not just the classroom.",
    highlight: true,
  },
];

/* ============================================================================
 * MAIN CORPORATE LAUNCHPAD COMPONENT
 * ============================================================================ */
const CorporateLaunchpad = () => {
  const navigate = useNavigate();
  // Modal state management
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Set document title and metadata for SEO
  useEffect(() => {
    document.title = "Premium Corporate Launchpad | HireShala";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Join the HireShala Premium Corporate Launchpad to kickstart your career. Work on real projects, learn from professionals, and secure your place in tech."
      );
    }
  }, []);

  // Modal Handlers
  const handleOpenHelp = () => {
    setIsModalOpen(true);
  };

  const handleCloseHelp = () => {
    setIsModalOpen(false);
  };

  const handleExploreClick = () => {
    navigate("/student-signup");
  };

  return (
    <div className="relative bg-[#F5F9FD] min-h-screen pb-5 overflow-x-clip font-sans">

      <section id="hero-section">
        <PremiumHero
          badgeText="TRUSTED BY STUDENTS PREFERRED BY COMPANIES."
          titleText="Real Outcome comes from Real Work"
          highlightText={
            <>
              <span style={{ fontStyle: "italic" }} className="italic font-bold">
                Premium
              </span>{" "}
              Corporate Launchpad.
            </>
          }
          description={
            <>
              Gain Premium access to Corporate Launchpad Program, guided learning, and Real work opportunities
              <br className="hidden sm:inline" /> that create real career impact
            </>
          }
          onHelpClick={handleOpenHelp}
        />
      </section>

      {/* SECTION 2: FRESHER SECTION */}
      <section id="fresher-section" className="w-full my-6 md:my-10">
        <FeatureCardsSection
          theme="dark"
          badgeText="12 Month Program"
          headingPrefix="ARE YOU A"
          headingHighlight="FRESHER ?"
          description="Struggling to land your first job? No Problem. Enroll in the Corporate Launchpad Program and work with our trusted industry partners."
          ctaText="Explore More"
          ctaOnClick={handleExploreClick}
          cards={CORPORATE_FEATURES}
        />
        
      </section>


      <section id="audience-section" className="mt-6 md:mt-10">
        <AudienceSection
          layout="centered"
          heading="Who This Is For?"
          description="The Launchpad is designed for high potential individuals ready to make a significant impact in the tech industry."
          cards={CORPORATE_AUDIENCE_CARDS}
        />
      </section>

  <div className="fixed right-6 sm:right-10 md:right-16 bottom-16 sm:bottom-24 md:bottom-32 z-50 pointer-events-auto">
        <button
          type="button"
          onClick={handleOpenHelp}
          className="inline-flex items-center  justify-center bg-[#e3b224] hover:bg-[#f0c33a] text-[#00174B] font-hanken font-extrabold px-6 sm:px-8 py-3.5 sm:py-4 rounded-[16px] shadow-[0_8px_25px_rgba(227,178,36,0.5)] border border-amber-300/40 hover:scale-[1.05] active:scale-[0.97] transition-all duration-200 cursor-pointer select-none focus:outline-none text-sm sm:text-base whitespace-nowrap"
        >
          Need Help ?
        </button>
      </div>
      <HelpModal
        isOpen={isModalOpen}
        onClose={handleCloseHelp}
        defaultProgram="Corporate Launchpad"
      />

    </div>
  );
};

export default CorporateLaunchpad;
