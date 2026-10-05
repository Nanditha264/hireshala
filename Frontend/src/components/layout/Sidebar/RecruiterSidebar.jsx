
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutGrid,
  FileText,
  List,
  Star,
  Handshake,
  Settings
} from 'lucide-react';

const RecruiterSidebar = ({ closeSidebar }) => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/recruiter/dashboard', icon: LayoutGrid },
    { name: 'Jobs & Internships', path: '/recruiter/jobs', icon: FileText },
    { name: 'Applications', path: '/recruiter/candidates', icon: List },
    { name: 'Shortlisted', path: '/recruiter/candidates?status=Shortlisted', icon: Star },
    { name: 'Offers and Onboarding', path: '/recruiter/offers', icon: Handshake },
  ];

  const checkIsActive = (itemPath) => {
    if (itemPath.includes('?')) {
      const [path, query] = itemPath.split('?');
      return location.pathname === path && location.search.includes(query);
    }
    if (itemPath === '/recruiter/candidates') {
      return location.pathname === '/recruiter/candidates' && !location.search.includes('status=Shortlisted');
    }
    return location.pathname === itemPath;
  };

  return (
    <div className="w-[304px] h-full bg-white border-r border-gray-200 overflow-y-auto shrink-0 flex flex-col">

      {/* Navigation Links */}
      <nav className="flex-1 py-6 px-4 flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = checkIsActive(item.path);
          return (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => { if (closeSidebar) closeSidebar(); }}
              className={`
                group w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[15px] font-medium transition-colors
                ${isActive
                  ? 'bg-[#E7EEF8] text-[#012C95]'
                  : 'text-[#4B5563] hover:bg-[#E7EEF8] hover:text-[#012C95]'
                }
              `}
            >
              <Icon size={20} className={isActive ? 'text-[#012C95]' : 'text-[#6B7280] group-hover:text-[#012C95]'} />
              {item.name}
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
