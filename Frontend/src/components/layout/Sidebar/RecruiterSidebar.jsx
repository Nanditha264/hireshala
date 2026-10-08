import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  FileText,
  List,
  Star,
  Handshake,
  Sparkles,
  ChevronRight,
  Check,
  HelpCircle,
  Tag,
} from 'lucide-react';
import usePostingQuota from '../../../hooks/usePostingQuota';

const RecruiterSidebar = ({ closeSidebar }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const quota = usePostingQuota();

  const menuItems = [
    { name: 'Dashboard', path: '/recruiter/dashboard', icon: LayoutGrid },
    { name: 'Jobs & Internships', path: '/recruiter/jobs', icon: FileText },
    { name: 'Applications', path: '/recruiter/applications', icon: List },
    { name: 'Shortlisted', path: '/recruiter/shortlisted', icon: Star },
    { name: 'Selected', path: '/recruiter/selected', icon: Check },
    { name: 'Pricing', path: '/recruiter/pricing', icon: Tag },
    // { name: 'Offers and Onboarding', path: '/recruiter/offers', icon: Handshake },
  ];

  const checkIsActive = (itemPath) => {
    if (itemPath === '/recruiter/shortlisted') {
      return location.pathname === '/recruiter/shortlisted' || location.pathname === '/recruiter/candidates';
    }
    if (itemPath === '/recruiter/jobs') {
      return (
        location.pathname === '/recruiter/jobs' ||
        location.pathname.startsWith('/recruiter/jobs/') ||
        location.pathname === '/recruiter/internships' ||
        location.pathname.startsWith('/recruiter/internships/')
      );
    }
    return location.pathname === itemPath;
  };

  return (
    <div className="w-[304px] h-full bg-white border-r border-slate-200/80 overflow-y-auto shrink-0 flex flex-col justify-between">
      {/* Navigation Links */}
      <nav className="py-6 px-3 flex flex-col gap-1.5">

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = checkIsActive(item.path);
          return (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => { if (closeSidebar) closeSidebar(); }}
              className={`
                group w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-[14px] sm:text-[15px] font-medium transition-all duration-150
                ${isActive
                  ? 'bg-gradient-to-r from-blue-50 to-indigo-50/40 text-[#003996] font-semibold border-l-[3.5px] border-[#003996] shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-[#003996]'
                }
              `}
            >
              <Icon
                size={20}
                className={`transition-colors shrink-0 ${isActive ? 'text-[#003996]' : 'text-slate-400 group-hover:text-[#003996]'
                  }`}
              />
              <span className="flex-1 truncate">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Section: Quota Widget + Pricing + Help & Support */}
      <div className="p-3.5 mt-auto flex flex-col gap-2 border-t border-slate-100">
        {/* Compact Monthly Plan Card */}
        <div className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 border border-slate-200/80 rounded-2xl p-3.5 shadow-2xs">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
              <Sparkles size={13} className="text-[#005DF6]" />
              <span>Free Plan</span>
            </div>
            <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
              {quota.remaining} left
            </span>
          </div>

          <p className="text-[11px] text-slate-500 mb-2">
            {quota.used} of {quota.total} posts used this month
          </p>

          {/* Mini Progress */}
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mb-2.5">
            <div
              className="h-full bg-gradient-to-r from-[#003996] to-[#005DF6] rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (quota.used / quota.total) * 100)}%` }}
            />
          </div>

          <button
            type="button"
            onClick={() => {
              if (closeSidebar) closeSidebar();
              navigate('/recruiter/post-job');
            }}
            className="w-full text-center text-[12px] font-semibold text-[#003996] hover:text-[#002A6A] hover:bg-white/80 py-1.5 rounded-lg border border-blue-200/60 bg-white transition-all cursor-pointer flex items-center justify-center gap-1 shadow-2xs"
          >
            <span>Post Opportunity</span>
            <ChevronRight size={13} />
          </button>
        </div>

        {/* Help & Support Link */}
        <NavLink
          to="/recruiter/help-support"
          onClick={() => { if (closeSidebar) closeSidebar(); }}
          className={({ isActive }) => `
            group w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-all duration-150
            ${isActive
              ? 'bg-gradient-to-r from-blue-50 to-indigo-50/40 text-[#003996] font-semibold border-l-[3.5px] border-[#003996]'
              : 'text-slate-600 hover:bg-slate-50 hover:text-[#003996]'
            }
          `}
        >
          {({ isActive }) => (
            <>
              <HelpCircle
                size={19}
                className={`transition-colors shrink-0 ${isActive ? 'text-[#003996]' : 'text-slate-400 group-hover:text-[#003996]'
                  }`}
              />
              <span className="flex-1 truncate">Help & Support</span>
            </>
          )}
        </NavLink>
      </div>
    </div>
  );
};

export default RecruiterSidebar;
