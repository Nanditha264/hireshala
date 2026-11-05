import React, { useState, useEffect, useRef } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Menu, Bell } from 'lucide-react';
import ManagedHiringSidebar from '../../components/layout/Sidebar/ManagedHiringSidebar';
import hireshalaLogo from '../../assets/icons/Company/hireshala_logo.svg';

export default function ManagedHiringPortalLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard-overview');
  const mainRef = useRef(null);
  const location = useLocation();

  // Scroll spy inside mainRef container to highlight active section in sidebar
  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;

    const sectionIds = [
      'dashboard-overview',
      'monthly-hr-performance',
      'individual-hr-performance',
      'needs-attention',
      'hr-leaderboard',
      'target-setting-history',
    ];

    const handleScroll = () => {
      const scrollY = mainEl.scrollTop;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop - 40;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    mainEl.addEventListener('scroll', handleScroll, { passive: true });
    return () => mainEl.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectSection = (sectionId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="h-screen w-full flex flex-col overflow-hidden bg-[#F8FAFC] font-['Inter',sans-serif] text-slate-800 antialiased select-none">
      {/* 1. Full-Width Topbar (Official HireShala Brand Header) */}
      <header className="sticky top-0 z-40 w-full h-16 bg-[#012C95] border-b border-[#002A6A] shadow-xs flex items-center justify-between px-4 sm:px-6 lg:px-8 shrink-0">
        {/* Left: Mobile hamburger + hireshala_logo.svg + Portal Pill */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            className="md:hidden p-1.5 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Open sidebar menu"
          >
            <Menu size={20} />
          </button>

          <Link to="/managed-hiring-dashboard" className="flex items-center gap-2.5">
            <img
              src={hireshalaLogo}
              alt="HireShala"
              className="w-[140px] sm:w-[300px] h-auto max-h-8 object-contain object-left shrink-0"
            />
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-white/15 text-white border border-white/20 tracking-wide">
              Managed Hiring
            </span>
          </Link>
        </div>

        {/* Right: Notifications & Logged-in Profile */}
        <div className="flex items-center gap-3 sm:gap-4 text-white">
          {/* Notification Bell */}
          <button
            type="button"
            className="relative p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Notifications"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-rose-400 ring-2 ring-[#012C95]"></span>
          </button>

          {/* HR Manager Profile */}
          <div className="flex items-center gap-2.5 pl-2 border-l border-white/20">
            <div className="w-8 h-8 rounded-full bg-white/20 text-white font-bold text-xs flex items-center justify-center border border-white/30 shadow-2xs">
              VS
            </div>
            <div className="hidden sm:block text-left leading-tight">
              <p className="text-xs font-semibold text-white">Vikram Sharma</p>
              <p className="text-[10px] text-white/70">HR Manager</p>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Main Body: Clean Sidebar + Content Area */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Desktop Sidebar (Clean, No Duplicate Logos or Profiles) */}
        <ManagedHiringSidebar
          isCollapsed={isCollapsed}
          onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
          isMobileOpen={isMobileOpen}
          onCloseMobile={() => setIsMobileOpen(false)}
          activeSection={activeSection}
          onSelectSection={handleSelectSection}
        />

        {/* Scrollable Main Content Container */}
        <main
          ref={mainRef}
          className="flex-1 w-full h-full p-4 sm:p-6 lg:p-7 overflow-y-auto overflow-x-hidden"
        >
          <div className="max-w-[1400px] w-full mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
