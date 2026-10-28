
import { useState } from "react";
import LogoutModal from "../../Common_ui/Logout/LogoutModal";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronDown,
  LogOut,
  Menu,
  Bell,
  UserCircle,
  UserRound,
  Settings,
  SlidersHorizontal,
} from "lucide-react";
import logoImg from "../../../assets/icons/Company/hireshala_logo.svg";
import { useLogout } from "../../../hooks/useLogout";

const PAGE_TITLES = {
  "/admin/dashboard": "Admin Dashboard",
  "/admin/industry-partners": "Industry Partners Management",
  "/admin/content-management": "Content Management",
  "/admin/career-support": "Career Support",
  "/admin/recruiter-account-status": "Recruiter Account Status",
  "/admin/internship-posted-list": "Internship Posted List",
  "/admin/job-posted-list": "Job Posted List",
  "/admin/premium-internship-program": "Internship Program Enquiries",
  "/admin/contact-us-enquiries": "Contact Us Enquiries",
  "/admin/college-enquiries": "College Enquiries",
  "/admin/company-enquiries": "Company Enquiries",
  "/admin/company-logo": "Company List",
  "/admin/enroll-internship-program": "Enroll Internship Program",
  "/admin/corporate-launchpad-program": "Corporate Launchpad Enquiries",
  "/admin/enroll-launchpad-program": "Enroll-Corporate Launchpad Program",
  "/admin/account-status-student": "User Management",
  "/admin/user-management": "User Management",
  "/admin/payment-management": "Payment Management",
  "/admin/recruiter-account-management": "Recruiter Account Management",
  "/admin/role-and-permission": "Role and Permission",
  "/admin/settings": "Settings",
  "/admin/profile": "My Profile",
  "/admin/managed-hiring": "Managed Hiring",
  "/admin/selection-tracker": "Selection Tracker",
  "/admin/dashboard/support-tickets": "Support Tickets",
  "/admin/dashboard/refunds": "Refund Status",
  "/admin/dashboard/add-employer": "Add Employer",
  "/admin/dashboard/announcements": "Announcements",
  "/admin/dashboard/add-job-post": "Add Job Post",
  "/admin/dashboard/add-internship-post": "Add Internship Post",
  "/admin/pricing-controls": "Pricing Controls",
  "/admin/portal-settings/pricing-controls": "Pricing Controls",
  "/admin/total-sub-admin": "Total Sub Admin",
};

export default function AdminHeader({ toggleSidebar }) {
  const location = useLocation();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const {
    isLogoutModalOpen,
    openLogoutModal: triggerLogoutModal,
    closeLogoutModal,
    handleSignOut,
  } = useLogout("admin");

  const pageTitle = PAGE_TITLES[location.pathname] || "Admin Dashboard";

  const closeProfileDropdown = () => {
    setIsProfileDropdownOpen(false);
  };

  const openLogoutModal = () => {
    closeProfileDropdown();
    triggerLogoutModal();
  };

  return (
    <>
      <header className="sticky top-0 z-40 flex h-[70px] w-full border-b border-[#D1D5DB] bg-[#012C95] shadow-sm md:h-[70px] md:bg-[#F8F9FC]">

        {/* Desktop Logo */}
        <div className="hidden h-full shrink-0 items-center justify-center border-r border-[#D1D5DB] bg-[#012C95] md:flex lg:w-[310px]">
          <img
            src={logoImg}
            alt="Hireshala Logo"
            className="h-auto w-[280px] object-contain lg:w-[280px] xl:w-[300px]"
          />
        </div>

        {/* Mobile Menu */}
        <div className="flex h-full w-[52px] shrink-0 items-center justify-center px-1 sm:w-[64px] sm:px-2 md:hidden">
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="Open sidebar"
            className="flex items-center justify-center text-white transition hover:opacity-80"
          >
            <Menu className="h-[27px] w-[27px] sm:h-[30px] sm:w-[30px]" strokeWidth={2} />
          </button>
        </div>

        {/* Main Header */}
        <div className="flex h-full min-w-0 flex-1 items-center justify-between px-2 sm:px-3 md:px-5 lg:px-6 xl:px-8">

          {/* Left Section */}
          <div className="flex min-w-0 flex-1 items-center gap-2 md:gap-4 lg:gap-5">

            {/* Desktop Menu */}
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label="Toggle sidebar"
              className="hidden shrink-0 items-center justify-center text-[#64748B] transition hover:text-[#012C95] md:flex"
            >
              <Menu className="h-[23px] w-[23px]" strokeWidth={2} />
            </button>

            {/* Mobile Logo */}
            <div className="flex min-w-0 flex-1 items-center justify-center md:hidden">
              <img
                src={logoImg}
                alt="Hireshala Logo"
                className="h-auto w-[150px] max-w-full object-contain min-[360px]:w-[220px] min-[400px]:w-[220px] min-[480px]:w-[260px] min-[600px]:w-[280px] min-[700px]:w-[280px]"
              />
            </div>

            {/* Desktop Page Title */}
            <h1 className="hidden min-w-0 truncate text-[#002068] md:block md:text-[20px] md:font-semibold lg:text-[22px] lg:font-bold xl:text-[24px]">
              {pageTitle}
            </h1>
          </div>

          {/* Right Section */}
          <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6">

            {/* Pricing Controls Quick Link */}
            <Link
              to="/admin/pricing-controls"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#C9D1DF] bg-[#F1F4F9] hover:bg-[#E2E8F0] text-[#012C95] text-xs font-semibold shadow-2xs transition cursor-pointer"
              title="Pricing Controls"
            >
              <SlidersHorizontal size={14} className="text-[#012C95]" />
              <span>Pricing Controls</span>
            </Link>

            {/* Notification */}
            <button
              type="button"
              aria-label="Notifications"
              className="relative flex shrink-0 items-center justify-center text-white transition hover:opacity-80 md:text-[#4B5563]"
            >
              <span className="absolute right-0 top-0 h-[7px] w-[7px] rounded-full bg-[#C53030] sm:h-[8px] sm:w-[8px] md:right-[1px] md:top-[1px]" />

              <Bell
                className="h-[25px] w-[25px] sm:h-[27px] sm:w-[27px] md:h-[22px] md:w-[22px]"
                strokeWidth={1.8}
              />
            </button>

            {/* Admin Profile */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsProfileDropdownOpen((prev) => !prev)}
                className="flex h-[46px] items-center justify-center gap-1 rounded-full bg-[#FFFFFF1A] px-2 transition sm:h-[48px] sm:gap-2 sm:px-3 md:h-[44px] md:w-[135px] md:justify-between md:border md:border-[#C9D1DF] md:bg-[#F1F4F9] md:px-3 lg:h-[44px] lg:w-[134px]"
              >
                <div className="flex shrink-0 items-center justify-center">
                  <UserCircle
                    className="h-[32px] w-[32px] text-white sm:h-[34px] sm:w-[34px] md:h-[25px] md:w-[25px] md:text-[#17458D]"
                    strokeWidth={2}
                  />
                </div>

                <span className="hidden text-[16px] font-semibold text-[#374151] md:block">
                  Admin
                </span>

                <ChevronDown
                  className={`hidden h-[18px] w-[18px] shrink-0 text-[#475569] transition-transform md:block ${isProfileDropdownOpen ? "rotate-180" : ""}`}
                  strokeWidth={2}
                />
              </button>

              {/* Profile Dropdown */}
              {isProfileDropdownOpen && (
                <>
                  {/* Backdrop */}
                  <button
                    type="button"
                    aria-label="Close profile dropdown backdrop"
                    className="fixed inset-0 z-40 h-full w-full cursor-default border-0 bg-transparent"
                    onClick={closeProfileDropdown}
                  />

                  {/* Dropdown */}
                  <div className="absolute right-0 top-[54px] z-50 w-[270px] overflow-hidden rounded-[18px] border border-[#D5DCE8] bg-[#F8F9FC] shadow-[0_20px_50px_rgba(0,0,0,0.20)] sm:w-[290px] md:top-[52px] lg:rounded-[20px]">

                    {/* User Info */}
                    <div className="border-b border-[#C7D0DF] bg-[#EEF2FA] px-5 py-5">
                      <h3 className="text-[16px] font-bold leading-tight text-[#273444]">
                        Shekhar Malhotra
                      </h3>

                      <p className="mt-1 break-all text-[12px] font-normal text-[#505B6A]">
                        shekharmalhotra21@gmail.com
                      </p>
                    </div>

                    {/* Menu Items */}
                    <div className="py-2">

                      <Link
                        to="/admin/profile"
                        onClick={closeProfileDropdown}
                        className="flex items-center gap-4 px-5 py-3 text-[15px] text-[#303C4B] transition hover:bg-[#EEF2FA]"
                      >
                        <UserRound size={21} strokeWidth={2.5} className="shrink-0 text-[#6B7480]" />
                        <span>Your Profile</span>
                      </Link>

                      <Link
                        to="/admin/total-sub-admin"
                        onClick={closeProfileDropdown}
                        className="flex items-center gap-4 px-5 py-3 text-[15px] text-[#303C4B] transition hover:bg-[#EEF2FA]"
                      >
                        <UserRound size={21} strokeWidth={2.5} className="shrink-0 text-[#6B7480]" />
                        <span>Total Sub Admin</span>
                      </Link>

                      <Link
                        to="/admin/pricing-controls"
                        onClick={closeProfileDropdown}
                        className="flex items-center gap-4 px-5 py-3 text-[15px] text-[#303C4B] transition hover:bg-[#EEF2FA]"
                      >
                        <SlidersHorizontal size={20} strokeWidth={2.2} className="shrink-0 text-[#6B7480]" />
                        <span>Pricing Controls</span>
                      </Link>

                      <Link
                        to="/admin/settings"
                        onClick={closeProfileDropdown}
                        className="flex items-center gap-4 px-5 py-3 text-[15px] text-[#303C4B] transition hover:bg-[#EEF2FA]"
                      >
                        <Settings size={21} strokeWidth={2.5} className="shrink-0 text-[#6B7480]" />
                        <span>Settings</span>
                      </Link>
                    </div>

                    {/* Sign Out */}
                    <div className="border-t border-[#C7D0DF] px-5 py-4">
                      <button
                        type="button"
                        onClick={openLogoutModal}
                        className="flex items-center gap-4 text-[16px] font-semibold text-[#A52B26] transition hover:opacity-80"
                      >
                        <LogOut size={22} strokeWidth={2.5} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Logout Modal */}
      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleSignOut}
        panelName="the admin portal"
      />
    </>
  );
}
