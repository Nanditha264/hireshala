import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  User,
  Settings,
  Mail,
  LogOut,
} from "lucide-react";

import bellButton from "../../../../assets/images/button.svg";
import notificationAvatar from "../../../../assets/images/avatar.png";
import { tokenStorage } from "../../../../utils/helper/tokenStorage";

export default function NotificationHeader() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();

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

  const handleLogout = () => {
    setShowLogoutModal(false);
    navigate("/");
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
              <img
                src={notificationAvatar}
                alt={`${displayName} Avatar`}
                className="w-10 h-10 rounded-full object-cover shrink-0"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=0A2665&color=fff`;
                }}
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
                {/* Backdrop to close dropdown on click outside */}
                <button
                  type="button"
                  aria-label="Close dropdown"
                  onClick={() => setIsDropdownOpen(false)}
                  className="fixed inset-0 z-40 bg-transparent cursor-default border-none p-0 focus:outline-none"
                />

                <div className="absolute top-full left-0 mt-3 w-[288px] rounded-[12px] border border-[#E5E7EB] bg-white shadow-xl overflow-hidden z-50 animate-fade-in">
                  {/* User Details */}
                  <div className="bg-[#EEF4FF] px-5 py-4 border-b border-[#E5E7EB]">
                    <h2 className="text-[16px] font-semibold text-[#232323]">
                      Piyush Yadav
                    </h2>
                    <p className="text-[13px] text-[#6B7280] mt-1 break-all">
                      piyush1003yadav@gmail.com
                    </p>
                  </div>

                  {/* Navigation Links */}
                  <Link
                    to="/candidate/profile"
                    onClick={() => setIsDropdownOpen(false)}
                    className="w-full flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition text-left"
                  >
                    <User size={20} className="text-[#6B7280] shrink-0" />
                    <span className="text-[15px] font-medium text-[#232323]">
                      Your Profile
                    </span>
                  </Link>

                  <Link
                    to="/candidate/settings"
                    onClick={() => setIsDropdownOpen(false)}
                    className="w-full flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition text-left"
                  >
                    <Settings size={20} className="text-[#6B7280] shrink-0" />
                    <span className="text-[15px] font-medium text-[#232323]">
                      Settings
                    </span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setIsDropdownOpen(false);
                      navigate("/contact");
                    }}
                    className="w-full flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition text-left cursor-pointer"
                  >
                    <Mail size={20} className="text-[#6B7280] shrink-0" />
                    <span className="text-[15px] font-medium text-[#232323]">
                      Contact Us
                    </span>
                  </button>

                  <div className="border-t border-[#E5E7EB]" />

                  {/* Sign Out Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsDropdownOpen(false);
                      setShowLogoutModal(true);
                    }}
                    className="w-full flex items-center gap-4 px-5 py-3 text-[#D71920] hover:bg-red-50 transition text-left cursor-pointer"
                  >
                    <LogOut size={20} className="shrink-0" />
                    <span className="text-[15px] font-semibold">
                      Sign Out
                    </span>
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

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 animate-fade-in">
          <div className="w-[320px] overflow-hidden rounded-[14px] bg-white shadow-xl flex flex-col items-center">
            {/* Top Decorative Header */}
            <div className="h-[8px] w-full bg-[#00338D]" />

            <div className="flex flex-col items-center px-5 py-5 w-full">
              {/* Logout Icon Container */}
              <div className="mb-3">
                <div className="flex h-[56px] w-[56px] items-center justify-center rounded-[18px] bg-[#E8E9F5]">
                  <LogOut size={26} className="text-[#C30010]" />
                </div>
              </div>

              {/* Confirmation Message */}
              <p className="text-center text-[14px] text-[#6B7280]">
                Are you sure you want to sign out?
              </p>

              {/* Modal Buttons */}
              <div className="mt-5 flex items-center justify-center gap-3 w-full">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="h-[36px] w-[110px] rounded-[16px] border border-[#d1001f] font-semibold text-[#374151] hover:bg-red-50 transition cursor-pointer"
                >
                  Yes
                </button>

                <button
                  type="button"
                  onClick={() => setShowLogoutModal(false)}
                  className="h-[36px] w-[110px] rounded-[16px] border border-[#4682B4] font-semibold text-[#374151] hover:bg-gray-50 transition cursor-pointer"
                >
                  No
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
