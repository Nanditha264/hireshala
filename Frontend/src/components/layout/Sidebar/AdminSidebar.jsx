
import React, { memo, useRef, useEffect } from "react";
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
  ShieldCheck,
  Compass,
  Mail,
  School,
  Building2,
  Images,
  ClipboardCheck,
  SlidersHorizontal,
  Users2,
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
      name: "student Contact Us Enquiries",
      path: "/admin/contact-us-enquiries",
      icon: Mail,
    },
    {
      name: "TPO & College List",
      path: "/admin/tpo-college-list",
      icon: School,
    },
    {
      name: "Managed Hiring Enquiries",
      path: "/admin/managed-hiring-enquiries",
      icon: Building2,
    },
    {
      name: "Company List",
      path: "/admin/company-logo",
      icon: Images,
    },
    {
      name: "Internship Program Enquiries",
      path: "/admin/premium-internship-program",
      icon: Sparkles,
    },
    {
      name: "Corporate Launchpad Enquiries",
      path: "/admin/corporate-launchpad-program",
      icon: Award,
    },
    {
      name: "Enroll Internship Program",
      path: "/admin/enroll-internship-program",
      icon: GraduationCap,
    },
    {
      name: "Enroll Corporate Launchpad",
      path: "/admin/enroll-launchpad-program",
      icon: Rocket,
    },

    {
      name: "Payment Management",
      path: "/admin/payment-management",
      icon: CreditCard,
    },
    {
      name: "Pricing Controls",
      path: "/admin/pricing-controls",
      icon: SlidersHorizontal,
    },
    {
      name: "Managed Hiring",
      path: "/admin/managed-hiring",
      icon: UserCheck,
    },
    {
      name: "Manager Control",
      path: "/admin/manager-control",
      icon: Users2,
    },

    {
      name: "Pre-Job Control",
      path: "/admin/pre-job-control",
      icon: Users2,
    },
    {
      name: "Selected Student Tracker",
      path: "/admin/selection-tracker",
      icon: ClipboardCheck,
    },



    {
      name: "Recruiter Account Status",
      path: "/admin/recruiter-account-status",
      icon: LuUsers,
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
      name: "Role and Permission",
      path: "/admin/role-and-permission",
      icon: ShieldCheck,
    },

  ];

  const sidebarRef = useRef(null);

  // Preserve and restore sidebar scroll position so clicking links NEVER jumps or resets scroll
  useEffect(() => {
    const el = sidebarRef.current;
    if (!el) return;

    const savedScroll = sessionStorage.getItem("admin_sidebar_scroll_top");
    if (savedScroll !== null) {
      el.scrollTop = Number(savedScroll);
    }

    const onScroll = () => {
      sessionStorage.setItem("admin_sidebar_scroll_top", String(el.scrollTop));
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const handleClose = () => {
    if (closeSidebar) {
      closeSidebar();
    }
  };

  return (
    <div
      ref={sidebarRef}
      className="w-[310px] h-full bg-white border-r border-gray-200 overflow-y-auto shrink-0 flex flex-col"
    >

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
                `group w-full flex items-center gap-3 px-4 py-2 rounded-lg
                text-[13px] font-medium transition-colors
                ${isActive
                  ? "bg-[#E7EEF8] text-[#012C95]"
                  : "text-[#4B5563] hover:bg-[#E7EEF8] hover:text-[#012C95]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={16}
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
            text-[13px] font-medium transition-colors
            ${isActive
              ? "bg-[#E7EEF8] text-[#012C95]"
              : "text-[#4B5563] hover:bg-[#E7EEF8] hover:text-[#012C95]"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Settings
                size={16}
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

export default memo(AdminSidebar);