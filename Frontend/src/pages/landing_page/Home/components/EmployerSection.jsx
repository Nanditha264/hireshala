import React from 'react';
import { Link } from 'react-router-dom';
import girlWithTable from '../../../../assets/images/girlwith table.svg';
import profile1 from '../../../../assets/images/profile1.svg';
import profile2 from '../../../../assets/images/profile 2.svg';

const EmployerSection = () => {
  return (
    <section className="w-full bg-[#F8FAFC] py-8 sm:py-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        {/* Banner Box - Sleek, wider & lower height */}
        <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] bg-gradient-to-r from-[#013494] via-[#0047C0] to-[#5990EA] shadow-xl min-h-[320px] lg:min-h-[350px]">
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between px-6 sm:px-10 lg:px-14 py-8 lg:py-10 gap-8">

            {/* Left Content Column */}
            <div className="w-full lg:max-w-[580px] shrink-0 text-white">
              {/* Header Badges */}
              <div className="flex items-center gap-3 mb-4">
                <span className="relative -left-2 font-hanken font-medium text-[13px] tracking-[0.18em] text-white uppercase">
                  HIRESHALA
                </span>
                <span className="font-hanken font-medium text-[13px] text-white border border-white/50 rounded-full px-3 py-0.5 backdrop-blur-xs">
                  FOR EMPLOYERS
                </span>
              </div>

              {/* Main Headline */}
              <h2 className="font-hanken font-bold leading-[1.18] mb-3">
                <span className="text-black text-[26px] sm:text-[32px] lg:text-[38px] whitespace-nowrap block">
                  Hire the right talent.
                </span>
                <span className="text-white text-[28px] sm:text-[34px] lg:text-[40px] block mt-1">
                  Faster. Smarter. Easier.
                </span>
              </h2>

              {/* Description */}
              <p className="font-inter font-medium text-[15px] sm:text-[16px] text-white/95 leading-relaxed max-w-[440px] mb-6">
                Hire smarter with a seamless recruitment experience.
              </p>

              {/* CTA Button */}
              <Link
  to="/recruiter-signup"
  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-6 py-3 font-inter text-[15px] font-semibold text-[#0049C5] shadow-md transition-all duration-200 hover:scale-[1.02] hover:bg-[linear-gradient(270.23deg,#005FF9_0.01%,#003893_99.82%)] hover:text-white hover:shadow-lg active:scale-[0.95]"
>
  <span>Post now for free</span>

  <span className="font-inter text-base font-bold">
    &gt;
  </span>
</Link>
            </div>

            {/* Middle Floating Feature Cards */}
            <div className="hidden xl:flex flex-col gap-4 z-20 my-auto shrink-0 -ml-4">
              {/* Floating Card 1 */}
              <div className="flex items-center gap-3.5 bg-white/95 backdrop-blur-md rounded-2xl p-3 px-4 shadow-lg border border-white/40 w-[240px] transform hover:scale-105 transition-transform duration-300">
                <img
                  src={profile1}
                  alt="Personalized Guidance"
                  className="w-10 h-10 rounded-full object-cover shrink-0 border border-blue-100"
                />
                <div className="flex flex-col">
                  <span className="font-hanken font-bold text-[13px] text-[#0D1B3E] leading-snug">
                    Personalized
                  </span>
                  <span className="font-inter font-medium text-[11px] text-[#64748B]">
                    Career Guidance
                  </span>
                </div>
              </div>

              {/* Floating Card 2 */}
              <div className="flex items-center gap-3.5 bg-white/95 backdrop-blur-md rounded-2xl p-3 px-4 shadow-lg border border-white/40 w-[240px] transform hover:scale-105 transition-transform duration-300">
                <img
                  src={profile2}
                  alt="Direct Connections"
                  className="w-10 h-10 rounded-full object-cover shrink-0 border border-blue-100"
                />
                <div className="flex flex-col">
                  <span className="font-hanken font-bold text-[13px] text-[#0D1B3E] leading-snug">
                    Direct Industry
                  </span>
                  <span className="font-inter font-medium text-[11px] text-[#64748B]">
                    Connections
                  </span>
                </div>
              </div>
            </div>

            {/* Right Recruiter Image */}
            <div className="relative w-full lg:w-[420px] xl:w-[480px] flex justify-center lg:justify-end items-end shrink-0 self-end -mb-8 lg:-mb-10">
              <img
                src={girlWithTable}
                alt="Recruiter Hiring"
                className="w-full max-w-[420px] lg:max-w-[480px] h-auto object-contain pointer-events-none select-none drop-shadow-xl"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default EmployerSection;
