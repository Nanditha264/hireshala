import { useState, useRef, useEffect, useCallback } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  User,
  Briefcase,
  Crown,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  GraduationCap,
  Building2,
  UserPlus,
} from "lucide-react";
import Logo from "../../../assets/icons/main_logo.svg";

const NAV_LINKS = [
  {
    label: "Internships",
    path: "/internships",
  },
  {
    label: "Job Opportunities",
    path: "/jobs",
  },
  {
    label: "Premium Opportunities",
    path: "/premium-opportunities",
    icon: <Crown size={18} className="text-yellow-400 fill-yellow-400/20" />,
  },
];

const SIGNUP_LINKS = [
  {
    label: "Candidate Sign Up",
    path: "/candidate-signup",
    icon: User,
  },
  {
    label: "Recruiter Sign Up",
    path: "/recruiter-signup",
    icon: Building2,
  },
];

const MOBILE_MENU_ITEMS = [
  {
    label: "Internships",
    path: "/internships",
    icon: GraduationCap,
  },
  {
    label: "Job Opportunities",
    path: "/jobs",
    icon: Briefcase,
  },
  {
    label: "Premium Opportunities",
    path: "/premium-opportunities",
    icon: Crown,
    iconClass: "text-[#F59E0B] fill-[#F59E0B]",
    hoverClass: "group-hover:text-[#F59E0B]",
  },
  {
    label: "Candidate Login",
    path: "/candidate-login",
    icon: User,
  },
  {
    label: "Recruiter Login",
    path: "/recruiter-login",
    icon: Building2,
  },
];

export default function Navbar() {
  const [signupOpen, setSignupOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSignupOpen, setMobileSignupOpen] = useState(false);

  const signupRef = useRef(null);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
    setMobileSignupOpen(false);
  }, []);

  // Handle outside click and escape key for signup dropdown
  useEffect(() => {
    function handleClickOutside(e) {
      if (signupRef.current && !signupRef.current.contains(e.target)) {
        setSignupOpen(false);
      }
    }

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setSignupOpen(false);
        closeMobileMenu();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeMobileMenu]);

  // Close mobile drawer on desktop resize
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 1280) {
        closeMobileMenu();
      }
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [closeMobileMenu]);

  return (
    <nav className="sticky top-0 z-50 w-full h-[69px] xl:h-[88px] bg-[#012C95] px-5 xl:px-6 flex items-center justify-between select-none rounded-b-[3px] xl:rounded-none text-white text-sm 2xl:text-lg font-normal">
      {/* 1. Logo Block */}
      <div className="flex flex-col items-center shrink-0 -ml-4 sm:ml-0">
        <Link to="/" className="flex items-center">
          <img
            src={Logo}
            alt="Hireshala"
            className="w-[200px] sm:w-[240px] h-auto xl:w-[240px] 2xl:w-[300px] 2xl:h-auto object-contain"
          />
        </Link>
      </div>

      {/* 2. Desktop Navigation & Action Items */}
      <div className="hidden xl:flex flex-1 items-center justify-between w-full ml-10 xl:ml-20 2xl:ml-32">
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.label}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-1.5 whitespace-nowrap text-white transition-all duration-200 ${
                isActive ? "font-semibold underline underline-offset-6" : ""
              }`
            }
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}

        {/* Right Action Group */}
        <div className="flex items-center gap-6 2xl:gap-8">
          {/* Auth Links */}
          <div className="flex items-center gap-4 2xl:gap-6">
            <Link
              to="/candidate-login"
              className="flex items-center gap-1.5 whitespace-nowrap text-white transform-gpu transition-all duration-200 ease-out hover:scale-115 hover:-translate-y-0.5 hover:text-white origin-center"
            >
              <User size={16} />
              Candidate Login
            </Link>

            <span className="h-7 w-px bg-white shrink-0" />

            <Link
              to="/recruiter-login"
              className="flex items-center gap-1.5 whitespace-nowrap text-white transform-gpu transition-all duration-200 ease-out hover:scale-115 hover:-translate-y-0.5 hover:text-white origin-center"
            >
              <Briefcase size={16} />
              Recruiter Login
            </Link>
          </div>

          {/* Sign Up Dropdown (Hover Trigger) */}
          <div
            className="relative"
            ref={signupRef}
            onMouseEnter={() => setSignupOpen(true)}
            onMouseLeave={() => setSignupOpen(false)}
          >
            <button
              type="button"
              onClick={() => setSignupOpen((prev) => !prev)}
              onFocus={() => setSignupOpen(true)}
              onBlur={(e) => {
                if (!signupRef.current?.contains(e.relatedTarget)) {
                  setSignupOpen(false);
                }
              }}
              className="flex items-center gap-1 bg-gradient-to-l from-[#C0DCFE] to-[#F8FBFE] text-[#012C95] px-4 py-2 rounded-lg font-normal cursor-pointer transform-gpu hover:scale-110 hover:-translate-y-0.5 hover:shadow-lg active:scale-95 transition-all duration-200 ease-out whitespace-nowrap"
              aria-haspopup="true"
              aria-expanded={signupOpen}
            >
              <span className="text-[14px] 2xl:text-[16px] font-medium">
                Sign Up
              </span>
              <ChevronDown
                size={20}
                className={`transition-transform duration-200 ${
                  signupOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`absolute top-full right-0 w-52 pt-2 z-50 transition-all duration-200 origin-top-right ${
                signupOpen
                  ? "opacity-100 scale-100 pointer-events-auto translate-y-0"
                  : "opacity-0 scale-95 pointer-events-none -translate-y-2"
              }`}
            >
              <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100">
                {SIGNUP_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    to={item.path}
                    className="block px-4 py-3 text-sm text-[#012C95] font-medium hover:bg-gray-100 transition-colors focus:bg-gray-100 focus:outline-none"
                    onClick={() => setSignupOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Mobile Hamburger Menu Toggle Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="block xl:hidden text-white hover:text-yellow-400 p-2 focus:outline-none cursor-pointer shrink-0"
        aria-label="Toggle Navigation Menu"
      >
        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* 4. Responsive Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="xl:hidden fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-w-[320px] sm:max-w-[360px] bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-slide-left rounded-l-3xl">
            <div>
              {/* Top Header Bar */}
              <div className="h-[64px] bg-[#012C95] px-6 flex items-center justify-end border-b border-[#012C95]">
                <button
                  onClick={closeMobileMenu}
                  className="text-white hover:opacity-80 p-1 cursor-pointer focus:outline-none"
                  aria-label="Close menu"
                >
                  <X size={26} />
                </button>
              </div>

              {/* Menu List Items */}
              <div className="flex flex-col py-2">
                {MOBILE_MENU_ITEMS.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <Link
                      key={item.label}
                      to={item.path}
                      onClick={closeMobileMenu}
                      className="flex items-center gap-4 px-6 py-4.5 border-b border-gray-100 hover:bg-blue-50/50 transition-colors group"
                    >
                      <IconComponent
                        size={22}
                        className={`shrink-0 ${item.iconClass || "text-[#012C95]"}`}
                      />
                      <span
                        className={`font-bold text-[16px] text-[#334155] ${
                          item.hoverClass || "group-hover:text-[#012C95]"
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Bottom CTA Sign Up Button & Options */}
            <div className="p-6 mb-4">
              <button
                type="button"
                onClick={() => setMobileSignupOpen((prev) => !prev)}
                className="w-full bg-[#DCEBFE] hover:bg-[#C7E0FE] border border-[#BFDBFE] text-[#012C95] font-bold text-[16px] py-3.5 px-6 rounded-2xl flex items-center justify-between shadow-sm active:scale-98 transition-all cursor-pointer"
                aria-expanded={mobileSignupOpen}
              >
                <div className="flex items-center gap-2.5">
                  <UserPlus size={20} className="text-[#012C95]" />
                  <span>Sign Up</span>
                </div>
                {mobileSignupOpen ? (
                  <ChevronDown size={20} className="text-[#012C95]" />
                ) : (
                  <ChevronUp size={20} className="text-[#012C95]" />
                )}
              </button>

              {mobileSignupOpen && (
                <div className="mt-2.5 flex flex-col gap-2 transition-all">
                  {SIGNUP_LINKS.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <Link
                        key={item.label}
                        to={item.path}
                        onClick={closeMobileMenu}
                        className="w-full bg-white hover:bg-[#F0F7FF] border border-[#BFDBFE] text-[#012C95] font-semibold text-[15px] py-3 px-5 rounded-xl flex items-center gap-3 transition-colors shadow-xs"
                      >
                        <IconComponent size={18} className="text-[#012C95]" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
