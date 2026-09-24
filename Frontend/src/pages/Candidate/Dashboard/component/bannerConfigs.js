// Banner 1 Assets
import banner1Effect from "../../../../assets/icons/banner_1_effect.svg";
import rectangle62 from "../../../../assets/icons/Rectangle 62.svg";
import rectangle62Mobile from "../../../../assets/icons/Rectangle 62 (1).svg";
import rectangle63 from "../../../../assets/icons/Rectangle 63.svg";
import rectangle63Mobile from "../../../../assets/icons/Rectangle 63 (1).svg";
import buildingOfficeIcon from "../../../../assets/icons/buildingOffice.svg";
import group201Icon from "../../../../assets/icons/Group 201.svg";
import calendarDotsIcon from "../../../../assets/icons/CalendarDots.svg";
import chartBarIcon from "../../../../assets/icons/ChartBar.svg";

// Banner 2 Assets
import decorativeElements from "../../../../assets/icons/Decorative Elements.svg";
import mobileBannerIcon from "../../../../assets/icons/mobile_banner_icon.svg";
import bannerMobileIcon2 from "../../../../assets/icons/banner_mobile_icon2.svg";

export const banner1Data = {
  variant: 1,
  titlePart1: "CORPORATE",
  titlePart2: "LAUNCHPAD",
  titlePart2Color: "#FE9A00",
  subPart1: "Launch Your Career.",
  subPart2: "Make Real Impact.",
  description:
    "A 12-month career acceleration journey that gives you real-world experience, industry exposure, and the skills employers value.",
  ctaTo: "/student/go-premium/corporate-launchpad",
  ctaLabel: "START YOUR JOURNEY",
  backgroundStyle: { backgroundColor: "#010B26" },
  backgroundImages: [
    {
      srcset: rectangle63,
      src: rectangle63Mobile,
      pictureClass: "absolute top-0 -left-6 md:left-0 z-0 pointer-events-none select-none",
      imgClass: "w-[291px] sm:w-[320px] md:w-[640px] h-[269px] md:h-[315px] object-cover object-left md:object-none opacity-100",
    },
    {
      srcset: rectangle62,
      src: rectangle62Mobile,
      pictureClass: "absolute bottom-0 right-0 z-10 pointer-events-none select-none",
      imgClass: "w-[105px] md:w-[281px] h-[134px] md:h-[225px] opacity-100",
    },
    {
      src: banner1Effect,
      pictureClass: "hidden md:block absolute top-0 right-0 h-[269px] md:h-[315px] w-auto pointer-events-none select-none z-20",
      imgClass: "h-[269px] md:h-[315px] w-auto",
    },
  ],
  hasDotGrid: true,
  highlightsTitle: "Real Work",
  highlightsSubtitle: "Real Impact.",
  highlights: [
    { icon: calendarDotsIcon, title: "12 - Month", subtitle: "Career Accelerator", alt: "12 - Month" },
    { icon: buildingOfficeIcon, title: "Corporate Environment", subtitle: "Exposure", alt: "Corporate Environment" },
    { icon: group201Icon, title: "Practical Workspace", subtitle: "Experience", alt: "Practical Workspace" },
    { icon: chartBarIcon, title: "Career Growth &", subtitle: "Professional Development", alt: "Career Growth" },
  ],
};

export const banner2Data = {
  variant: 2,
  titlePart1: "INTERNSHIP",
  titlePart2: "PROGRAM",
  titlePart2Color: "#004AE7",
  description:
    "Kickstart your career with verified internships and gain real world industry experience.",
  ctaTo: "/student/go-premium/internship-program",
  ctaLabel: "Explore Program",
  backgroundStyle: {
    background:
      "conic-gradient(from 134.74deg at -0.98% 39.88%, #010B26 -7.17deg, #04298C 4.01deg, #010B26 352.83deg, #04298C 364.01deg)",
  },
  backgroundImages: [
    {
      src: decorativeElements,
      pictureClass: "absolute top-0 right-0 w-[140px] md:hidden h-auto pointer-events-none select-none z-0 opacity-80",
      imgClass: "w-[140px] md:hidden h-auto",
    },
  ],
  featureItems: [
    {
      icon: mobileBannerIcon,
      line1: "Internship within 30 Days",
      line2: "100% Refund Assurance *",
    },
    {
      icon: bannerMobileIcon2,
      line1: "Verified opportunities",
      line2: "from Trusted Companies",
    },
  ],
  pills: ["Learn", "Intern", "Grow"],
  highlightSections: [
    {
      title: "Industry Exposure",
      items: ["Real Project Experience", "Professional Work Culture"],
    },
    {
      title: "Minimum 3 - Month Internship",
      items: ["Meaningful Learning Duration", "Practical Skill Development"],
    },
  ],
};
