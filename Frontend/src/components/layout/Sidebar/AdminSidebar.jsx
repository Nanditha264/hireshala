
import { NavLink } from "react-router-dom";
import { LuUsers } from "react-icons/lu";
import { PiBuildings } from "react-icons/pi";
import { LuFileText } from "react-icons/lu";

import {
  LayoutDashboard,
  Briefcase,

  File,
  GraduationCap,
  Sparkles,
  Award,
  Settings,
  Rocket,
  UserCheck,
  CreditCard,
  UserCog,
  ShieldCheck,
  Compass,
  Mail,
  School,
  Building2,
  Images,
} from "lucide-react";

const AdminSidebar = ({ closeSidebar }) => {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "User Management",
      path: "/admin/user-management",
      icon: LuUsers,
    },
    {
      name: "Career Support",
      path: "/admin/career-support",
      icon: Compass,
    },
    {
      name: "Internship Program Enquiries",
      path: "/admin/premium-internship-program",
      icon: Sparkles,
    },

    {
      name: "Contact Us Enquiries",
      path: "/admin/contact-us-enquiries",
      icon: Mail,
    },
    {
      name: "College Enquiries",
      path: "/admin/college-enquiries",
      icon: School,
    },
    {
      name: "Company Enquiries",
      path: "/admin/company-enquiries",
      icon: Building2,
    },
    {
      name: "Company & Logo",
      path: "/admin/company-logo",
      icon: Images,
    },
    {
      name: "Enroll Internship Program",
      path: "/admin/enroll-internship-program",
      icon: GraduationCap,
    },
    {
      name: "Corporate Launchpad Enquiries",
      path: "/admin/corporate-launchpad-program",
      icon: Award,
    },
    {
      name: "Enroll Launchpad Program",
      path: "/admin/enroll-launchpad-program",
      icon: Rocket,
    },

    {
      name: "Payment Management",
      path: "/admin/payment-management",
      icon: CreditCard,
    },
    {
      name: "Managed Hiring",
      path: "/admin/managed-hiring",
      icon: UserCheck,
    },
    {
      name: "Content Management",
      path: "/admin/content-management",
      icon: Briefcase,
    },

    {
      name: "Recruiter Account Status",
      path: "/admin/recruiter-account-status",
      icon: LuUsers,
    },
    {
      name: "Industry Partners",
      path: "/admin/industry-partners",
      icon: PiBuildings,
    },
    {
      name: "Internship Posted List",
      path: "/admin/internship-posted-list",
      icon: File,
    },
    {
      name: "Job Posted List",
      path: "/admin/job-posted-list",
      icon: LuFileText,
    },



    {
      name: "Recruiter Account Management",
      path: "/admin/recruiter-account-management",
      icon: UserCog,
    },
    {
      name: "Role and Permission",
      path: "/admin/role-and-permission",
      icon: ShieldCheck,
    },
  ];

  const handleClose = () => {
    if (closeSidebar) {
      closeSidebar();
    }
  };

  return (
    <div className="w-[310px] h-full bg-white border-r border-gray-200 overflow-y-auto shrink-0 flex flex-col">

      {/* Navigation Links */}
      <nav className="flex-1 py-6 px-4 flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={handleClose}
              className={({ isActive }) =>
                `group w-full flex items-center gap-3 px-4 py-3 rounded-lg
                text-[15px] font-medium transition-colors
                ${isActive
                  ? "bg-[#E7EEF8] text-[#012C95]"
                  : "text-[#4B5563] hover:bg-[#E7EEF8] hover:text-[#012C95]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={20}
                    strokeWidth={2}
                    className={
                      isActive
                        ? "text-[#012C95] shrink-0"
                        : "text-[#6B7280] group-hover:text-[#012C95] shrink-0"
                    }
                  />

                  <span className="whitespace-nowrap">
                    {item.name}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Settings */}
      <div className="p-4 mt-auto">
        <NavLink
          to="/admin/settings"
          onClick={handleClose}
          className={({ isActive }) =>
            `group w-full flex items-center gap-3 px-4 py-3 rounded-lg
            text-[15px] font-medium transition-colors
            ${isActive
              ? "bg-[#E7EEF8] text-[#012C95]"
              : "text-[#4B5563] hover:bg-[#E7EEF8] hover:text-[#012C95]"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Settings
                size={20}
                strokeWidth={2}
                className={
                  isActive
                    ? "text-[#012C95]"
                    : "text-[#6B7280] group-hover:text-[#012C95]"
                }
              />

              <span>Settings</span>
            </>
          )}
        </NavLink>
      </div>
    </div>
  );
};

export default AdminSidebar;