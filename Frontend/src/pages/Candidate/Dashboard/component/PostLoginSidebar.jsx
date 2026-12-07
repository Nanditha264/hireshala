import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  GraduationCap,
  Briefcase,
  Star,
  Headset,
  FileText,
  Settings,
  ChevronDown,
  Menu,
  Crown,
  ShieldCheck,
  Copy,
  Check,
} from "lucide-react";
import Logo from "../../../../assets/images/Hireshala_Logo.svg";
import ProgramDisabledModal from "../../../../components/ProgramDisabledModal";
import { useCandidateProfile } from "../../../../hooks/useCandidateProfile";

/* --- PURE STYLE HELPERS --- */
function getItemClass(open, isPremiumTheme, isActive) {
  const layoutClass = open ? "w-full px-4" : "w-[48px] justify-center";
  let themeClass = "text-[#0D2357] font-semibold hover:bg-[#F3F6FD]";

  if (isPremiumTheme) {
    themeClass = isActive ? "bg-white/20 text-white" : "text-white hover:bg-white/10";
  } else if (isActive) {
    themeClass = "bg-[#EDF3FF] text-[#1E40AF]";
  }

  return `flex items-center gap-3 h-[48px] rounded-[12px] font-semibold text-[15px] transition-colors ${layoutClass} ${themeClass}`;
}

function getIconClass(isPremiumTheme, isActive) {
  if (isPremiumTheme) return "text-white shrink-0";
  if (isActive) return "text-[#1E40AF] shrink-0";
  return "text-[#0F3E8E] shrink-0";
}

function getSubLinkClass(isPremiumTheme, isSubActive) {
  if (isPremiumTheme && isSubActive) return "font-semibold text-[#FACC15] bg-[#FACC15]/15 md:bg-[#FACC15]/20";
  if (isPremiumTheme) return "font-medium text-[#A87A1A] bg-transparent hover:text-[#CA8A04]";
  if (isSubActive) return "font-semibold text-[#CA8A04] bg-transparent md:bg-[#FEF7E6]";
  return "font-medium text-[#CA8A04B8] bg-transparent md:hover:bg-[#FEF7E6] hover:text-[#CA8A04]";
}

function getGoPremiumBoxClass(open, isGoPremiumOpen) {
  if (!open) return "w-[48px] h-[48px] items-center justify-center";
  if (isGoPremiumOpen) return "w-full px-4 py-3";
  return "w-full h-[48px] px-4 justify-center";
}

/* --- MODULAR SUB-COMPONENTS --- */

function SidebarHeader({ open, isPremiumTheme, toggle }) {
  const bgClass = isPremiumTheme ? "bg-[#06328A]" : "bg-[#012C95]";
  const flexClass = open ? "px-5 justify-between gap-4" : "justify-center";

  return (
    <div className={`${bgClass} h-[64px] lg:h-[80px] flex items-center ${flexClass}`}>
      {open && (
        <Link to="/student/dashboard" className="flex-1">
          <img src={Logo} alt="Hireshala" className="h-[38px] w-auto object-contain" />
        </Link>
      )}
      <button
        type="button"
        onClick={toggle}
        className="text-white cursor-pointer shrink-0"
        aria-label={open ? "Collapse Sidebar" : "Expand Sidebar"}
      >
        <Menu size={22} />
      </button>
    </div>
  );
}

function PremiumProgramSection({
  open,
  isGoPremiumOpen,
  setIsGoPremiumOpen,
  toggle,
  isPremiumTheme,
  handleNavClick,
  pathname,
}) {
  const isInternshipEnrolled = (() => {
    try {
      const isEnrolledFlag = localStorage.getItem("internshipProgramEnrolled") === "true";
      const hasEnrollmentData = Boolean(localStorage.getItem("internshipEnrollment"));
      return isEnrolledFlag || hasEnrollmentData;
    } catch {
      return false;
    }
  })();

  const subLinks = [
    {
      to: isInternshipEnrolled
        ? "/student/go-premium/internship-program/enrolled"
        : "/student/go-premium/internship-program",
      label: "Internship Program",
    },
    { to: "/student/go-premium/corporate-launchpad", label: "Corporate Launchpad" },
  ];

  const handleBtnClick = () => {
    if (open) {
      setIsGoPremiumOpen(!isGoPremiumOpen);
    } else {
      toggle();
    }
  };

  return (
    <div
      style={{
        border: "2px solid #FACC15",
        borderRadius: "16px",
        backgroundColor: isPremiumTheme ? "#06328A" : "#FFFFFF",
      }}
      className={`flex flex-col transition-all shrink-0 mt-2 ${getGoPremiumBoxClass(open, isGoPremiumOpen)}`}
    >
      <button
        type="button"
        onClick={handleBtnClick}
        title="Premium Program"
        className={`flex items-center bg-transparent border-0 p-0 shadow-none cursor-pointer ${open ? "justify-between w-full h-[24px]" : "justify-center"
          }`}
      >
        <div className="flex items-center gap-3">
          <Crown
            size={20}
            className="fill-[#FACC15] text-[#CA8A04] shrink-0 !w-[20px] !h-[20px]"
          />
          {open && (
            <span className="font-semibold text-[16px] leading-[24px] text-[#CA8A04]">
              Premium Program
            </span>
          )}
        </div>
        {open && (
          <ChevronDown
            size={16}
            strokeWidth={3}
            className={`text-[#CA8A04] shrink-0 !w-[16px] !h-[16px] transition-transform duration-200 ${isGoPremiumOpen ? "rotate-180" : ""
              }`}
          />
        )}
      </button>

      {open && isGoPremiumOpen && (
        <div className="flex flex-col mt-3 w-full">
          {subLinks.map((subLink) => {
            const isSubActive =
              pathname.includes(subLink.to) ||
              (subLink.to.includes("internship-program") &&
                (pathname.includes("internship-program") ||
                pathname.includes(subLink.to) ||
              (subLink.to.includes("corporate-launchpad") &&
                pathname.includes("corporate-launchpad")) ||
                  pathname.includes("/student/internship-enrollment")));

            return (
              <Link
                key={subLink.to}
                to={subLink.to}
                onClick={handleNavClick}
                className={`flex items-center w-full pl-[30px] pr-2 py-1.5 rounded-full text-[14px] leading-[20px] transition-colors ${getSubLinkClass(
                  isPremiumTheme,
                  isSubActive
                )}`}
              >
                {subLink.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* --- MAIN COMPONENT --- */

export default function PostLoginSidebar({ isOpen, onToggle }) {
  const location = useLocation();
  const path = location.pathname;

  const isPremiumProgram =
    path.includes("/go-premium") ||
    path.includes("/internship-enrollment") ||
    path.includes("/internship-program") ||
    path.includes("/student/premium/internship-program") ||
    path.includes("/candidate/premium/internship-program");
    path.includes("/candidate/premium/internship-program") ||
    path.includes("/corporate-launchpad");

  const isPremiumTheme =
    path.includes("/internship-program") ||
    path.includes("/student/premium/internship-program/apply") ||
    path.includes("/candidate/premium/internship-program/apply") ||
    path.includes("corporate-launchpad") ||
    path.includes("/student/internship-enrollment");

  const [disabledModalState, setDisabledModalState] = React.useState({
    isOpen: false,
    programName: '',
    message: ''
  });

  const [internalOpen, setInternalOpen] = React.useState(false);
  const [isGoPremiumOpen, setIsGoPremiumOpen] = React.useState(false);

  const toggle = React.useCallback(() => {
    if (onToggle) {
      onToggle();
    } else {
      setInternalOpen((prev) => !prev);
    }
  }, [onToggle]);

  const open = isOpen === undefined ? internalOpen : isOpen;

  React.useEffect(() => {
    const handleCustomToggle = () => toggle();
    window.addEventListener("toggle-sidebar", handleCustomToggle);
    return () => window.removeEventListener("toggle-sidebar", handleCustomToggle);
  }, [toggle]);

  React.useEffect(() => {
    const isPrem =
      path.includes("/go-premium") ||
      path.includes("/internship-enrollment") ||
      path.includes("/internship-program") ||
      path.includes("/student/premium/internship-program") ||
      path.includes("/candidate/premium/internship-program");
      path.includes("/candidate/premium/internship-program") ||
      path.includes("/corporate-launchpad");
    if (isPrem) {
      setIsGoPremiumOpen(true);
    } else {
      setIsGoPremiumOpen(false);
    }
  }, [path]);

  const isDashboardActive = path === "/student/dashboard" || path === "/student" || path === "/student/";
  const isManagedHiring = path.includes("/premium-opportunities");
  const isInternshipsActive =
    !isManagedHiring &&
    !isPremiumProgram &&
    (path.includes("/internships") ||
      (path.includes("/internship") && !path.includes("/internship-program")));
  const isJobsActive = !isManagedHiring && (path.includes("/job-openings") || (path.includes("/job") && !path.includes("/internship")));
  const isCareerGuidanceActive = path.includes("/career-support") || path.includes("/career-guidance");
  const isApplicationsActive = path.includes("/applications");
  const isSettingsActive = path.includes("/settings");
  const [copiedId, setCopiedId] = React.useState(false);
  const { profile, isLoading: isProfileLoading } = useCandidateProfile();
  const studentId = profile.studentId;

  const handleCopyId = (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    if (studentId) {
      void navigator.clipboard.writeText(studentId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  const handleNavClick = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768 && open) {
      toggle();
    }
  };

  const navItems = [
    {
      to: "/student/dashboard",
      label: "Dashboard",
      Icon: LayoutDashboard,
      isActive: isDashboardActive,
    },
    {
      to: "/student/opportunities/internships",
      label: "Internships",
      Icon: GraduationCap,
      isActive: isInternshipsActive,
    },
    {
      to: "/student/opportunities/job-openings",
      label: "Job Openings",
      Icon: Briefcase,
      isActive: isJobsActive,
    },
    {
      to: "/student/premium-opportunities",
      label: "Premium Opportunities",
      Icon: Star,
      isActive: isManagedHiring,
      isPremium: true,
      badge: "PRO",
    },
    {
      to: "/student/career-support",
      label: "Career Support",
      Icon: Headset,
      isActive: isCareerGuidanceActive,
    },
    {
      to: "/student/applications",
      label: "Applications",
      Icon: FileText,
      isActive: isApplicationsActive,
    },
  ];

  const asideClass = `fixed lg:sticky top-0 left-0 h-screen overflow-y-auto no-scrollbar ${isPremiumTheme ? "bg-[#06328A] border-[#1B3A8A]" : "bg-[#FFFFFF] border-[#44465366]"
    } flex flex-col justify-between z-40 shrink-0 border-r transition-all duration-300 ${open
      ? "translate-x-0 w-[280px] sm:w-[304px] shadow-2xl rounded-r-[24px] lg:rounded-none"
      : "-translate-x-full lg:translate-x-0 w-0 lg:w-[80px] opacity-0 lg:opacity-100 pointer-events-none lg:pointer-events-auto"
    }`;

  return (
    <>
      {open && (
        <div
          onClick={toggle}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden transition-opacity duration-300"
          aria-hidden="true"
        />
      )}

      <aside className={asideClass}>
        <div className="w-full">
          <SidebarHeader open={open} isPremiumTheme={isPremiumTheme} toggle={toggle} />

          <nav className={`min-h-[299px] mt-[16px] flex flex-col gap-2 ${open ? "w-full px-4" : "w-full items-center"}`}>
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={handleNavClick}
                title={item.label}
                className={getItemClass(open, isPremiumTheme, item.isActive)}
              >
                <item.Icon size={20} className={getIconClass(isPremiumTheme, item.isActive)} />
                {open && (
                  <div className="flex items-center justify-between flex-1 min-w-0">
                    <span className="h-[24px] flex items-center truncate">{item.label}</span>
                    {item.badge && (
                      <span className="ml-[1px] px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-wider bg-gradient-to-r from-amber-400 to-yellow-500 text-white shadow-xs shrink-0">
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </Link>
            ))}

            <PremiumProgramSection
              open={open}
              isGoPremiumOpen={isGoPremiumOpen}
              setIsGoPremiumOpen={setIsGoPremiumOpen}
              toggle={toggle}
              isPremiumTheme={isPremiumTheme}
              handleNavClick={handleNavClick}
              pathname={path}
    
            />
          </nav>
        </div>

        <div className={`border-t border-gray-100 ${open ? "p-4 space-y-2.5" : "p-3 flex flex-col items-center gap-2"}`}>
          <Link
            to="/student/settings"
            onClick={handleNavClick}
            title="Settings"
            className={getItemClass(open, isPremiumTheme, isSettingsActive)}
          >
            <Settings size={20} className={getIconClass(isPremiumTheme, isSettingsActive)} />
            {open && "Settings"}
          </Link>

          {open ? (
            <div className="px-3 py-2 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50/40 border border-blue-200/70 flex items-center justify-between text-xs transition-all hover:border-blue-300 shadow-2xs">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-6 h-6 rounded-md bg-blue-600 text-white flex items-center justify-center shrink-0">
                  <ShieldCheck size={13} />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider leading-none">
                    Student ID
                  </span>
                  <span className="font-mono font-bold text-xs text-[#003996] truncate mt-0.5">
                    {isProfileLoading ? "Loading..." : studentId || "Unavailable"}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyId}
                disabled={isProfileLoading || !studentId}
                className="p-1 rounded-md text-slate-400 hover:text-blue-600 hover:bg-white transition-all cursor-pointer shrink-0"
                title={isProfileLoading ? "Loading Student ID" : "Copy Student ID"}
              >
                {copiedId ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleCopyId}
              disabled={isProfileLoading || !studentId}
              title={
                isProfileLoading
                  ? "Loading Student ID"
                  : `Student ID: ${studentId || "Unavailable"}`
              }
              className="w-10 h-10 rounded-xl bg-blue-50 text-[#003996] flex items-center justify-center border border-blue-200/70 hover:bg-blue-100 transition-colors cursor-pointer"
            >
              {copiedId ? <Check size={16} className="text-emerald-600" /> : <ShieldCheck size={18} />}
            </button>
          )}
        </div>
      </aside>

      <ProgramDisabledModal
        isOpen={disabledModalState.isOpen}
        onClose={() =>
          setDisabledModalState((prev) => ({ ...prev, isOpen: false }))
        }
        programName={disabledModalState.programName}
        message={disabledModalState.message}
      />
    </>
  );
}