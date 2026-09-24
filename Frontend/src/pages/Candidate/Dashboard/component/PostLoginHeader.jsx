import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { ChevronDown, LogOut, Menu } from "lucide-react";
import SearchBar from "../../../../components/Common_ui/SearchBar/SearchBar";
import profileImg from "../../../../assets/images/male avatar.svg";
import bellIcon from "../../../../assets/icons/bell.svg";
import iconPeople2 from "../../../../assets/icons/Icon_people2.svg";
import settingsIcon from "../../../../assets/icons/settings_icon.svg";
import containerIcon from "../../../../assets/icons/Container.svg";
import frame50Logo from "../../../../assets/icons/Frame 50.svg";
import NotificationDrawer from "../../Notifications/components/NotificationDrawer";
import ContactSupport from "./ContactSupport";
import toast from "react-hot-toast";
import { tokenStorage } from "../../../../utils/helper/tokenStorage";
import { clearAuthStorage } from "../../../../utils/helper/storageHelper";
import { getCandidateProfile, getUnreadNotificationCount } from "../../../../services/candidate/candidateServices";

function SignOutPopup({ onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/30 px-4">
      <div className="w-[303px] h-[192px] bg-white rounded-[16px] flex flex-col items-center justify-center gap-[13px] px-5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">
        <div className="w-[54px] h-[54px] rounded-[12px] bg-[#FDECEC] flex items-center justify-center">
          <LogOut size={26} className="text-[#E02B2B]" />
        </div>

        <p className="text-[15px] text-[#2D3748] text-center">
          Are you sure you want to sign out?
        </p>

        <div className="flex items-center gap-3 w-full">
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 h-[42px] rounded-full border border-[#E02B2B] text-[#E02B2B] text-[15px] font-medium bg-white hover:bg-[#FDECEC] transition cursor-pointer"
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

function getHeaderTitle(isCorporateLaunchpad, isInternshipProgram, defaultTitle) {
  if (isCorporateLaunchpad) return "Corporate Launchpad";
  if (isInternshipProgram) return "Internship Program";
  return defaultTitle;
}

export default function PostLoginHeader({
  title = "Dashboard",
  onToggle,
}) {
  const handleToggle = () => {
    if (onToggle) {
      onToggle();
    } else {
      window.dispatchEvent(new CustomEvent("toggle-sidebar"));
    }
  };
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [dropdownCoords, setDropdownCoords] = useState({ top: 0, right: 0 });
  const [isSignOutOpen, setIsSignOutOpen] = useState(false);
  const buttonRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const isCorporateLaunchpad = location.pathname.includes("corporate-launchpad");
  const isInternshipProgram = location.pathname.includes("internship-program");
  const isPremiumTheme = isCorporateLaunchpad || isInternshipProgram;
  const isApplicationsPage = location.pathname.includes("/student/applications");
  const searchQuery = searchParams.get("search") || "";

  const handleSearchChange = (event) => {
    const nextSearchParams = new URLSearchParams(searchParams);
    const value = event.target.value;

    if (value) {
      nextSearchParams.set("search", value);
    } else {
      nextSearchParams.delete("search");
    }

    setSearchParams(nextSearchParams, { replace: true });
  };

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

  const handleSignOut = () => {
    setIsSignOutOpen(false);
    tokenStorage.removeToken();
    clearAuthStorage();
    toast.success("Logged out successfully!");
    navigate("/candidate-login");
  };

  const headerTitle = getHeaderTitle(isCorporateLaunchpad, isInternshipProgram, title);

  const menuItems = [
    { type: "link", to: "/student/profile", icon: iconPeople2, label: "Your Profile", iconSize: "w-[16px] h-[16px]" },
    { type: "link", to: "/candidate/settings", icon: settingsIcon, label: "Settings", iconSize: "w-[20.1px] h-[20px]" },
    { type: "action", action: () => setIsContactOpen(true), icon: containerIcon, label: "Contact Us", iconSize: "w-[20px] h-[16px]" },
  ];
  const [profileData, setProfileData] = useState(() => {
    const fn = typeof tokenStorage?.getCandidateFirstName === "function" ? tokenStorage.getCandidateFirstName() : "";
    const ln = typeof tokenStorage?.getCandidateLastName === "function" ? tokenStorage.getCandidateLastName() : "";
    const em = typeof tokenStorage?.getCandidateEmail === "function" ? tokenStorage.getCandidateEmail() : "";
    return { firstName: fn, lastName: ln, email: em };
  });

  useEffect(() => {
    const fetchProfileName = async () => {
      try {
        const res = await getCandidateProfile();
        if (res?.success) {
          const candidateObj = res.data?.data || res.data;
          if (candidateObj) {
            const fName = candidateObj.firstName || candidateObj.first || "";
            const lName = candidateObj.lastName || candidateObj.last || "";
            const em = candidateObj.email || "";
            if (fName || lName) {
              tokenStorage.setCandidateSignupInfo(fName, lName, em);
              setProfileData({ firstName: fName, lastName: lName, email: em });
            }
          }
        }
      } catch (err) {
        console.error("Failed to fetch header candidate profile:", err);
      }
    };
    fetchProfileName();
  }, []);

  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const fetchUnread = async () => {
      try {
        const res = await getUnreadNotificationCount();
        if (res?.success) {
          const count =
            res.data?.data?.count ??
            res.data?.data?.unreadCount ??
            res.data?.count ??
            res.data?.unreadCount ??
            0;
          setUnreadCount(Number(count));
        }
      } catch (err) {
        console.error("Failed to fetch unread notification count:", err);
      }
    };
    fetchUnread();

    const handleUpdate = () => {
      fetchUnread();
    };
    window.addEventListener("notification-updated", handleUpdate);
    return () => {
      window.removeEventListener("notification-updated", handleUpdate);
    };
  }, [isNotificationsOpen]);

  const candidateFirstName = profileData.firstName || (typeof tokenStorage?.getCandidateFirstName === "function" ? tokenStorage.getCandidateFirstName() : "");
  const candidateLastName = profileData.lastName || (typeof tokenStorage?.getCandidateLastName === "function" ? tokenStorage.getCandidateLastName() : "");
  const candidateEmail = profileData.email || (typeof tokenStorage?.getCandidateEmail === "function" ? tokenStorage.getCandidateEmail() : "");

  const storedName = typeof tokenStorage?.getUserName === "function" ? tokenStorage.getUserName() : "";
  const storedEmail = typeof tokenStorage?.getUserEmail === "function" ? tokenStorage.getUserEmail() : "";

  const fullName = (candidateFirstName || candidateLastName)
    ? `${candidateFirstName} ${candidateLastName}`.trim()
    : storedName || "Candidate";
  const userEmail = candidateEmail || storedEmail || "";
  const firstName = candidateFirstName || (storedName ? storedName.split(" ")[0] : "Candidate");

  return (
    <header
      className={`sticky top-0 z-30 w-full h-[64px] lg:h-[80px] ${isPremiumTheme ? "bg-[#06328A]" : "bg-[#012C95] lg:bg-[#F8F9FF]"
        } border-b ${isPremiumTheme
          ? "border-[#01247A] lg:border-[#1B3A8A]"
          : "border-[#01247A] lg:border-[#C4C5D5]"
        } shadow-[0px_2px_8px_0px_rgba(0,0,0,0.06)] flex items-center justify-center px-3 sm:px-8 lg:px-[48px] font-inter shrink-0 opacity-100 transition-all duration-200`}
    >
      <div className="w-full flex items-center justify-between gap-3 lg:gap-6">
        {/* Left side */}
        <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
          <button
            type="button"
            onClick={handleToggle}
            className="lg:hidden text-white p-1 rounded-lg hover:bg-white/10 transition cursor-pointer shrink-0 flex items-center justify-center"
            aria-label="Toggle Navigation Menu"
          >
            <Menu size={24} className="text-white" />
          </button>

          <div className="flex items-center justify-center shrink-0">
            <img
              src={frame50Logo}
              alt="HireShala"
              className="lg:hidden w-[175px] h-[41.48px] object-contain shrink-0"
            />
            <h1
              className={`hidden lg:flex h-[32px] text-[24px] font-bold leading-[32px] tracking-tight items-center whitespace-nowrap shrink-0 ${isPremiumTheme ? "text-white" : "text-[#002068]"
                }`}
            >
              {headerTitle}
            </h1>
          </div>

          {isApplicationsPage && (
            <div className="hidden md:block flex-1 min-w-0 max-w-[54rem]">
              <SearchBar
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search by role, locations, company..."
              />
            </div>
          )}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3 sm:gap-4 lg:gap-6 shrink-0">
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="relative transition-all duration-200 cursor-pointer flex items-center justify-center p-1.5 rounded-[12px] hover:bg-white/10 lg:hover:bg-transparent shadow-sm active:scale-[0.98] shrink-0"
            >
              <img
                src={bellIcon}
                alt="Notifications"
                className={`w-[21px] h-[25px] shrink-0 ${isPremiumTheme
                  ? "brightness-0 invert"
                  : "brightness-0 invert lg:brightness-100 lg:invert-0"
                  }`}
              />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-[7px] h-[7px] bg-[#E02B2B] rounded-full border border-[#0B257E] lg:border-white" />
              )}
            </button>

            <NotificationDrawer
              isOpen={isNotificationsOpen}
              onClose={() => setIsNotificationsOpen(false)}
            />
          </div>

          {/* User Profile Dropdown Toggle */}
          <div className="relative shrink-0">
            <button
              type="button"
              ref={buttonRef}
              onClick={toggleProfileDropdown}
              className="relative z-10 flex items-center justify-between px-2 sm:px-3 w-[72px] lg:w-auto lg:min-w-[130px] h-[38px] lg:h-[51px] border border-white/20 lg:border-[#C3C6D5] rounded-full lg:rounded-[20px] bg-white/15 lg:bg-[#EEF4FF] hover:bg-white/25 lg:hover:bg-[#E4EDFF] transition-all duration-200 cursor-pointer shadow-sm active:scale-[0.98] gap-2 shrink-0"
            >
              <div className="flex items-center gap-2">
                <img
                  src={profileImg}
                  alt="User Profile"
                  className="w-[28px] h-[28px] lg:w-[32px] lg:h-[32px] rounded-full object-cover shrink-0"
                  onError={(e) => {
                    if (!e.currentTarget.dataset.fallback) {
                      e.currentTarget.dataset.fallback = "true";
                      e.currentTarget.src =
                        "https://ui-avatars.com/api/?name=Piyush&background=0A2665&color=fff";
                    }
                  }}
                />
                <span className="hidden lg:inline text-[16px] font-semibold text-[#31373F]">
                  {firstName}
                </span>
              </div>
              <ChevronDown
                size={16}
                className={`text-white lg:text-[#4B5563] transition-transform duration-200 shrink-0 ${isProfileDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isProfileDropdownOpen &&
              createPortal(
                <>
                  <button
                    type="button"
                    aria-label="Close profile menu"
                    className="fixed inset-0 z-40 bg-black/25 transition-opacity duration-200 border-0 cursor-default"
                    onClick={() => setIsProfileDropdownOpen(false)}
                  />

                  <div
                    className="fixed z-50 w-[288px] h-[324px] bg-[#FFFFFF] border border-[#C4C6D3] rounded-[12px] shadow-[0px_25px_50px_-12px_#00000040] overflow-hidden flex flex-col justify-between"
                    style={{
                      top: `${dropdownCoords.top}px`,
                      right: `${dropdownCoords.right}px`,
                    }}
                  >
                    <div className="bg-[#EEF4FF] h-[85px] p-[20px] border-b border-[#C4C6D3] flex flex-col justify-center shrink-0">
                      <h4 className="w-[246px] text-[16px] font-bold leading-[20px] text-[#121C28] flex items-center truncate">
                        {fullName}
                      </h4>
                      <p className="w-[246px] text-[14px] font-normal leading-[24px] text-[#434653] truncate flex items-center">
                        {userEmail}
                      </p>
                    </div>

                    {/* Menu Items Loop */}
                    <div className="h-[168px] p-[8px] flex flex-col gap-[4px]">
                      {menuItems.map((item) => {
                        const itemBtnClass = "flex items-center gap-[16px] w-[270px] h-[48px] px-[16px] py-[12px] rounded-[8px] bg-transparent hover:bg-gradient-to-r hover:from-[#BFC5FF] hover:to-[#F4F5FF] transition-all duration-300 ease-linear cursor-pointer";

                        if (item.type === "link") {
                          return (
                            <Link
                              key={item.to}
                              to={item.to}
                              onClick={() => setIsProfileDropdownOpen(false)}
                              className={itemBtnClass}
                            >
                              <img src={item.icon} alt={item.label} className={`${item.iconSize} object-contain shrink-0`} />
                              <span className="h-[24px] text-[16px] font-normal leading-[24px] text-[#121C28] flex items-center whitespace-nowrap">
                                {item.label}
                              </span>
                            </Link>
                          );
                        }

                        return (
                          <button
                            key={item.label}
                            type="button"
                            onClick={() => {
                              setIsProfileDropdownOpen(false);
                              item.action();
                            }}
                            className={itemBtnClass}
                          >
                            <img src={item.icon} alt={item.label} className={`${item.iconSize} object-contain shrink-0`} />
                            <span className="h-[24px] text-[16px] font-normal leading-[24px] text-[#121C28] flex items-center whitespace-nowrap">
                              {item.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="h-[69px] pt-[12px] pr-[8px] pb-[8px] pl-[8px] border-t border-[#C4C6D3] shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          setIsSignOutOpen(true);
                        }}
                        className="flex items-center gap-[16px] w-[270px] h-[48px] px-[16px] py-[12px] rounded-[8px] bg-transparent hover:bg-gradient-to-r hover:from-[#BFC5FF] hover:to-[#F4F5FF] transition-all duration-300 cursor-pointer"
                      >
                        <LogOut size={20} className="text-[#BA1A1A] shrink-0" />
                        <span className="text-[16px] font-semibold text-[#BA1A1A]">
                          Sign Out
                        </span>
                      </button>
                    </div>
                  </div>
                </>,
                document.body,
              )}
          </div>
        </div>
      </div>

      <ContactSupport
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {isSignOutOpen &&
        createPortal(
          <SignOutPopup
            onConfirm={handleSignOut}
            onCancel={() => setIsSignOutOpen(false)}
          />,
          document.body,
        )}
    </header>
  );
}
