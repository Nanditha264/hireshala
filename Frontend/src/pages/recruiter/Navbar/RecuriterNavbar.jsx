import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, LogOut, Menu } from "lucide-react";

import profileImg from "../../../assets/images/male avatar.svg";
import bellIcon from "../../../assets/icons/bell.svg";
import iconPeople2 from "../../../assets/icons/Icon_people2.svg";
import settingsIcon from "../../../assets/icons/settings_icon.svg";
import logoImg from "../../../assets/icons/Company/hireshala logo.svg";
import mailIcon from "../../../assets/icons/mail.svg";

import NotificationDrawer from "../Notifications/components/NotificationDrawer";
import { getRecruiterUnreadNotificationCount } from "../../../services/recuriter/recruiter-notification";
import { useUnreadNotificationCount } from "../../../hooks/useUnreadCount";
import toast from "react-hot-toast";
import { logoutHandler } from "../../../services/recuriter/recruiter-auth";
import { clearAuthStorage } from "../../../utils/helper/storageHelper";
import { tokenStorage } from "../../../utils/helper/tokenStorage";
import LogoutModal from "../../../components/Common_ui/Logout/LogoutModal";

export default function RecuriterNavbar({ toggleSidebar }) {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const unreadCount = useUnreadNotificationCount(
    getRecruiterUnreadNotificationCount
  );
  const [dropdownCoords, setDropdownCoords] = useState({ top: 0, right: 0 });
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [recruiterInfo, setRecruiterInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    companyName: "",
  });
  const buttonRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Retrieve recruiter info from localStorage
    const storedInfo = localStorage.getItem("recruiter-signup-info");
    if (storedInfo) {
      try {
        const parsedInfo = JSON.parse(storedInfo);
        setRecruiterInfo(parsedInfo);
      } catch (error) {
        console.error(
          "Error parsing recruiter-signup-info from localStorage:",
          error
        );
      }
    }
  }, []);

  const toggleProfileDropdown = () => {
    if (!isProfileDropdownOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setDropdownCoords({
        top: rect.bottom + 12,
        right: window.innerWidth - rect.right,
      });
    }
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleSignOut = async () => {
    setIsLogoutModalOpen(false);

    try {
      await logoutHandler();
    } catch (err) {
      console.error("❌ [LOGOUT] Error during sign out:", err);
    } finally {
      tokenStorage.removeToken();
      clearAuthStorage();
      toast.success("Signed out successfully!");
      navigate("/recruiter-login");
    }
  };

  return (
    <header
      className="sticky top-0 z-40 w-full h-[60px] md:h-[90px] border-b border-[#002A6A] shadow-sm flex items-center justify-between px-4 lg:px-12 font-inter shrink-0"
      style={{ background: "linear-gradient(90deg, #012C95 0%, #012C95 100%)" }}
    >
      {/* Mobile Hamburger Menu */}
      <button
        type="button"
        onClick={toggleSidebar}
        className="md:hidden p-1 text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer shrink-0"
      >
        <Menu size={28} />
      </button>

      {/* logo */}
      <img
        src={logoImg}
        alt="Hireshala Logo"
        className="absolute left-1/2 -translate-x-1/2 -ml-10 md:static md:translate-x-0 w-[240px] xs:w-[260px] sm:w-[280px] h-auto max-h-[60px] md:w-[22vw] md:max-w-[260px] lg:max-w-[290px] xl:max-w-[320px] md:h-auto object-contain object-center md:object-left lg:-ml-14 xl:-ml-16"
      />

      <div className="flex items-center justify-end gap-2 md:gap-6 shrink-0">
        {/* Notification Bell Button */}
        <button
          type="button"
          onClick={() => setIsNotificationOpen(true)}
          className="relative transition-all duration-200 cursor-pointer flex items-center justify-center rounded-full hover:bg-white/10 p-2 active:scale-[0.98]"
        >
          <img
            src={bellIcon}
            alt="Notifications"
            className="w-5.25 h-6.25 brightness-0 invert"
          />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </button>

        {/* Profile Dropdown Button */}
        <div className="relative">
          <button
            type="button"
            ref={buttonRef}
            onClick={toggleProfileDropdown}
            className="relative z-10 flex items-center gap-1 md:justify-between px-2 md:px-3 h-[38px] md:h-[51px] md:w-[163px] border border-[#C3C6D5] rounded-full md:rounded-[20px] bg-[#EEF4FF] hover:bg-[#E4EDFF] transition-all duration-200 cursor-pointer shadow-sm active:scale-[0.98]"
          >
            <div className="flex items-center gap-2.5">
              <img
                src={profileImg}
                alt={`${recruiterInfo.firstName} ${recruiterInfo.lastName} Profile`}
                className="w-7 h-7 md:w-7.5 md:h-7.5 rounded-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = `https://ui-avatars.com/api/?name=${recruiterInfo.firstName || "User"}&background=0A2665&color=fff`;
                }}
              />
              <span className="hidden md:block text-[15px] font-semibold text-[#31373F]">
                {recruiterInfo.firstName || "User"}
              </span>
            </div>
            <ChevronDown
              size={18}
              className={`text-[#4B5563] transition-transform duration-200 ${isProfileDropdownOpen ? "rotate-180" : ""}`}
            />
          </button>

          {/* Portaled Backdrop & Profile Dropdown Pop-Up Card */}
          {isProfileDropdownOpen &&
            createPortal(
              <>
                {/* Backdrop */}
                <button
                  type="button"
                  className="fixed inset-0 z-9998 bg-black/5 md:bg-transparent transition-opacity duration-200 w-full h-full cursor-default"
                  onClick={() => setIsProfileDropdownOpen(false)}
                  aria-label="Close profile dropdown"
                />

                {/* Dropdown Menu Card */}
                <div
                  className="fixed z-9999 w-72 bg-[#FFFFFF] border border-[#C4C6D3] rounded-xl shadow-lg overflow-hidden flex flex-col justify-between"
                  style={{
                    top: `${dropdownCoords.top}px`,
                    right: `${dropdownCoords.right}px`,
                  }}
                >
                  {/* Top User Info Section */}
                  <div className="bg-[#EEF4FF] h-21.25 p-5 border-b border-[#C4C6D3] flex flex-col justify-center shrink-0">
                    <h4 className="w-61.5 h-5 text-base font-bold leading-5 text-[#121C28] flex items-center">
                      {recruiterInfo.firstName && recruiterInfo.lastName
                        ? `${recruiterInfo.firstName} ${recruiterInfo.lastName}`
                        : "User"}
                    </h4>
                    <p className="w-61.5 h-6 text-base font-normal leading-6 text-[#434653] truncate flex items-center">
                      {recruiterInfo.email || "user@hireshala.com"}
                    </p>
                  </div>

                  {/* Menu Items */}
                  <div className="p-2 flex flex-col gap-1">
                    <Link
                      to="/recruiter/profile"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="group flex items-center gap-4 w-[270px] h-12 px-4 py-3 rounded-lg bg-transparent hover:bg-[#EEF4FF] transition-all duration-300 ease-linear"
                    >
                      <img
                        src={iconPeople2}
                        alt="Your Profile"
                        className="w-4 h-4 object-contain shrink-0"
                      />
                      <span className="h-6 text-base leading-6 text-[#121C28] flex items-center whitespace-nowrap transition-all duration-300 font-normal group-hover:font-semibold">
                        Your Profile
                      </span>
                    </Link>
                    <Link
                      to="/recruiter/communication-logs"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="group flex items-center gap-4 w-[270px] h-12 px-4 py-3 rounded-lg bg-transparent hover:bg-[#EEF4FF] transition-all duration-300 ease-linear"
                    >
                      <img
                        src={mailIcon}
                        alt="Communication Logs"
                        className="w-4 h-4 object-contain shrink-0"
                      />
                      <span className="h-6 text-base leading-6 text-[#121C28] flex items-center whitespace-nowrap transition-all duration-300 font-normal group-hover:font-semibold">
                        Logged Tickets
                      </span>
                    </Link>
                    <Link
                      to="/recruiter/settings"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="flex items-center gap-4 w-67.5 h-12 px-4 py-3 rounded-lg bg-transparent hover:bg-[#EEF4FF] transition-all duration-300 ease-linear"
                    >
                      <img
                        src={settingsIcon}
                        alt="Settings"
                        className="w-[20.1px] h-5 object-contain shrink-0"
                      />
                      <span className="h-6 text-base font-normal leading-6 text-[#121C28] flex items-center whitespace-nowrap">
                        Settings
                      </span>
                    </Link>
                  </div>

                  {/* Logout Section */}
                  <div className="h-17.25 pt-3 px-2 pb-2 border-t border-[#C4C6D3] shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setIsProfileDropdownOpen(false);
                        setIsLogoutModalOpen(true);
                      }}
                      className="flex items-center gap-4 w-[270px] h-12 px-4 py-3 rounded-lg bg-transparent hover:bg-[#FDECEC] transition-all duration-300"
                    >
                      <LogOut size={20} className="text-[#BA1A1A] shrink-0" />
                      <span className="text-base font-semibold text-[#BA1A1A]">
                        Sign Out
                      </span>
                    </button>
                  </div>
                </div>
              </>,
              document.body
            )}
        </div>
      </div>

      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={() => setIsLogoutModalOpen(false)}
        onConfirm={handleSignOut}
        panelName="the Recruiter portal"
      />
      <NotificationDrawer
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        userName={recruiterInfo.firstName || "Recruiter"}
      />
    </header>
  );
}
