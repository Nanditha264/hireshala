import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutGrid,
  FileText,
  List,
  Star,
  Check,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

const RecruiterManageHiringSidebar = ({ closeSidebar, isCollapsed = false, onToggleCollapse }) => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/recruiter-manage-hiring/dashboard', icon: LayoutGrid },
    { name: 'Jobs & Internships', path: '/recruiter-manage-hiring/jobs', icon: FileText },
    { name: 'Applications', path: '/recruiter-manage-hiring/applications', icon: List },
    { name: 'Shortlisted', path: '/recruiter-manage-hiring/shortlisted', icon: Star },
    { name: 'Selected', path: '/recruiter-manage-hiring/selected', icon: Check },
  ];

  const checkIsActive = (itemPath) => {
    if (itemPath === '/recruiter-manage-hiring/shortlisted') {
      return (
        location.pathname === '/recruiter-manage-hiring/shortlisted' ||
        location.pathname === '/recruiter-manage-hiring/candidates'
      );
    }
    if (itemPath === '/recruiter-manage-hiring/jobs') {
      return (
        location.pathname === '/recruiter-manage-hiring/jobs' ||
        location.pathname.startsWith('/recruiter-manage-hiring/jobs/') ||
        location.pathname === '/recruiter-manage-hiring/internships' ||
        location.pathname.startsWith('/recruiter-manage-hiring/internships/')
      );
    }
    return location.pathname === itemPath;
  };

  return (
    <div
      className={`h-full bg-white border-r border-slate-200/80 overflow-y-auto overflow-x-hidden shrink-0 flex flex-col justify-between transition-all duration-300 ease-in-out ${
        isCollapsed ? 'w-[74px]' : 'w-[280px] lg:w-[304px]'
      }`}
    >
      {/* Top Section */}
      <div>
        {/* Toggle Collapse Button Header (Desktop only) */}
        {onToggleCollapse && (
          <div
            className={`px-3 pt-3 pb-2 hidden md:flex items-center ${
              isCollapsed ? 'justify-center' : 'justify-between'
            } border-b border-slate-100/80`}
          >
            {!isCollapsed && (
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">
                Navigation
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
        )}

        {/* Navigation Links */}
        <nav className="py-4 px-2.5 flex flex-col gap-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = checkIsActive(item.path);
            return (
              <NavLink
                key={item.name}
                to={item.path}
                title={isCollapsed ? item.name : undefined}
                onClick={() => {
                  if (closeSidebar) closeSidebar();
                }}
                className={`
                  group flex items-center rounded-xl font-medium transition-all duration-150
                  ${
                    isCollapsed
                      ? 'justify-center w-11 h-11 mx-auto px-0'
                      : 'w-full gap-3 px-3.5 py-3 text-[14px] sm:text-[15px]'
                  }
                  ${
                    isActive
                      ? isCollapsed
                        ? 'bg-blue-50 text-[#003996] ring-1 ring-blue-200/70 shadow-2xs font-semibold'
                        : 'bg-gradient-to-r from-blue-50 to-indigo-50/40 text-[#003996] font-semibold border-l-[3.5px] border-[#003996] shadow-2xs'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#003996]'
                  }
                `}
              >
                <Icon
                  size={20}
                  className={`transition-colors shrink-0 ${
                    isActive ? 'text-[#003996]' : 'text-slate-400 group-hover:text-[#003996]'
                  }`}
                />
                {!isCollapsed && <span className="flex-1 truncate">{item.name}</span>}
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default RecruiterManageHiringSidebar;
