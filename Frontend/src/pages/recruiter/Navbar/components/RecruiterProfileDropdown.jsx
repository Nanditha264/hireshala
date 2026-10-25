import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { ChevronDown, LogOut } from "lucide-react";

import profileImg from "../../../../assets/images/male avatar.svg";
import iconPeople2 from "../../../../assets/icons/Icon_people2.svg";
import UserAvatar from "./UserAvatar";

const DEFAULT_MENU_ITEMS = [
  {
    label: "Your Profile",
    path: "/recruiter/profile",
    icon: iconPeople2,
  },
];

/**
 * Reusable profile dropdown button & portaled menu for Recruiter Portal
 */
export default function RecruiterProfileDropdown({
  recruiterInfo = {},
  onSignOutClick,
  menuItems = DEFAULT_MENU_ITEMS,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, right: 0 });
  const triggerRef = useRef(null);

  const firstName = recruiterInfo.firstName?.trim() || "";
  const lastName = recruiterInfo.lastName?.trim() || "";
  const displayName = firstName ? `${firstName} ${lastName}`.trim() : "User";
  const displayEmail = recruiterInfo.email || "user@Hireshala.com";

  // Calculate coordinates to align dropdown nicely under the trigger button
  const updatePosition = useCallback(() => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setCoords({
        top: rect.bottom + 12,
        right: Math.max(16, window.innerWidth - rect.right),
      });
    }
  }, []);

  const handleToggle = () => {
    if (!isOpen) {
      updatePosition();
    }
    setIsOpen((prev) => !prev);
  };

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Sync position on window resize or scroll when open; close on Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleClose();
    };

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, updatePosition, handleClose]);

  return (
    <div className="relative">
      {/* Trigger Button */}
      <button
        type="button"
        ref={triggerRef}
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label="User profile menu"
        className="relative z-10 flex items-center gap-1 md:justify-between px-2 md:px-3 h-[38px] md:h-[51px] md:w-[163px] border border-[#C3C6D5] rounded-full md:rounded-[20px] bg-[#EEF4FF] hover:bg-[#E4EDFF] transition-all duration-200 cursor-pointer shadow-sm active:scale-[0.98]"
      >
        <div className="flex items-center gap-2.5">
          <UserAvatar
            src={profileImg}
            name={displayName}
            className="w-7 h-7 md:w-[30px] md:h-[30px] rounded-full object-cover"
          />
          <span className="hidden md:block text-[15px] font-semibold text-[#31373F] truncate max-w-[85px]">
            {firstName || "User"}
            <h5 className="text-[10px] font-normal text-[#434653] truncate ">Recruiter</h5>
          </span>
        </div>
        <ChevronDown
          size={18}
          className={`text-[#4B5563] transition-transform duration-200 shrink-0 ${isOpen ? "rotate-180" : ""
            }`}
        />
      </button>

      {/* Portaled Backdrop & Dropdown Panel */}
      {isOpen &&
        createPortal(
          <>
            {/* Backdrop */}
            <button
              type="button"
              className="fixed inset-0 z-[9998] bg-black/5 md:bg-transparent transition-opacity duration-200 w-full h-full cursor-default"
              onClick={handleClose}
              aria-label="Close profile dropdown"
            />

            {/* Dropdown Menu Card */}
            <div
              role="menu"
              className="fixed z-[9999] w-72 bg-white border border-[#C4C6D3] rounded-xl shadow-lg overflow-hidden flex flex-col justify-between animate-in fade-in duration-150"
              style={{
                top: `${coords.top}px`,
                right: `${coords.right}px`,
              }}
            >
              {/* User Info Header */}
              <div className="bg-[#EEF4FF] p-4 border-b border-[#C4C6D3] flex flex-col justify-center shrink-0">
                <h4 className="text-base font-bold text-[#121C28] truncate leading-tight">
                  {displayName}
                </h4>
                <p className="text-sm font-normal text-[#434653] truncate mt-1">
                  {displayEmail}
                </p>
              </div>

              {/* Menu Items */}
              <div className="p-2 flex flex-col gap-1">
                {menuItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={handleClose}
                    className="group flex items-center gap-3.5 w-full px-4 py-2.5 rounded-lg hover:bg-[#EEF4FF] transition-all duration-200"
                  >
                    {item.icon && (
                      <img
                        src={item.icon}
                        alt=""
                        className="w-4 h-4 object-contain shrink-0"
                      />
                    )}
                    <span className="text-sm text-[#121C28] font-normal group-hover:font-semibold transition-all">
                      {item.label}
                    </span>
                  </Link>
                ))}
              </div>

              {/* Logout Button */}
              <div className="p-2 border-t border-[#C4C6D3] shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    if (onSignOutClick) onSignOutClick();
                  }}
                  className="flex items-center gap-3.5 w-full px-4 py-2.5 rounded-lg hover:bg-[#FDECEC] transition-all duration-200 text-[#BA1A1A] cursor-pointer"
                >
                  <LogOut size={18} className="shrink-0 text-[#BA1A1A]" />
                  <span className="text-sm font-semibold">Sign Out</span>
                </button>
              </div>
            </div>
          </>,
          document.body
        )}
    </div>
  );
}
