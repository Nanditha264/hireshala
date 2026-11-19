
import { useState } from "react";
import BannerCTA from "./BannerCTA";
import useProgramPricing from "../../../../hooks/useProgramPricing";
import ProgramDisabledModal from "../../../../components/ProgramDisabledModal";

// Banner 2 Assets
import groupIcon from "../../../../assets/icons/Group.svg";
import vectorIcon from "../../../../assets/icons/Vector.svg";
import decorativeElements from "../../../../assets/icons/Decorative Elements.svg";
import mobileBannerIcon from "../../../../assets/icons/mobile_banner_icon.svg";
import bannerMobileIcon2 from "../../../../assets/icons/banner_mobile_icon2.svg";

const PROGRAM_PILLS = ["Learn", "Intern", "Grow"];

/**
 * Banner2 Component - Internship Program
 */
const Banner2 = () => {
  const { internshipProgram } = useProgramPricing();
  const [disabledModalOpen, setDisabledModalOpen] = useState(false);
  const isAvailable = internshipProgram ? internshipProgram.isActive !== false : true;

  const timelineDays = internshipProgram?.selectionTimeline || 30;
  const rawDuration = String(internshipProgram?.programDuration || "3 - Month");
  const durationTitle = rawDuration.toLowerCase().includes("month")
    ? `Minimum ${rawDuration} Internship`
    : `Minimum ${rawDuration} - Month Internship`;

  const highlightSections = [
    {
      title: "Industry Exposure",
      items: ["Real Project Experience", "Professional Work Culture"],
    },
    {
      title: durationTitle,
      items: ["Meaningful Learning Duration", "Practical Skill Development"],
    },
  ];

  const handleCtaClick = () => {
    if (!isAvailable) {
      setDisabledModalOpen(true);
    }
  };

  return (
    <div
      className="relative w-full h-[269px] md:h-[315px] rounded-[16px] overflow-hidden cursor-default shadow-xl font-inter shrink-0 select-none p-3.5 sm:p-4 md:p-0"
      style={{
        background:
          "conic-gradient(from 134.74deg at -0.98% 39.88%, #010B26 -7.17deg, #04298C 4.01deg, #010B26 352.83deg, #04298C 364.01deg)",
      }}
    >
      {/* Top Right Corner Decorative Vector Graphic (Mobile only) */}
      <img
        src={decorativeElements}
        alt=""
        className="absolute top-0 right-0 w-[140px] md:hidden h-auto pointer-events-none select-none z-0 opacity-80"
      />

      {/* Localized Bottom-Left Blue Glow (Matching Figma) */}
      <div
        className="absolute -bottom-10 -left-10 w-[260px] md:w-[450px] h-[220px] md:h-[300px] pointer-events-none select-none z-0 rounded-full bg-[#004AE7]/35 blur-[45px]"
      />

      {/* Desktop Layout (md+) */}
      <div className="relative z-10 hidden md:block w-full h-full">
        {/* Title */}
        <h1 className="font-inter font-black text-[40px] leading-[47px] text-white uppercase tracking-normal absolute top-[25px] left-[35px] w-[564px] h-[70px]">
          INTERNSHIP <span className="text-[#004AE7]">PROGRAM</span>
        </h1>

        {/* Subtitle */}
        <p className="font-inter font-medium text-[14px] leading-[20px] text-white/80 absolute top-[92px] left-[35px] w-[367px] h-[36px]">
          Kickstart your career with verified internships and gain real world industry experience.
        </p>

        {/* Feature Highlights Row */}
        <div className="flex items-center absolute top-[144px] left-[35px] w-[556px] h-[64px] gap-[20px]">
          <div className="flex items-center gap-3 shrink-0 w-[263px] h-[64px]">
            <img src={groupIcon} alt="" className="shrink-0 w-[42px] h-[37px] object-contain" />
            <p className="font-inter font-medium text-[14px] leading-[19px] text-white w-[209px]">
              Internship within {timelineDays} Days or <br />
              100% Refund Assurance *
            </p>
          </div>

          <div className="flex items-center gap-[10px] shrink-0 w-[273px] h-[64px]">
            <img src={vectorIcon} alt="" className="shrink-0 w-[30px] h-[30px] object-contain" />
            <p className="font-inter font-medium text-[14px] leading-[19px] text-white w-[233px]">
              Verified opportunities <br />
              from Trusted Companies
            </p>
          </div>
        </div>

        {/* Explore Program CTA Button */}
        <BannerCTA
          to="/student/go-premium/internship-program"
          onClick={!isAvailable ? handleCtaClick : undefined}
          label={isAvailable ? "Explore Program" : "Program Notice"}
          className="flex items-center justify-between absolute top-[239px] left-[35px] w-[195px] h-[46px] bg-white rounded-[27px] px-[10px] pl-[24px] transition-transform hover:scale-105 active:scale-95 group shrink-0 shadow-lg"
          textClassName="font-inter font-bold text-[14px] leading-[20px] text-[#1E3A8A] whitespace-nowrap"
          iconBgClassName="w-7 h-7 rounded-full bg-[#1E3A8A] flex items-center justify-center group-hover:translate-x-0.5 transition-transform shrink-0"
          iconClassName="w-4 h-4 text-white"
        />

        {/* Program Pills */}
        <div className="flex items-center absolute top-[248px] left-[296px] gap-[10px]">
          {PROGRAM_PILLS.map((text) => (
            <span
              key={text}
              className="inline-flex items-center justify-center font-inter text-white select-none shrink-0 min-w-[88px] h-[34px] rounded-full px-5 py-1 font-normal text-[15px]"
              style={{
                background: "#FFFFFF1A",
                border: "2px solid #FFFFFF",
                boxShadow: "0px 0px 16.9px 10px #FFFFFF40",
              }}
            >
              {text}
            </span>
          ))}
        </div>

        {/* Right Glass Card Container */}
        <div className="absolute z-20 flex flex-col justify-around rounded-[35px] overflow-hidden select-none px-6 py-5 w-[311px] h-[254px] top-[36px] right-[46px] bg-white/[0.07] border-2 border-[#1A0C9C]/60 backdrop-blur-md shadow-[0_0_40px_10px_#1A0C9C66]">
          {highlightSections.map((section) => (
            <div key={section.title} className="flex flex-col shrink-0 w-[279px] gap-2">
              <div className="flex items-center gap-2 h-6 text-white font-semibold shrink-0">
                <div className="w-[17px] h-[17px] rounded border border-white flex items-center justify-center text-[10px] shrink-0">
                  ✓
                </div>
                <span className="font-inter font-semibold text-[16px] leading-[24px] text-white">
                  {section.title}
                </span>
              </div>

              <ul className="flex flex-col w-[279px] gap-[6px] text-[#FFFFFFE5] font-inter pl-6">
                {section.items.map((item) => (
                  <li
                    key={item}
                    className="list-disc font-inter font-semibold text-[12px] leading-[18px] text-[#FFFFFFE5]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Layout (< md) */}
      <div className="relative z-10 flex md:hidden flex-col justify-between h-full p-0.5 pb-1">
        {/* Header Title & Subtitle */}
        <div>
          <h1 className="font-inter font-black text-[18px] sm:text-[20px] text-white uppercase tracking-tight leading-tight">
            INTERNSHIP <span className="text-[#004AE7]">PROGRAM</span>
          </h1>
          <p className="font-inter font-normal text-[10px] leading-[15px] text-white/80 opacity-80 tracking-normal w-[186px] max-w-[200px] min-h-[45px] mt-1">
            Kickstart your career with verified internships and gain real world industry experience.
          </p>
        </div>

        {/* Feature Items List */}
        <div className="flex flex-col gap-1.5 my-0.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#0F2B7A] border border-[#1D4ED8]/40 flex items-center justify-center shrink-0 shadow-sm">
              <img src={mobileBannerIcon} alt="" className="w-4 h-4 object-contain" />
            </div>
            <div>
              <p className="font-inter font-bold text-[11px] text-white leading-tight">
                Internship within {timelineDays} Days
              </p>
              <p className="font-inter font-normal text-[9px] text-[#94A3B8] leading-tight">
                100% Refund Assurance *
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#0F2B7A] border border-[#1D4ED8]/40 flex items-center justify-center shrink-0 shadow-sm">
              <img src={bannerMobileIcon2} alt="" className="w-4 h-4 object-contain" />
            </div>
            <div>
              <p className="font-inter font-bold text-[11px] text-white leading-tight">
                Verified opportunities
              </p>
              <p className="font-inter font-normal text-[9px] text-[#94A3B8] leading-tight">
                from Trusted Companies
              </p>
            </div>
          </div>
        </div>

        {/* Explore Program Button */}
        <div>
          <BannerCTA
            to="/student/go-premium/internship-program"
            onClick={!isAvailable ? handleCtaClick : undefined}
            label={isAvailable ? "Explore Program" : "Program Notice"}
            className="inline-flex items-center justify-between w-[170px] h-[34px] bg-white rounded-full px-3.5 transition-transform active:scale-95 group shadow-md shrink-0"
            textClassName="font-inter font-bold text-[14px] leading-[20px] text-[#1E3A8A] whitespace-nowrap"
            iconBgClassName="w-5.5 h-5.5 rounded-full bg-[#1E3A8A] flex items-center justify-center shrink-0 ml-1.5"
            iconClassName="w-3 h-3 text-white"
          />
        </div>

        {/* Bottom Pills */}
        <div className="flex items-center gap-2 pt-0.5">
          {PROGRAM_PILLS.map((text) => (
            <span
              key={text}
              className="inline-flex items-center justify-center font-inter text-white select-none shrink-0 px-4 py-1 rounded-full border border-white/40 bg-transparent text-[11px] font-normal"
            >
              {text}
            </span>
          ))}
        </div>
      </div>

      <ProgramDisabledModal
        isOpen={disabledModalOpen}
        onClose={() => setDisabledModalOpen(false)}
        programName={internshipProgram?.name || "Internship Program"}
        message={
          internshipProgram?.disabledDescription ||
          "Internship program applications are currently closed. New batches will open soon."
        }
      />
    </div>
  );
};

export default Banner2;