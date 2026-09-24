import React, { memo } from 'react';
import girlWithTable from '../../../../assets/images/girlwith table.svg';
import hireshala from "../../../../assets/icons/logo.webp";
import profile1 from '../../../../assets/images/profile1.svg';
import profile2 from '../../../../assets/images/profile 2.svg';
import { Link } from 'react-router-dom';

const AboveFooterSection = () => {
  return (
    <section className="w-full py-6 sm:py-12 flex justify-center bg-transparent">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex justify-center">
        {/* Banner Card Box */}
        <div 
          className="relative overflow-hidden rounded-[clamp(1.5rem,3vw,2rem)] text-white w-full max-w-[71rem] min-h-[clamp(21.5rem,45vw,25.5rem)] p-[clamp(1.375rem,2.75vw,2.75rem)] shadow-2xl flex flex-col justify-between"
          style={{
            background: 'linear-gradient(98.58deg, #012C95 11.53%, #CBE1FE 131.22%)'
          }}
        >
          {/* --- Top Bar: White Logo & FOR EMPLOYERS Tag --- */}
          <div className="relative z-20 flex items-center -ml-2 justify-between lg:justify-start lg:gap-3.5 w-full mb-[clamp(1.25rem,2.5vw,2rem)]">
            <img 
              src={hireshala} 
              alt="HireShala Logo" 
              className="h-[clamp(1.5rem,3vw,2rem)] w-auto object-contain object-left -ml-[clamp(0.75rem,1.8vw,1.2rem)]" 
            />
            <span className="font-hanken font-bold text-[clamp(0.6875rem,1.2vw,0.8125rem)] text-white border border-white/90 tracking-wider px-[clamp(0.875rem,1.5vw,1rem)] py-[clamp(0.375rem,0.6vw,0.5rem)] rounded-full uppercase whitespace-nowrap bg-white/10 backdrop-blur-xs">
              FOR EMPLOYERS
            </span>
          </div>

          {/* --- Center Floating Review Cards (Desktop Only) --- */}
          <div className="hidden lg:flex absolute left-[44%] xl:left-[46%] top-[clamp(1.5rem,2.5vw,2.25rem)] z-20 flex-col gap-3">
            {/* Review Card 1 */}
            <div className="flex items-center gap-3.5 bg-white/95 backdrop-blur-md rounded-2xl p-3 px-4 shadow-lg border border-white/50 w-[245px] xl:w-[275px] transform hover:scale-105 transition-transform duration-300">
              <img
                src={profile1}
                alt="Candidate profile"
                className="w-10 h-10 rounded-full object-cover shrink-0 border border-blue-100"
              />
              <div className="flex flex-col gap-1.5 justify-center">
                <div className="h-2.5 w-24 xl:w-32 bg-[#E2E8F0] rounded-full" />
                <div className="flex items-center gap-0.5 text-[#F59E0B]">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>

            {/* Review Card 2 */}
            <div className="flex items-center gap-3.5 bg-white/95 backdrop-blur-md rounded-2xl p-3 px-4 shadow-lg border border-white/50 w-[245px] xl:w-[275px] transform hover:scale-105 transition-transform duration-300">
              <img
                src={profile2}
                alt="Candidate profile"
                className="w-10 h-10 rounded-full object-cover shrink-0 border border-blue-100"
              />
              <div className="flex flex-col gap-1.5 justify-center">
                <div className="h-2.5 w-24 xl:w-32 bg-[#E2E8F0] rounded-full" />
                <div className="flex items-center gap-0.5 text-[#F59E0B]">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* --- Left Content Column --- */}
          <div className="relative z-20 w-full sm:w-[56%] lg:w-[48%] mb-auto text-left flex flex-col items-start justify-start">
            {/* Main Headline */}
            <div className="flex flex-col gap-[clamp(0.125rem,0.5vw,0.25rem)] text-left">
              <h1 className="font-['Hanken_Grotesk'] font-hanken font-bold text-[clamp(1.25rem,4vw,2.5rem)] text-white lg:text-[#0A1128] tracking-normal leading-[clamp(1.75rem,4.5vw,2.8rem)]">
                Hire the right talent.
              </h1>
              <h1 className="font-['Hanken_Grotesk'] font-hanken font-bold text-[clamp(1.25rem,4vw,2.5rem)] text-white tracking-normal leading-[clamp(1.75rem,4.5vw,2.8rem)]">
                Faster. Smarter. Easier.
              </h1>
            </div>

            {/* Subtext */}
            <p className="font-hanken font-normal text-[clamp(0.6875rem,2vw,0.9375rem)] text-white/85 max-w-[28ch] sm:max-w-[42ch] leading-[clamp(1.1175rem,2.5vw,1.375rem)] tracking-normal mt-[clamp(0.5rem,1.2vw,1rem)] mb-[clamp(1rem,2vw,1.75rem)] text-left">
              Hire smarter with seamless recruitment experience.
            </p>

            {/* Call to Action Button */}
            <div className="text-left relative z-20">
              <Link to="/recruiter-signup" className="inline-block">
                <button className="group relative inline-flex items-center justify-center gap-[clamp(0.625rem,1.5vw,0.8125rem)] w-[clamp(9.4375rem,25vw,12rem)] h-[clamp(2.0625rem,5vw,3rem)] bg-white text-[#0049C5] hover:bg-blue-50 hover:scale-[1.02] font-inter font-bold text-[clamp(0.6875rem,1.5vw,1rem)] px-[clamp(1.25rem,2.5vw,1.75rem)] py-[clamp(0.5rem,1vw,0.875rem)] rounded-xl shadow-md hover:shadow-[0_4px_14px_rgba(255,255,255,0.4)] active:scale-95 transition-all duration-300 cursor-pointer whitespace-nowrap">
                  <span>Post now for Free</span>
                  <svg
                    className="w-[clamp(0.875rem,1.5vw,1rem)] h-[clamp(0.875rem,1.5vw,1rem)] text-[#0049C5] transition-transform duration-300 group-hover:translate-x-1 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </Link>
            </div>
          </div>

          {/* --- Right & Bottom Graphic: Recruiter at desk --- */}
          <div className="absolute right-0 bottom-0 w-[86%] min-[400px]:w-[80%] sm:w-[55%] lg:w-[50%] max-w-[38.75rem] pointer-events-none z-10 flex items-end justify-end">
            <img
              src={girlWithTable}
              alt="Recruiter at desk"
              className="w-full h-auto object-contain object-bottom object-right drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(AboveFooterSection);

