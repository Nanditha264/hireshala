import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, ChevronDown } from "lucide-react";

import Logo from "../../../assets/icons/main_logo.svg";
import igIcon from "../../../assets/icons/ig.svg";
import LinkedinIcon from "../../../assets/icons/linkedin.svg";
import WhatsappIcon from "../../../assets/icons/whatsapp.svg";
import XIcon from "../../../assets/icons/x.svg";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (title) => {
    setOpenAccordion((prev) => (prev === title ? null : title));
  };

  const handleLinkClick = (e, to) => {
    if (to && to.includes("#")) {
      const [path, hashId] = to.split("#");
      const currentPath = window.location.pathname;
      const targetPath = path || "/";
      if (currentPath === targetPath && hashId) {
        e.preventDefault();
        const element = document.getElementById(hashId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
          window.history.pushState(null, "", `#${hashId}`);
        }
      }
    }
  };

  const navigationColumns = [
    {
      title: "For Students",
      links: [
        { label: "Jobs", to: "/jobs" },
        { label: "Internships", to: "/internships" },
        {
          label: "Premium Internship Program",
          to: "/premium",
        },
        {
          label: "Premium Corporate Launchpad",
          to: "/premium/corporate-launchpad",
        },
        {
          label: "Career Guidance",
          to: "/#guidance-and-support",
        },
      ],
    },
    {
      title: "For Companies",
      links: [
        {
          label: "Post a Job",
          to: "/recruiter-login",
        },
        {
          label: "Post an Internship",
          to: "/recruiter-login",
        },
      ],
    },
    {
      title: "Resources",
      links: [
        {
          label: "Grievance Redressal",
          to: "#",
        },
        {
          label: "Privacy Policy",
          to: "#",
        },
        {
          label: "Terms of Services",
          to: "#",
        },
        {
          label: "For Colleges & TPOs",
          to: "/colleges&tpos",
        },
      ],
    },
  ];

  const contactInfo = [
    {
      icon: Phone,
      label: "+91 9876543210",
      href: "tel:+919876543210",
    },
    {
      icon: Mail,
      label: "hello@hireshala.com",
      href: "mailto:hello@hireshala.com",
    },
  ];

  const socialLinks = [
    {
      label: "Instagram",
      href: "#",
      icon: igIcon,
      size: "w-10 h-10",
    },
    {
      label: "LinkedIn",
      href: "#",
      icon: LinkedinIcon,
      size: "w-6 h-6",
    },
    {
      label: "WhatsApp",
      href: "#",
      icon: WhatsappIcon,
      size: "w-15 h-15",
    },
    {
      label: "X",
      href: "#",
      icon: XIcon,
      size: "w-6 h-6",
    },
  ];

  return (
    <footer className="w-full bg-gradient-to-b from-[#0047C0] to-[#012C78] text-white">
      {/* =====================================================
          UPPER FOOTER
      ====================================================== */}

      <div className="mx-auto max-w-7xl px-6 pb-8 pt-10 md:pb-10 md:pt-16">
        {/* =====================================================
            LOGO
            (main_logo.svg already contains the "RECRUIT. CONNECT.
            GROW." tagline baked into the artwork — do NOT add a
            second text element here, it duplicates the image.)
        ====================================================== */}

        <div
          className="mb-8 flex flex-col items-start md:mb-12"
          style={{ marginLeft: "-10px" }}
        >
          <Link
            to="/"
            className="flex items-center justify-start"
          >
            <img
              src={Logo}
              alt="Hireshala - Recruit. Connect. Grow."
              className="block h-10 w-auto object-contain md:h-[46px] -ml-5 "
            />
          </Link>
        </div>

        {/* =====================================================
            MOBILE ACCORDION
        ====================================================== */}

        <div className="mb-8 block space-y-3 md:hidden">
          {navigationColumns.map((col, colIdx) => {
            const isOpen = openAccordion === col.title;

            return (
              <div
                key={colIdx}
                className="border-b border-white/15 pb-3"
              >
                <button
                  onClick={() => toggleAccordion(col.title)}
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    py-1
                    text-left
                    text-base
                    font-bold
                    text-white
                    focus:outline-none
                  "
                >
                  <span>{col.title}</span>

                  <ChevronDown
                    size={20}
                    className={`transition-transform duration-200 ${isOpen
                        ? "rotate-180 text-yellow-400"
                        : "text-white/80"
                      }`}
                  />
                </button>

                {isOpen && (
                  <div className="mt-2 rounded-xl bg-[#012C95]/50 p-3.5">
                    <ul className="space-y-2.5 text-sm text-white/90">
                      {col.links.map((link, linkIdx) => {
                        const isInternal = link.to.startsWith("/");

                        return (
                          <li key={linkIdx}>
                            {isInternal ? (
                              <Link
                                to={link.to}
                                onClick={(e) => handleLinkClick(e, link.to)}
                                className="
                                  inline-block
                                  transition-colors
                                  hover:text-yellow-400
                                "
                              >
                                {link.label}
                              </Link>
                            ) : (
                              <a
                                href={link.to}
                                onClick={(e) => handleLinkClick(e, link.to)}
                                className="
                                  inline-block
                                  transition-colors
                                  hover:text-yellow-400
                                "
                              >
                                {link.label}
                              </a>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}

          {/* Contact Us */}
          <div className="border-b border-white/15 pb-3">
            <button
              onClick={() => toggleAccordion("Contact Us")}
              className="
                flex
                w-full
                items-center
                justify-between
                py-1
                text-left
                text-base
                font-bold
                text-white
                focus:outline-none
              "
            >
              <span>Contact Us</span>

              <ChevronDown
                size={20}
                className={`transition-transform duration-200 ${openAccordion === "Contact Us"
                    ? "rotate-180 text-yellow-400"
                    : "text-white/80"
                  }`}
              />
            </button>

            {openAccordion === "Contact Us" && (
              <div className="mt-2 rounded-xl bg-[#012C95]/50 p-3.5">
                <ul className="mb-4 space-y-3 text-sm text-white/90">
                  {contactInfo.map((info, infoIdx) => {
                    const IconComponent = info.icon;

                    return (
                      <li
                        key={infoIdx}
                        className="flex items-center gap-3"
                      >
                        <IconComponent
                          size={18}
                          className="shrink-0 text-white/90"
                        />

                        <a
                          href={info.href}
                          className="transition-colors hover:text-yellow-400"
                        >
                          {info.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-start gap-5 pt-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                aria-label={social.label}
                className="transition-transform duration-300 hover:scale-110"
              >
                <img
                  src={social.icon}
                  alt={social.label}
                  className="h-7 w-7 object-contain"
                />
              </a>
            ))}
          </div>
        </div>

        {/* =====================================================
            DESKTOP FOOTER
        ====================================================== */}

        <div className="mb-12 hidden grid-cols-4 md:grid lg:gap-20">
          {navigationColumns.map((col, colIdx) => (
            <div
              key={colIdx}
              className={colIdx !== 0 ? "md:ml-12" : ""}
            >
              <h5
                className="
                  relative
                  mb-4
                  inline-block
                  pb-2
                  text-base
                  font-bold
                  tracking-wide
                  text-white
                  md:text-lg
                "
              >
                {col.title}

                <span
                  className="
                    absolute
                    bottom-0
                    left-0
                    h-px
                    w-8
                    bg-gradient-to-r
                    from-white
                    via-white/60
                    to-transparent
                  "
                />
              </h5>

              <ul className="space-y-2.5 text-sm text-white/80">
                {col.links.map((link, linkIdx) => {
                  const isInternal = link.to.startsWith("/");

                  return (
                    <li key={linkIdx}>
                      {isInternal ? (
                        <Link
                          to={link.to}
                          onClick={(e) => handleLinkClick(e, link.to)}
                          className="inline-block transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.to}
                          onClick={(e) => handleLinkClick(e, link.to)}
                          className="inline-block transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div className="md:ml-15">
            <h5
              className="
                relative
                mb-3
                pb-2
                text-base
                font-bold
                tracking-wide
                text-white
                md:text-lg
              "
            >
              Contact us

              <span
                className="
                  absolute
                  bottom-0
                  left-0
                  h-px
                  w-8
                  bg-gradient-to-r
                  from-white
                  via-white/60
                  to-transparent
                "
              />
            </h5>

            <ul className="mb-6 space-y-3.5 text-sm text-white/80">
              {contactInfo.map((info, infoIdx) => {
                const IconComponent = info.icon;

                return (
                  <li
                    key={infoIdx}
                    className="flex items-center gap-3"
                  >
                    <IconComponent
                      size={18}
                      className="text-white/90"
                    />

                    <a
                      href={info.href}
                      className="
                        min-w-0
                        flex-1
                        break-all
                        whitespace-normal
                        text-[12px]
                        leading-5
                        transition-colors
                        hover:text-white
                        sm:text-[13px]
                        md:text-[13px]
                        lg:text-sm
                      "
                    >
                      {info.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="transition-transform duration-300 hover:scale-110"
                >
                  <img
                    src={social.icon}
                    alt={social.label}
                    className="h-8 w-8 object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          BOTTOM FOOTER
      ====================================================== */}

      <div className="w-full border-t border-white bg-[#012C95]">
        <div
          className="
            mx-auto
            flex
            max-w-7xl
            flex-col
            items-center
            justify-between
            gap-4
            px-6
            py-4
            sm:flex-row
          "
        >
          {/* Verified Hiring Partners */}
          <div className="flex items-center gap-2 text-sm font-semibold text-white/95">
            <svg
              width="26"
              height="29"
              viewBox="0 0 28 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M14 1L26 5.5V14C26 21 21 26.5 14 30C7 26.5 2 21 2 14V5.5L14 1Z"
                fill="white"
              />

              <path
                d="M8 15.5L12 19.5L20 11.5"
                stroke="#012C95"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span>Verified Hiring Partners</span>
          </div>

          {/* Copyright */}
          <div className="text-sm font-light text-white">
            © {currentYear} HireShala. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}