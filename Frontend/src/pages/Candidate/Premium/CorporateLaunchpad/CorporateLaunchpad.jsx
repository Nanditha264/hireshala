import React, { useState } from "react";
import {
  Menu, ArrowRight, HelpCircle, Plus, Minus,
  CheckCircle, Building2, Users, Briefcase, TrendingUp,
  ShieldCheck, HelpCircle as QuestionIcon
} from "lucide-react";
import { Link } from "react-router-dom";

import ProjectsIcon from "../../../../assets/icons/Projects.svg";
import ExperiencedProfessionalsIcon from "../../../../assets/icons/ExperiencedProfessionals.svg";
import IndustryExposureIcon from "../../../../assets/icons/IndustryExposure.svg";
import monthProgramBadge from "../../../../assets/icons/12MonthProgram.svg";
import Dash from "../../../../assets/icons/Dash.svg";

/* Team components */
import HelpModal from "../../../landing_page/Premium/components/HelpModal";

/* =====================================================
   Data & Constants
===================================================== */

const HERO_CARDS = [
  { icon: CheckCircle, title: "Real Project" },
  { icon: Building2, title: "Corporate Exposure" },
  { icon: TrendingUp, title: "In Demand Skills" },
  { icon: Briefcase, title: "Career Growth" },
];

const PROGRAM_BENEFITS = [
  {
    icon: ProjectsIcon,
    title: "Work on real company projects",
    desc: "Gain hands-on experience by working on live projects from our trusted industry partners.",
  },
  {
    icon: ExperiencedProfessionalsIcon,
    title: "Learn from experienced professionals",
    desc: "Receive guidance and feedback from industry experts to accelerate your career growth.",
  },
  {
    icon: IndustryExposureIcon,
    title: "Gain practical industry experience",
    desc: "Bridge the gap between theory and practice with real-world workflows and professional standards.",
  },
];

const AUDIENCE_SECTIONS = [
  {
    num: "01",
    title: "College Students / Recent Graduates",
    desc: "Transition smoothly from campus life to a corporate career. Our program is designed to bridge the gap between academic theory and industry reality.",
    numBgImage: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&auto=format&fit=crop&q=80",
    reverse: false,
  },
  {
    num: "02",
    title: "Career Switchers",
    desc: "Whether you're changing your career or starting fresh, we'll help you learn the right tech skills, gain real-world experience, and confidently begin your journey in the tech industry.",
    numBgImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80",
    reverse: true,
  },
  {
    num: "03",
    title: "Struggling with No Experience",
    desc: "For those who don't have, but want to build the next generation of digital products and services. We focus on portfolio-building projects that prove your capabilities to potential employers.",
    numBgImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&auto=format&fit=crop&q=80",
    reverse: false,
  },
  {
    num: "04",
    title: "Want Real Industry Exposure",
    desc: "Get hands-on experience that prepares you for the workplace, not just the classroom lectures. Work alongside professionals on real-world challenges and learn the workflows of tech companies.",
    numBgImage: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&auto=format&fit=crop&q=80",
    reverse: true,
  },
];

const FAQ_ITEMS = [
  {
    q: "Who is this program for?",
    a: "Anyone in their final year of college, a recent graduate, or starting a new career and looking for real work experience.",
  },
  {
    q: "How much does it cost?",
    a: "The program fee is ₹2,00,000. EMI options are available.",
  },
  {
    q: "What is included in the fee?",
    a: "12 months of work experience, live project work, and corporate exposure.",
  },
  {
    q: "Do you guarantee a job after 12 months?",
    a: "No, We give you 12 months of real work experience. A job depends on your performance and the market. But you will be much more employable than before.",
  },
  {
    q: "Where will I work?",
    a: "It can be remote, hybrid or on-site depending upon company's requirements.",
  },
  {
    q: "What domains are available?",
    a: "Tech (Development/IT), Data & Analytics, Marketing & Growth, Operations & Management, Design & UX, and many more.",
  },
  {
    q: "What if the company is not a good fit?",
    a: "We match you carefully based on your skills and preferences.",
  },
  {
    q: "Can I get a refund if I leave early?",
    a: "Refund policies vary. Please check the full terms and conditions before enrolling.",
  },
];

/* =====================================================
   Main Component
===================================================== */

export default function CorporateLaunchpad() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [helpOpen, setHelpOpen] = useState(false);

  const handleOpenHelp = () => setHelpOpen(true);
  const handleCloseHelp = () => setHelpOpen(false);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? -1 : index);
  };

  return (
    <main className="grow relative px-4 sm:px-6 lg:px-8 py-6 max-w-[1400px] w-full mx-auto space-y-0 pb-0">
      <style>{`
        /* Settings sits outside <nav>, so its icon needs its own rule */
        aside a[href*="settings"] svg {
          color: #FFFFFF !important;
        }
      `}</style>

      {/* =====================================================
          1. Hero Section
      ===================================================== */}
<section className="relative overflow-hidden rounded-3xl px-4 py-8 sm:p-10 lg:p-12 text-white
bg-[#000A26]
sm:bg-[#001F5C]
bg-[radial-gradient(circle_at_92%_8%,rgba(48,105,220,0.78)_0%,rgba(48,105,220,0)_30%),radial-gradient(circle_at_100%_100%,rgba(29,78,216,0.38)_0%,rgba(29,78,216,0)_42%),radial-gradient(circle_at_0%_100%,rgba(0,54,150,0.2)_0%,rgba(0,54,150,0)_35%)]
sm:bg-[radial-gradient(circle_at_92%_8%,rgba(59,130,246,0.95)_0%,rgba(59,130,246,0)_32%),radial-gradient(circle_at_100%_100%,rgba(37,99,235,0.65)_0%,rgba(37,99,235,0)_45%),radial-gradient(circle_at_0%_100%,rgba(0,92,210,0.45)_0%,rgba(0,92,210,0)_38%)]
shadow-[0_30px_70px_rgba(0,0,0,0.28),0_12px_28px_rgba(0,0,0,0.16)]">
        {/* Background Glow */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-55 -right-55 w-[760px] h-[760px] rounded-full bg-[radial-gradient(circle,rgba(56,116,232,0.72)_0%,rgba(56,116,232,0)_70%)]" />
          <div className="absolute top-35 -right-30 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.32)_0%,rgba(29,78,216,0)_75%)]" />
          <div className="absolute -bottom-65 -left-55 w-[620px] h-[620px] rounded-full bg-[radial-gradient(circle,rgba(30,58,138,0.3)_0%,rgba(30,58,138,0)_75%)]" />
          <div className="absolute -bottom-30 left-30 w-[380px] h-[380px] rounded-full bg-[radial-gradient(circle,rgba(0,64,180,0.24)_0%,rgba(0,64,180,0)_70%)]" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center max-w-6xl mx-auto">
          
          {/* Trusted Badge */}
          <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-1.5 sm:py-2 rounded-full border border-[#FECA26] bg-[rgba(199,199,199,0.20)] backdrop-blur-md max-w-full">
            <ShieldCheck
              className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-white shrink-0"
              strokeWidth={2.4}
            />

            <span className="uppercase font-medium text-white text-[clamp(0.5rem,1.9vw,1rem)] sm:text-base tracking-[clamp(0.2px,0.4vw,2px)] whitespace-nowrap leading-none">
              Trusted by Students Preferred by Companies.
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="mt-6 max-w-[700px] md:mb-4 text-center text-5xl sm:text-4xl lg:text-[54px] font-semibold tracking-tight leading-tight lg:leading-[72px]">
  Are You A <br className="sm:hidden" />
  <span className="bg-gradient-to-r from-[#f8f0ce] via-[#FACC15] to-[#F59E0B] bg-clip-text text-transparent">
    Fresher ?
  </span>
</h1>

          {/* Description */}
       <p className="mt-4 text-sm sm:text-base text-blue-100 max-w-[300px] sm:max-w-xl leading-relaxed text-center">
  Struggling to land your first job? No Problem. Enroll in the Corporate Launchpad Program and work with our trusted industry partners.
</p>
{/* Feature Cards Grid */}
{/* Feature Cards Grid */}
{/* Feature Cards Grid */}
<div className="md:mt-12 mt-6  w-full max-w-[1120px] rounded-2xl p-3 transition-all duration-300 sm:border sm:border-[#F3F4F6] sm:bg-white/80 sm:backdrop-blur-sm sm:shadow-[0_4px_4px_rgba(0,0,0,0.25)] sm:hover:shadow-[0_18px_40px_rgba(15,23,42,0.18)]">
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
    {HERO_CARDS.map((card, idx) => {
      const Icon = card.icon;
      return (
        <div
          key={idx}
          className="group relative rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4 flex flex-col items-center justify-center text-center transition-all duration-300 hover:border-[#FACC15]/50 hover:bg-white/10 sm:flex-row sm:justify-start sm:text-left sm:p-0 sm:px-4 sm:h-[85px] sm:border-[#E2E8F0] sm:bg-white sm:hover:border-[#BFD7FF] sm:hover:shadow-[0_18px_42px_rgba(15,23,42,0.13)] sm:backdrop-blur-none"
        >

          <div className="w-14 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-white/20 sm:bg-[#EEF3FF] sm:group-hover:bg-[#E8F2FF] mb-2 sm:mb-0 sm:mr-4">
            <Icon size={28} className="text-white sm:text-[22px] sm:text-[#0A3EA9]" strokeWidth={2} />
          </div>

          <span className="text-base font-semibold leading-6 text-white transition-colors duration-300 group-hover:text-[#FACC15] sm:text-[15px] sm:text-[#132A63] sm:group-hover:text-[#0B3EA4]">
            {card.title}
          </span>
        </div>
      );
    })}
  </div>
</div>

</div>
      </section>

   
{/* =====================================================
    Program Benefits Section - FIXED
===================================================== */}
<section className="text-center max-w-4xl mx-auto pt-4 mt-16">
  <h2 className="text-4xl sm:text-5xl font-bold text-[#000B28] tracking-tight uppercase">
    Program <span className="text-[#EAB308]">Benefits</span>
  </h2>
  <p className="mt-2 text-sm sm:text-base text-slate-500 max-w-xl mx-auto">
    Unlock your potential with our comprehensive career growth framework.
  </p>

  {/* Benefit Cards */}
  <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
    {PROGRAM_BENEFITS.map((item, idx) => (
      <div 
        key={idx} 
        className="group flex flex-col items-center text-center rounded-[28px] border border-transparent px-4 py-6 transition-all duration-300 hover:border-[#D4A42F]/45 hover:bg-white hover:shadow-lg"
      >
        <div className="relative mb-6">
          <div className="w-[106px] h-[106px] rounded-full border border-[#C8CFDE] bg-[#EEF3FF] flex items-center justify-center">
            <img
              src={item.icon}
              alt={item.title}
              className="w-[42px] h-[42px] object-contain"
            />
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#FFD15C] flex items-center justify-center text-[#001A3D] text-[15px] font-bold shadow">
            +
          </div>
        </div>
        
        <h3 className="text-[22px] leading-[30px] font-bold text-[#001A3D] w-[300px] transition-colors duration-300 group-hover:text-[#D4A42F]">
          {item.title}
        </h3>
        
        <p className="mt-3 max-w-[330px] text-sm leading-[22px] text-[#6B7280] font-normal">
          {item.desc}
        </p>
      </div>
    ))}
  </div>
</section>
      {/* =====================================================
          3. Investment Section
      ===================================================== */}
      <section className="mt-8 sm:mt-12 rounded-3xl bg-[#031B4E] p-4 sm:p-10 lg:p-12 text-white shadow-xl">
        <div className="flex flex-row items-end lg:items-center justify-between gap-3 sm:gap-8">
          <div className="space-y-2 sm:space-y-4 max-w-2xl min-w-0">
            {/* Investment Badge */}
            <div className="inline-flex items-center rounded-lg border border-[rgba(255,224,136,0.30)] bg-[rgba(255,224,136,0.20)] px-2 py-1 sm:px-4 sm:py-2">
              <span className="uppercase font-bold text-[6px] leading-[9px] tracking-[0.6px] sm:text-[10px] sm:leading-[15px] sm:tracking-[1px] text-[#FFE088]">
                PROGRAM INVESTMENT
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-base sm:text-3xl lg:text-4xl font-bold tracking-tight">
              Invest in Your <span className="text-[#EAB308]">Future</span>
            </h2>

            {/* Description */}
            <p className="mt-1 sm:mt-4 max-w-full lg:max-w-[560px] text-[9px] leading-[1.35] sm:text-base sm:leading-6 font-normal text-[#B8C3DD]">
              Our 12-month program helps you build practical skills, gain real-world experience, and grow your career with confidence.
            </p>

            {/* Price Display */}
     <div className="pt-1 sm:pt-2 flex flex-nowrap items-baseline gap-1 sm:gap-3 whitespace-nowrap">
  <span className="font-manrope text-2xl sm:text-5xl font-bold leading-[1.1] tracking-tight whitespace-nowrap">
    ₹ 2,00,000
  </span>

  <span className="text-[5px] sm:text-xs uppercase tracking-wider text-slate-400 font-semibold whitespace-nowrap">
    (Full Program Fee)
  </span>
</div>
          </div>

          {/* CTA Button */}
          <div className="w-auto lg:w-auto shrink-0">
            <Link 
              to="/student/go-premium/corporate-launchpad/apply"
              className="w-auto inline-flex items-center justify-center gap-1 sm:gap-3 px-3 sm:px-8 py-1.5 sm:py-4 rounded-md sm:rounded-xl bg-[#EAB308] hover:bg-[#CA8A04] text-slate-900 font-extrabold text-[9px] sm:text-base shadow-lg transition-all cursor-pointer"
            >
              <span>Apply Now</span>
              <ArrowRight size={13} className="sm:w-5 sm:h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================
          4. Who This Is For
      ===================================================== */}
      <section className="mb-4 sm:mb-0 rounded-3xl bg-[#F0F5FF] p-4 sm:p-10 lg:p-12">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#002068]">
            Who This Is <span className="text-[#EAB308]">For?</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            The Launchpad is designed for high-potential individuals who are ready to make a significant impact in the tech industry.
          </p>
        </div>

        {/* Alternating Rows */}
       <div className="max-w-5xl mx-auto">

  {/* ================= MOBILE ================= */}
  <div className="block lg:hidden space-y-3">

    {AUDIENCE_SECTIONS.map((item, idx) => (
      <div
        key={idx}
        className="w-full h-[100px] bg-white rounded-xl border border-slate-100 shadow-sm px-2.5 py-2 flex items-center gap-3"
      >

        {/* Number Image */}
        <div
          className={`shrink-0 ${
            item.reverse ? "order-2 ml-auto" : "order-1"
          }`}
        >
          <div className="w-[52px] h-[42px] rounded-lg border-2 border-[#FACC15] bg-[#FFFCF0] overflow-hidden flex items-center justify-center">

            <div
              className="text-[32px] leading-none font-black tracking-[-3px] bg-cover bg-center bg-clip-text text-transparent"
              style={{
                backgroundImage: `url(${item.numBgImage})`,
              }}
            >
              {item.num}
            </div>

          </div>
        </div>

        {/* Text */}
        <div
          className={`flex-1 min-w-0 ${
            item.reverse ? "order-1" : "order-2"
          }`}
        >
          <h3 className="text-[10px] font-bold leading-tight text-[#002068]">
            {item.title}
          </h3>

          <p className="mt-1 text-[10px] leading-[1.3] text-slate-500">
            {item.desc}
          </p>
        </div>

      </div>
    ))}

  </div>


  {/* ================= DESKTOP ================= */}
  <div className="hidden lg:block">

    <div className="space-y-8">

      {AUDIENCE_SECTIONS.map((item, idx) => (
        <div
          key={idx}
          className={`flex flex-row items-center gap-8 ${
            item.reverse ? "flex-row-reverse" : ""
          }`}
        >

          {/* Number Image Container */}
          <div className="w-1/2 flex justify-center">
            <div className="relative w-full max-w-md h-52 sm:h-60 rounded-2xl border-2 border-[#FACC15]/40 bg-white shadow-sm overflow-hidden flex items-center justify-center">

              <div
                className="text-[120px] sm:text-[150px] font-black tracking-tighter select-none bg-cover bg-center bg-clip-text text-transparent"
                style={{
                  backgroundImage: `url(${item.numBgImage})`,
                }}
              >
                {item.num}
              </div>

            </div>
          </div>

          {/* Text Content */}
          <div className="w-1/2 space-y-3 text-left">

            <h3 className="text-xl sm:text-3xl font-bold text-[#000B28]">
              {item.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {item.desc}
            </p>

          </div>

        </div>
      ))}

    </div>

  </div>

</div>
      </section>

      {/* =====================================================
          5. FAQ Section
      ===================================================== */}
      <section className="relative -mx-4 sm:-mx-6 lg:-mx-8 w-[calc(100%+2rem)] sm:w-[calc(100%+3rem)] lg:w-[calc(100%+4rem)] pt-4 sm:pt-24 pb-24 overflow-hidden bg-[#0D215B] bg-[radial-gradient(circle_at_35%_45%,rgba(0,73,197,1)_0%,rgba(13,33,91,1)_55%,rgba(13,33,91,1)_100%)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start px-4 sm:px-6 lg:px-8">

          {/* Left Side */}
<div className="lg:col-span-5 min-w-0 flex flex-col items-start gap-0 justify-start pt-2 sm:pt-8 lg:pt-10 lg:pl-6 xl:pl-8">  
  {/* Custom Metallic Gold Badge */}
  <div className="group relative mb-3 sm:mb-5 inline-flex items-center justify-center rounded-full p-[1.5px] bg-gradient-to-r from-[#D4A42F] via-[#FFE279] to-[#996A13] transition-all duration-300 hover:shadow-[0_0_12px_rgba(245,184,0,0.2)]">
    
    {/* Ultra-Soft Gold Edge Shines (Left & Right) */}
    <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-4 rounded-full bg-[#FFE58F]/40 blur-[2px] opacity-20 pointer-events-none" />
    <div className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-4 rounded-full bg-[#FFE58F]/40 blur-[2px] opacity-20 pointer-events-none" />

    {/* Ultra-Light Constant Micro Particles */}
    
    {/* Expanded Left Cluster */}
    <div className="absolute -top-6 -left-14 w-[1px] h-[1px] rounded-full bg-[#FFE58F] opacity-[0.18]" />
    <div className="absolute -top-5 -left-8 w-[1px] h-[1px] rounded-full bg-[#F5B800] opacity-[0.15]" />
    <div className="absolute -top-4 -left-12 w-[1px] h-[1px] rounded-full bg-[#FFE58F] opacity-[0.2]" />
    <div className="absolute -top-3 -left-5 w-[1.5px] h-[1.5px] rounded-full bg-[#FFE58F] opacity-[0.22]" />
    <div className="absolute -top-2 -left-10 w-[1px] h-[1px] rounded-full bg-[#F5B800] opacity-[0.25]" />
    <div className="absolute top-0 -left-15 w-[1px] h-[1px] rounded-full bg-[#FFE58F] opacity-[0.12]" />
    <div className="absolute top-1 -left-7 w-[1.5px] h-[1.5px] rounded-full bg-[#F5B800] opacity-[0.24]" />
    <div className="absolute top-3 -left-11 w-[1px] h-[1px] rounded-full bg-[#FFE58F] opacity-[0.18]" />
    <div className="absolute top-4 -left-6 w-[1px] h-[1px] rounded-full bg-[#F5B800] opacity-[0.2]" />
    <div className="absolute bottom-1 -left-14 w-[1px] h-[1px] rounded-full bg-[#F5B800] opacity-[0.15]" />
    <div className="absolute bottom-2 -left-9 w-[1px] h-[1px] rounded-full bg-[#FFE58F] opacity-[0.18]" />
    <div className="absolute -bottom-2 -left-12 w-[1.5px] h-[1.5px] rounded-full bg-[#F5B800] opacity-[0.22]" />
    <div className="absolute -bottom-3 -left-6 w-[1px] h-[1px] rounded-full bg-[#F5B800] opacity-[0.22]" />
    <div className="absolute -bottom-5 -left-10 w-[1px] h-[1px] rounded-full bg-[#FFE58F] opacity-[0.16]" />
    <div className="absolute -bottom-6 -left-4 w-[1px] h-[1px] rounded-full bg-[#FFE58F] opacity-[0.18]" />

    {/* Top & Center Cluster */}
    <div className="absolute -top-5 left-8 w-[1px] h-[1px] rounded-full bg-[#FFE58F] opacity-[0.22]" />
    <div className="absolute -top-3 left-16 w-[1px] h-[1px] rounded-full bg-[#F5B800] opacity-[0.18]" />
    <div className="absolute -top-4 right-20 w-[1px] h-[1px] rounded-full bg-[#FFE58F] opacity-[0.2]" />
    <div className="absolute -top-2 right-10 w-[1.5px] h-[1.5px] rounded-full bg-[#FFE58F] opacity-[0.25]" />

    {/* Right Cluster */}
    <div className="absolute -top-3 -right-6 w-[1px] h-[1px] rounded-full bg-[#FFE58F] opacity-[0.22]" />
    <div className="absolute top-1 -right-10 w-[1px] h-[1px] rounded-full bg-[#F5B800] opacity-[0.18]" />
    <div className="absolute top-4 -right-8 w-[1.5px] h-[1.5px] rounded-full bg-[#FFE58F] opacity-[0.25]" />
    <div className="absolute -bottom-2 -right-7 w-[1px] h-[1px] rounded-full bg-[#F5B800] opacity-[0.2]" />

    {/* Bottom Cluster */}
    <div className="absolute -bottom-4 left-6 w-[1px] h-[1px] rounded-full bg-[#F5B800] opacity-[0.18]" />
    <div className="absolute -bottom-3 left-24 w-[1px] h-[1px] rounded-full bg-[#FFE58F] opacity-[0.22]" />
    <div className="absolute -bottom-5 right-16 w-[1px] h-[1px] rounded-full bg-[#F5B800] opacity-[0.18]" />
    <div className="absolute -bottom-3 right-8 w-[1.5px] h-[1.5px] rounded-full bg-[#FFE58F] opacity-[0.25]" />

    {/* Inner Pill Container */}
    <div className="rounded-full bg-[#031B4E] px-6 py-2 flex items-center justify-center">
      <span className="text-[12px] font-bold tracking-[2.5px] uppercase text-[#F5B800] drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
        12 Month Program
      </span>
    </div>
  </div>

  {/* Heading */}
<h2 className="font-bold text-white w-full text-[clamp(32px,2.7vw,44px)] leading-tight lg:leading-[50px] tracking-[-0.96px]">
<span className="block whitespace-nowrap">Corporate Launchpad</span>
<span className="block whitespace-nowrap">Frequently Asked</span>
<span className="block whitespace-nowrap text-[#F5B800]">Questions</span>
  </h2>

  <div className="fixed right-6 sm:right-10 md:right-16 bottom-16 sm:bottom-24 md:bottom-32 z-50 pointer-events-auto">
        <button
          type="button"
          onClick={handleOpenHelp}
          className="inline-flex items-center  justify-center bg-[#e3b224] hover:bg-[#f0c33a] text-[#00174B] font-hanken font-extrabold px-6 sm:px-8 py-3.5 sm:py-4 rounded-[16px] shadow-[0_8px_25px_rgba(227,178,36,0.5)] border border-amber-300/40 hover:scale-[1.05] active:scale-[0.97] transition-all duration-200 cursor-pointer select-none focus:outline-none text-sm sm:text-base whitespace-nowrap"
        >
          Need Help ?
        </button>
      </div>
            <p className="mt-2.5 max-w-[420px] text-lg sm:text-xl leading-relaxed text-white/90 font-normal">
              Everything you need to know about our <span className="whitespace-nowrap">12&#8209;month</span> career transformation program
            </p>

            <img
              src={Dash}
              alt="dash"
              className="mt-1 w-12 h-[2px]"
            />
          </div>

          {/* Right Side */}
<div className="lg:col-span-7 min-w-0 flex flex-col gap-4 pt-0 sm:pt-6 lg:pt-4">       
      {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;

              return (
                <div
                  key={idx}
                  className="w-full rounded-3xl border border-white/10 bg-white/[0.04] overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full min-h-[60px] py-3 px-6 flex items-center cursor-pointer gap-4"
                  >
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-bold text-[#AAB3C5] bg-white/5 border border-white/10 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </div>

                    <div className="flex-1 text-left">
                      <span className={`text-white text-base sm:text-lg ${isOpen ? "font-bold" : "font-semibold"}`}>
                        {faq.q}
                      </span>
                    </div>

                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/5 border border-white/10 shrink-0">
                      {isOpen ? (
                        <Minus size={16} className="text-white" />
                      ) : (
                        <Plus size={16} className="text-white" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 py-5 text-[#D9E4FF] text-base leading-7">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Single Floating Action Button: NEED HELP */}
 

      <HelpModal
        isOpen={helpOpen}
        onClose={handleCloseHelp}
        defaultProgram="Corporate Launchpad"
      />
    </main>
  );
}