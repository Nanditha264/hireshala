import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, Bell } from "lucide-react";
import logo from "../../../../assets/icons/Company/hireshala logo.svg";
import profileAvatar from "../../../../assets/images/profile avatar.png";
import { MailIcon, UserIcon, SettingsIcon, LogoutIcon } from "./Icons";
import ContactSupport from "../../../Candidate/Dashboard/component/ContactSupport";
import toast from "react-hot-toast";
import { tokenStorage } from "../../../../utils/helper/tokenStorage";
import { clearAuthStorage } from "../../../../utils/helper/storageHelper";
import { logoutHandler } from "../../../../services/constants/constantServices";
// ================= SIGN OUT POPUP =================
function SignOutPopup({ onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
      {/* max-w instead of a hard width so it survives a 320px screen */}
      <div className="w-full max-w-[303px] min-h-[192px] md:h-[192px] bg-white rounded-[16px] flex flex-col items-center justify-center gap-[13px] px-5 py-6 md:py-0 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">
        <div className="w-[54px] h-[54px] shrink-0 rounded-[12px] bg-[#FDECEC] flex items-center justify-center">
          <LogoutIcon className="w-[26px] h-[26px] text-[#E02B2B]" />
        </div>

        <p className="text-[15px] text-[#2D3748] text-center">
          Are you sure you want to sign out?
        </p>

        <div className="flex items-center gap-3 w-full">
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 h-[42px] rounded-full border border-[#E02B2B] text-[#E02B2B] text-[15px] font-medium bg-white shadow-sm hover:bg-[#FDECEC] transition cursor-pointer"
          >
            YES
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="flex-1 h-[42px] rounded-full border border-[#C3C6D5] text-[#2D3748] text-[15px] font-medium bg-white hover:bg-[#F1F5F9] transition cursor-pointer"
          >
            NO
          </button>
        </div>
      </div>
    </div>
  );
}

function Header({
  userName = tokenStorage.getCandidateFirstName() || "User",
  fullName = `${tokenStorage.getCandidateFirstName()} ${tokenStorage.getCandidateLastName()}`.trim() || "User",
  email = tokenStorage.getCandidateEmail() || tokenStorage.getUserEmail() || "user@email.com",
  avatar = profileAvatar,
  onSignOut,
}) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSignOutOpen, setIsSignOutOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target))
        setIsProfileOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const go = (path) => {
    setIsProfileOpen(false);
    navigate(path);
  };

  const handleSignOut = async () => {
    setIsSignOutOpen(false);
    await logoutHandler();
    clearAuthStorage();
    toast.success("Logged out successfully!");
    if (onSignOut) onSignOut();
    else navigate("/candidate-login");
  };

  const menuItemStyle =
    "w-full h-[48px] flex items-center gap-4 px-4 rounded-[8px] text-[16px] text-[#2D3748] hover:bg-[#F1F5F9] transition cursor-pointer";

  return (
    <>
      <header className="sticky top-0 z-30 w-full h-[64px] md:h-[79px] bg-[#012C95] flex items-center justify-between pl-2 pr-3 md:pr-5">
        {/* overflow-hidden stops the oversized logo widening the whole page */}
        <div className="flex items-center min-w-0 overflow-hidden">
          <img
            src={logo}
            alt="HireShala Logo"
            className="w-[7cm] h-auto md:w-[11cm] object-contain object-left md:object-center shrink-0 -ml-10 md:-ml-9"
          />
        </div>

        <div className="flex items-center gap-2 md:gap-5 shrink-0 pr-2 md:pr-6">
          <button
            type="button"
            aria-label="Notifications"
            className="text-white hover:text-gray-200 transition-colors cursor-pointer p-1 md:p-0"
          >
            <Bell
              className="w-[22px] h-[22px] md:w-[26px] md:h-[26px]"
              strokeWidth={2}
            />
          </button>

          {/* Profile Box — translucent pill on phones, original light pill from 768px up */}
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="w-auto md:w-[140px] max-w-[150px] h-[44px] md:h-[51px] bg-white/10 md:bg-[#EEF4FF] border border-white/40 md:border-[#C3C6D5] rounded-full md:rounded-[20px] flex items-center pl-1 pr-2.5 md:px-3 gap-1.5 md:gap-2 hover:shadow transition cursor-pointer"
            >
              <img
                src={avatar}
                alt="Profile"
                className="w-9 h-9 md:w-8 md:h-8 shrink-0 rounded-full"
              />

              <span className="hidden md:inline text-[16px] font-medium text-[#2D3748] truncate min-w-0">
                <b>{userName}</b>
              </span>

              <ChevronDown
                size={18}
                strokeWidth={3}
                className={`text-white md:text-[#2D3748] shrink-0 transition-transform ${isProfileOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Dropdown menu */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-[calc(100vw-24px)] max-w-[288px] md:w-[288px] bg-white rounded-[12px] border border-[#C4C6D3] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] overflow-hidden z-20">
                {/* Header — name + email */}
                <div className="bg-[#EEF4FF] px-5 py-4">
                  <p className="text-[18px] font-bold text-[#1A202C] leading-tight">
                    {fullName} 
                  </p>
                  <p className="text-[15px] text-[#2D3748] mt-1 break-all">
                    {email}
                  </p>
                </div>

                {/* Menu Items */}
                <div className="px-2 py-3 flex flex-col gap-1 border-b border-dashed border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => go("/student/profile")}
                    className={menuItemStyle}
                  >
                    <UserIcon className="w-[22px] h-[22px] shrink-0 text-[#2D3748]" />
                    <span>Your Profile</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => go("/candidate/settings")}
                    className={menuItemStyle}
                  >
                    <SettingsIcon className="w-[22px] h-[22px] shrink-0 text-[#2D3748]" />
                    <span>Settings</span>
                  </button>

                  {/* Contact Us — opens the Contact Support modal over the current page */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsProfileOpen(false);
                      setIsContactOpen(true);
                    }}
                    className={menuItemStyle}
                  >
                    <MailIcon className="w-[22px] h-[22px] shrink-0 text-[#2D3748]" />
                    <span>Contact Us</span>
                  </button>
                </div>

                {/* Footer / Signout */}
                <div className="px-2 py-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsProfileOpen(false);
                      setIsSignOutOpen(true);
                    }}
                    className="w-full h-[48px] flex items-center gap-4 px-4 rounded-[8px] text-[16px] font-semibold text-[#E02B2B] hover:bg-[#FDECEC] transition cursor-pointer"
                  >
                    <LogoutIcon className="w-[22px] h-[22px] shrink-0 text-[#E02B2B]" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Contact Support modal — portals itself to document.body */}
      <ContactSupport
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {isSignOutOpen && (
        <SignOutPopup
          onConfirm={handleSignOut}
          onCancel={() => setIsSignOutOpen(false)}
        />
      )}
    </>
  );
}

export default Header;