import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Handshake,
  Settings
} from 'lucide-react';

const RecruiterSidebar = ({ closeSidebar }) => {

  const menuItems = [
    { name: 'Dashboard', path: '/recruiter/dashboard', icon: LayoutDashboard },
    { name: 'Jobs', path: '/recruiter/jobs', icon: Briefcase },
    { name: 'Internships', path: '/recruiter/internships', icon: Briefcase },
    { name: 'Candidates & Interviews', path: '/recruiter/candidates', icon: Users },
    { name: 'Offers and Onboarding', path: '/recruiter/offers', icon: Handshake },
  ];



  return (
    <div className="w-[304px] h-full bg-white border-r border-gray-200 overflow-y-auto shrink-0 flex flex-col">

      {/* Navigation Links */}
      <nav className="flex-1 py-6 px-4 flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => { if (closeSidebar) closeSidebar(); }}
              className={({ isActive }) => `
                group w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[15px] font-medium transition-colors
                ${isActive
                  ? 'bg-[#E7EEF8] text-[#012C95]'
                  : 'text-[#4B5563] hover:bg-[#E7EEF8] hover:text-[#012C95]'
                }
              `}
            >
              {({ isActive }) => (
                <>
                  <Icon size={20} className={isActive ? 'text-[#012C95]' : 'text-[#6B7280] group-hover:text-[#012C95]'} />
                  {item.name}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Settings at the bottom */}
      <div className="p-4 mt-auto">
        <NavLink
          to="/recruiter/settings"
          onClick={() => { if (closeSidebar) closeSidebar(); }}
          className={({ isActive }) => `
            group w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[15px] font-medium transition-colors
            ${isActive
              ? 'bg-[#E7EEF8] text-[#012C95]'
              : 'text-[#4B5563] hover:bg-[#E7EEF8] hover:text-[#012C95]'
            }
          `}
        >
          {({ isActive }) => (
            <>
              <Settings size={20} className={isActive ? 'text-[#012C95]' : 'text-[#6B7280] group-hover:text-[#012C95]'} />
              Settings
            </>
          )}
        </NavLink>
      </div>
    </div>
  );
};

export default RecruiterSidebar;
