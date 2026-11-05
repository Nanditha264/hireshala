import React, { useRef, useState, useEffect, memo } from 'react';
import { Link } from 'react-router-dom';
import OpportunityCard from '../../../../components/cards/OpportunityCard/OpportunityCard';

const ManagedHiringSection = ({ opportunities = [], onCardClick }) => {
  const scrollContainerRef = useRef(null);
  const [hasScrolledLeft, setHasScrolledLeft] = useState(false);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      setHasScrolledLeft(scrollContainerRef.current.scrollLeft > 10);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScroll);
      checkScroll();
      return () => container.removeEventListener('scroll', checkScroll);
    }
  }, []);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const cardElement = container.firstElementChild;
      const cardWidth = cardElement ? cardElement.offsetWidth : 280;
      const computedGap = parseFloat(window.getComputedStyle(container).gap) || 24;
      const scrollAmount = cardWidth + computedGap;

      if (direction === 'left') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="w-full bg-[#F0F6FF] py-12 md:py-16 border-t border-b border-[#E1EDFF]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Header Section */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* Heading with Underline Accent */}
            <div className="inline-block">
              <h2 className="font-inter text-[18px] min-[400px]:text-[20px] sm:text-[36px] font-bold text-[#0049C5] tracking-tight leading-none flex items-center gap-2.5">
                <span>Premium Opportunities</span>
                <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
  Managed by Hireshala
</span>
              </h2>
              <div className="w-full h-[2.5px] sm:h-[3.5px] bg-[#005FF9] rounded-full mt-1.5 sm:mt-2.5"></div>
            </div>

            {/* View All Premium Opportunities Button */}
            <Link
              to="/premium-opportunities"
              className="group inline-flex h-[36px] sm:h-[48px] w-auto sm:w-[310px] cursor-pointer items-center justify-center gap-1.5 sm:gap-2.5 rounded-lg sm:rounded-xl border border-white/20 sm:border-2 px-3.5 sm:px-6 font-inter text-[12px] min-[400px]:text-[13px] sm:text-[16px] font-semibold text-white shadow-md transition-all duration-200 hover:border-white hover:bg-[#013895] hover:text-white hover:shadow-[0px_3px_6px_0px_#2664EB] hover:scale-[1.02] active:scale-[0.98] shrink-0"
              style={{
                background:
                  "linear-gradient(270.23deg, #005FF9 0.01%, #003893 99.82%)",
              }}
            >
              <span className="whitespace-nowrap">View All Premium Opportunities</span>

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-3.5 w-3.5 sm:h-[22px] sm:w-[22px] shrink-0 stroke-[2]"
              >
                <path
                  d="M5 12h14M12 5l7 7-7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          {/* Subtitle */}
          <p className="font-inter mt-3 text-[13px] min-[400px]:text-[14px] sm:text-[18px] text-[#6B7280] font-normal max-w-xl leading-relaxed sm:leading-normal">
            Exclusive job and internship opportunities managed end-to-end by Hireshala.
          </p>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative group w-full">
          {/* Left Arrow Button */}
          <button
            onClick={() => scroll('left')}
            aria-label="Previous managed opportunities"
            className={`absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white hover:bg-slate-50 text-slate-700 shadow-md border border-slate-200 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer ${
              hasScrolledLeft ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          {/* Inner overflow container */}
          <div className="w-full overflow-hidden py-1 px-1">
            <div
              ref={scrollContainerRef}
              className="flex gap-4 sm:gap-5 lg:gap-6 overflow-x-auto scrollbar-hide py-5 px-0.5 scroll-smooth w-full snap-x snap-mandatory sm:snap-none"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {opportunities.length > 0 ? (
                opportunities.map((item) => (
                  <div
                    key={item.id || item._id}
                    className="w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3*1.5rem)/4)] flex-shrink-0 flex justify-center snap-center sm:snap-align-none"
                  >
                    <div className="w-[280px] sm:w-full max-w-full [&>*]:min-w-0 [&>*]:max-w-full [&>*]:w-full">
                      <OpportunityCard
                        opportunity={item}
                        type={item.opportunityType === "INTERNSHIP" || item.stipend ? "internship" : "job"}
                        onClick={() => onCardClick?.(item)}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex min-h-[260px] w-full items-center justify-center rounded-[16px] border border-dashed border-[#93C5FD] bg-white/80 p-8 text-center text-sm font-medium text-slate-600">
                  No active managed opportunities available at the moment.
                </div>
              )}
            </div>
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={() => scroll('right')}
            aria-label="Next managed opportunities"
            className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white hover:bg-slate-50 text-slate-700 shadow-md border border-slate-200 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default memo(ManagedHiringSection);
