import {
  LayoutDashboard,
  Users2,
  UserCheck,
  AlertTriangle,
  Trophy,
  Target,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';

/**
 * Job Manager Portal Sidebar Navigation
 */
export default function ManagedHiringSidebar({
  isCollapsed = false,
  onToggleCollapse,
  isMobileOpen = false,
  onCloseMobile,
  activeSection = 'dashboard-overview',
  onSelectSection,
}) {
  const menuItems = [
    {
      id: 'dashboard-overview',
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      id: 'monthly-hr-performance',
      label: 'HR Team Performance',
      icon: Users2,
    },
    {
      id: 'individual-hr-performance',
      label: 'Individual Review',
      icon: UserCheck,
    },
    {
      id: 'needs-attention',
      label: 'Needs Attention',
      icon: AlertTriangle,
    },
    {
      id: 'hr-leaderboard',
      label: 'Performance Board',
      icon: Trophy,
    },
    {
      id: 'target-setting-history',
      label: 'Target History',
      icon: Target,
    },
  ];

  const handleNavClick = (sectionId) => {
    if (onSelectSection) {
      onSelectSection(sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200/80 select-none">
      {/* Sidebar Collapse Toggle Header */}
      <div
        className={`px-3 py-3 hidden md:flex items-center ${
          isCollapsed ? 'justify-center' : 'justify-between'
        } border-b border-slate-100`}
      >
        {!isCollapsed && (
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
            Job Manager
          </span>
        )}
        <button
          type="button"
          onClick={onToggleCollapse}
          className="p-1.5 rounded-lg text-slate-400 hover:text-[#003996] hover:bg-blue-50/80 transition-all cursor-pointer"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
        </button>
      </div>

      {/* Mobile Drawer Close Header */}
      <div className="flex md:hidden items-center justify-between px-4 py-3 border-b border-slate-100">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Job Manager</span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar menu"
          className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
        >
          <X size={18} />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 flex flex-col gap-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              title={isCollapsed ? item.label : undefined}
              className={`
                group flex items-center rounded-xl font-medium transition-all duration-150 cursor-pointer
                ${
                  isCollapsed
                    ? 'justify-center w-11 h-11 mx-auto px-0'
                    : 'w-full gap-3 px-3 py-2.5 text-[13.5px]'
                }
                ${
                  isActive
                    ? isCollapsed
                      ? 'bg-blue-50 text-[#003996] ring-1 ring-blue-200/70 font-semibold'
                      : 'bg-blue-50/80 text-[#003996] font-semibold border-l-[3.5px] border-[#003996]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#003996]'
                }
              `}
            >
              <Icon
                size={18}
                className={`shrink-0 transition-colors ${
                  isActive ? 'text-[#003996]' : 'text-slate-400 group-hover:text-[#003996]'
                }`}
              />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </button>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:block shrink-0 h-full transition-all duration-200 ease-in-out ${
          isCollapsed ? 'w-[68px]' : 'w-[230px]'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar backdrop"
          className="md:hidden fixed inset-0 z-50 h-full w-full border-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
          onClick={onCloseMobile}
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-2xl transform transition-transform duration-200 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </div>
    </>
  );
}

