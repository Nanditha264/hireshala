import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, User, Settings, Mail, LogOut } from "lucide-react";

import bellButton from "../../../../assets/images/button.svg";
import notificationAvatar from "../../../../assets/images/avatar.png";
import { tokenStorage } from "../../../../utils/helper/tokenStorage";
import { useLogout } from "../../../../hooks/useLogout";
import LogoutModal from "../../../../components/Common_ui/Logout/LogoutModal";
import UserAvatar from "../../../../components/Common_ui/Avatar/UserAvatar";

export default function NotificationHeader() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const {
    isLogoutModalOpen,
    openLogoutModal: triggerLogoutModal,
    closeLogoutModal,
    handleSignOut,
  } = useLogout("candidate");

  const candidateFirstName =
    typeof tokenStorage?.getCandidateFirstName === "function"
      ? tokenStorage.getCandidateFirstName()
      : "";
  const storedName =
    typeof tokenStorage?.getUserName === "function"
      ? tokenStorage.getUserName()
      : "";
  const displayName =
    candidateFirstName || (storedName ? storedName.split(" ")[0] : "Candidate");

  const openLogout = () => {
    setIsDropdownOpen(false);
    triggerLogoutModal();
  };

  return (
    <>
      <header className="bg-white border-b border-[#E5E7EB] h-[78px]">
        <div className="h-full flex items-center justify-between px-6">
          {/* Left: User Profile Dropdown Button */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-[180px] h-[57px] flex items-center gap-3 bg-[#EEF4FF] border border-[#D6D9E5] rounded-3xl px-4 py-2 hover:shadow transition cursor-pointer select-none"
            >
              <UserAvatar
                src={notificationAvatar}
                name={displayName}
                className="w-10 h-10 rounded-full object-cover shrink-0"
              />

              <span className="text-[20px] font-semibold text-[#232323] truncate">
                {displayName}
              </span>

              <ChevronDown
                size={22}
                className={`transition-transform duration-300 ml-auto shrink-0 ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu Card */}
            {isDropdownOpen && (
              <>
                {/* Backdrop */}
                <button
                  type="button"
                  aria-label="Close dropdown"
                  className="fixed inset-0 z-40 bg-transparent cursor-default"
                  onClick={() => setIsDropdownOpen(false)}
                />

                <div className="absolute left-0 top-[65px] z-50 w-[240px] bg-white rounded-2xl shadow-xl border border-[#E5E7EB] overflow-hidden py-2 animate-in fade-in duration-150">
                  {/* View Profile */}
                  <Link
                    to="/profile"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-4 px-5 py-3 text-[#232323] hover:bg-[#EEF4FF] transition"
                  >
                    <User size={20} className="text-[#6B7280] shrink-0" />
                    <span className="text-[15px] font-medium">View Profile</span>
                  </Link>

                  {/* Settings */}
                  <Link
                    to="/settings"
                    onClick={() => setIsDropdownOpen(false)}
                    className="flex items-center gap-4 px-5 py-3 text-[#232323] hover:bg-[#EEF4FF] transition"
                  >
                    <Settings size={20} className="text-[#6B7280] shrink-0" />
                    <span className="text-[15px] font-medium">Settings</span>
                  </Link>

                  {/* Contact Us */}
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen(false)}
                    className="w-full flex items-center gap-4 px-5 py-3 text-[#232323] hover:bg-[#EEF4FF] transition text-left cursor-pointer"
                  >
                    <Mail size={20} className="text-[#6B7280] shrink-0" />
                    <span className="text-[15px] font-medium">Contact Us</span>
                  </button>

                  <div className="border-t border-[#E5E7EB]" />

                  {/* Sign Out Button */}
                  <button
                    type="button"
                    onClick={openLogout}
                    className="w-full flex items-center gap-4 px-5 py-3 text-[#D71920] hover:bg-red-50 transition text-left cursor-pointer"
                  >
                    <LogOut size={20} className="shrink-0" />
                    <span className="text-[15px] font-semibold">Sign Out</span>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Right: Notifications Bell Button */}
          <button
            type="button"
            className="flex items-center justify-center rounded-full hover:bg-gray-100 p-1.5 transition cursor-pointer"
          >
            <img
              src={bellButton}
              alt="Notifications"
              className="w-[44px] h-[44px] object-contain"
            />
          </button>
        </div>
      </header>

      {/* Standard Shared Logout Confirmation Modal */}
      <LogoutModal
        isOpen={isLogoutModalOpen}
        onClose={closeLogoutModal}
        onConfirm={handleSignOut}
        panelName="the portal"
      />
    </>
  );
}
