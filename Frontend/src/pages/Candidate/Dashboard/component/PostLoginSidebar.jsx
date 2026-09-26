import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  Calendar,
  FileText,
  Settings,
  Star,
  ChevronDown,
  Menu,
  UserRoundCheck,
} from "lucide-react";import Logo from "../../../../assets/images/Hireshala_Logo.svg";

/* --- PURE STYLE HELPERS --- */
function getItemClass(open, isPremiumTheme, isActive) {
  const layoutClass = open ? "w-full px-4" : "w-[48px] justify-center";
  let themeClass = "text-[#4B5563] font-medium hover:bg-[#F3F4F6]";

  if (isPremiumTheme) {
    themeClass = "text-white hover:bg-white/10";
  } else if (isActive) {
    themeClass = "bg-[#EDF3FF] text-[#1E40AF]";
  }

  return `flex items-center gap-3 h-[48px] rounded-[12px] font-semibold text-[15px] transition-colors ${layoutClass} ${themeClass}`;
}

function getIconClass(isPremiumTheme, isActive) {
  if (isPremiumTheme) return "text-white shrink-0";
  if (isActive) return "text-[#1E40AF] shrink-0";
  return "text-[#4B5563] shrink-0";
}

function getOppBtnThemeClass(isPremiumTheme, isOppActive) {
  if (isPremiumTheme) return "text-white hover:bg-white/10";
  if (isOppActive) return "text-[#1E40AF]";
  return "text-[#4B5563] hover:bg-[#F3F4F6]";
}

function getOppTextThemeClass(isPremiumTheme, isOppActive) {
  if (isOppActive) return "text-[#1E40AF] font-semibold";
  if (isPremiumTheme) return "text-white";
  return "text-[#4B5563]";
}

function getOppSubLinkClass(isPremiumTheme, isActive) {
  if (isPremiumTheme) return "font-normal text-white";
  if (isActive) return "font-bold text-[#1E40AF]";
  return "font-normal text-[#4B5563] hover:text-[#1E40AF]";
}

function getSubLinkClass(isPremiumTheme, isSubActive) {
  if (isPremiumTheme && isSubActive) return "font-semibold text-[#CA8A04] bg-transparent";
  if (isPremiumTheme) return "font-medium text-[#A87A1A] bg-transparent hover:text-[#CA8A04]";
  if (isSubActive) return "font-semibold text-[#CA8A04] bg-transparent md:bg-[#FEF7E6]";
  return "font-medium text-[#CA8A04B8] bg-transparent md:hover:bg-[#FEF7E6] hover:text-[#CA8A04]";
}

function getGoPremiumBoxClass(open, isGoPremiumOpen) {
  if (!open) return "w-[48px] h-[48px] items-center justify-center";
  if (isGoPremiumOpen) return "w-full px-4 py-3";
  return "w-full h-[48px] px-4 justify-center";
}

/* --- MODULAR SUB-COMPONENTS TO ELIMINATE COGNITIVE COMPLEXITY --- */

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

function OpportunitiesDropdown({
  open,
  isOppActive,
  isPremiumTheme,
  isOpportunitiesOpen,
  setIsOpportunitiesOpen,
  toggle,
  handleNavClick,
  isInternshipsActive,
  isJobsActive,
}) {
  const containerWidth = open ? "w-full" : "w-[48px]";
  const bgStyle = isOppActive ? "bg-[#EDF3FF]" : "bg-transparent";

  const handleBtnClick = () => {
    if (open) {
      setIsOpportunitiesOpen(!isOpportunitiesOpen);
    } else {
      toggle();
    }
  };

  return (
    <div className={`flex flex-col rounded-[16px] transition-colors ${containerWidth} ${bgStyle}`}>
      <button
        type="button"
        onClick={handleBtnClick}
        title="Opportunities"
        className={`flex items-center h-[48px] rounded-[12px] font-medium text-[15px] cursor-pointer ${getOppBtnThemeClass(
          isPremiumTheme,
          isOppActive
        )} transition-colors ${open ? "justify-between w-full px-4" : "justify-center w-[48px]"}`}
      >
        <div className="flex items-center gap-3 h-[24px]">
          <Briefcase size={20} className={getIconClass(isPremiumTheme, isOppActive)} />
          {open && (
            <span className={`h-[24px] flex items-center font-medium ${getOppTextThemeClass(isPremiumTheme, isOppActive)}`}>
              Opportunities
            </span>
          )}
        </div>
        {open && (
          <ChevronDown
            size={16}
            className={`${getIconClass(isPremiumTheme, isOppActive)} transition-transform duration-200 ${isOpportunitiesOpen ? "rotate-180" : ""
              }`}
          />
        )}
      </button>

      {open && isOpportunitiesOpen && (
        <div className="flex flex-col gap-2.5 pl-[48px] pb-4 pt-1">
          <Link
            to="/student/opportunities/internships"
            onClick={handleNavClick}
            className={`text-[15px] transition-colors ${getOppSubLinkClass(isPremiumTheme, isInternshipsActive)}`}
          >
            Internships
          </Link>
          <Link
            to="/student/opportunities/job-openings"
            onClick={handleNavClick}
            className={`text-[15px] transition-colors ${getOppSubLinkClass(isPremiumTheme, isJobsActive)}`}
          >
            Job Openings
          </Link>
        </div>
      )}
    </div>
  );
}

function GoPremiumSection({
  open,
  isGoPremiumOpen,
  setIsGoPremiumOpen,
  toggle,
  isPremiumTheme,
  handleNavClick,
  pathname,
}) {
  const subLinks = [
    { to: "/student/go-premium/internship-program", label: "Internship Program" },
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
        title="Go Premium"
        className={`flex items-center bg-transparent border-0 p-0 shadow-none cursor-pointer ${open ? "justify-between w-full h-[24px]" : "justify-center"
          }`}
      >
        <div className="flex items-center gap-3">
          <Star
            size={18}
            strokeWidth={0}
            className="fill-[#FACC15] text-[#FACC15] shrink-0 !w-[18px] !h-[18px] !p-0 !bg-transparent !rounded-none !border-0 !shadow-none"
          />
          {open && (
            <span className="font-semibold text-[18px] leading-[24px] text-[#CA8A04]">
              Go Premium
            </span>
          )}
        </div>
        {open && (
          <ChevronDown
            size={16}
            strokeWidth={3}
            className={`text-[#CA8A04] shrink-0 !w-[16px] !h-[16px] !p-0 !bg-transparent !rounded-none !border-0 !shadow-none transition-transform duration-200 ${isGoPremiumOpen ? "rotate-180" : ""
              }`}
          />
        )}
      </button>

      {open && isGoPremiumOpen && (
        <div className="flex flex-col mt-3 w-full">
          {subLinks.map((subLink) => (
            <Link
              key={subLink.to}
              to={subLink.to}
              onClick={handleNavClick}
              className={`flex items-center w-full pl-[30px] pr-2 py-1.5 rounded-full text-[14px] leading-[20px] transition-colors ${getSubLinkClass(
                isPremiumTheme,
                pathname.includes(subLink.to)
              )}`}
            >
              {subLink.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

/* --- MAIN COMPONENT --- */

export default function PostLoginSidebar({ isOpen, onToggle }) {
  const location = useLocation();
  const path = location.pathname;

  const isPremiumTheme =
    path.includes("/student/go-premium/internship-program") ||
    path.includes("/candidate/premium/internship-program/apply") ||
    path.includes("/student/go-premium/corporate-launchpad");

  const [isOpportunitiesOpen, setIsOpportunitiesOpen] = React.useState(false);
  const [isGoPremiumOpen, setIsGoPremiumOpen] = React.useState(false);
  const [internalOpen, setInternalOpen] = React.useState(false);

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
    const isOpp = path.includes("/opportunities") || path.includes("/internships") || path.includes("/job-openings");
    const isPrem = path.includes("/go-premium");

    if (isOpp) {
      setIsOpportunitiesOpen(true);
      setIsGoPremiumOpen(false);
    } else if (isPrem) {
      setIsGoPremiumOpen(true);
      setIsOpportunitiesOpen(false);
    } else {
      setIsGoPremiumOpen(false);
    }
  }, [path]);

  const isDashboardActive = path === "/student/dashboard" || path === "/student" || path === "/student/";
  const isInternshipsActive = path.includes("/internships");
  const isJobsActive = path.includes("/job-openings");
  const isOppActive = isInternshipsActive || isJobsActive;
  const isCareerGuidanceActive = path.includes("/career-support");
  const isApplicationsActive = path.includes("/applications");
  const isSettingsActive = path.includes("/settings");
  const isManagedHiring = path.includes("/managed-hiring");
      const handleNavClick = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768 && open) {
      toggle();
    }
  };

  const navItems = [
    { to: "/student/dashboard", label: "Dashboard", Icon: LayoutDashboard, isActive: isDashboardActive },
    {
      to: "/student/managed-hiring",
      label: "Managed Hiring",
      Icon: UserRoundCheck,
      isActive: isManagedHiring,
    },    { to: "/student/career-support", label: "Career Support", Icon: Calendar, isActive: isCareerGuidanceActive },
    { to: "/student/applications", label: "Applications", Icon: FileText, isActive: isApplicationsActive },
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
            <Link
              to={navItems[0].to}
              onClick={handleNavClick}
              title={navItems[0].label}
              className={getItemClass(open, isPremiumTheme, navItems[0].isActive)}
            >
              <LayoutDashboard size={20} className={getIconClass(isPremiumTheme, navItems[0].isActive)} />
              {open && <span className="h-[24px] flex items-center">{navItems[0].label}</span>}
            </Link>

            <OpportunitiesDropdown
              open={open}
              isOppActive={isOppActive}
              isPremiumTheme={isPremiumTheme}
              isOpportunitiesOpen={isOpportunitiesOpen}
              setIsOpportunitiesOpen={setIsOpportunitiesOpen}
              toggle={toggle}
              handleNavClick={handleNavClick}
              isInternshipsActive={isInternshipsActive}
              isJobsActive={isJobsActive}
            />

            {navItems.slice(1).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={handleNavClick}
                title={item.label}
                className={getItemClass(open, isPremiumTheme, item.isActive)}
              >
                <item.Icon size={20} className={getIconClass(isPremiumTheme, item.isActive)} />
                {open && <span className="h-[24px] flex items-center">{item.label}</span>}
              </Link>
            ))}

            <GoPremiumSection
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

        <div className={`border-t border-gray-100 ${open ? "p-4" : "p-4 flex justify-center"}`}>
          <Link
            to="/candidate/settings"
            onClick={handleNavClick}
            title="Settings"
            className={getItemClass(open, isPremiumTheme, isSettingsActive)}
          >
            <Settings size={20} className={getIconClass(isPremiumTheme, isSettingsActive)} />
            {open && "Settings"}
          </Link>
        </div>
      </aside>
    </>
  );
}