import { useEffect, useRef, useState, useCallback, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { mockInternships } from '../../../../features/internships/mock/internships';
import { useInternships } from '../../../../features/internships/hooks/useInternships';
import InternshipCard from '../../../../components/cards/InternshipCard/InternshipCard';
import SkeletonCard from '../../../../components/cards/InternshipCard/SkeletonCard';

const OpportunityDetailModal = lazy(() => import('./OpportunityDetailModal'));

const CARDS_PER_PAGE = 4;

const injectModalStyles = (() => {
  let done = false;
  return () => {
    if (done || typeof document === 'undefined') return;
    done = true;
    const s = document.createElement('style');
    s.id = 'opportunity-modal-anim';
    s.textContent = `
      @keyframes opportunity-card-enter {
        0%   { opacity: 0; transform: translateY(22px) scale(0.97); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      .card-enter { animation: opportunity-card-enter 0.45s ease-out; will-change: transform, opacity; }
    `;
    document.head.appendChild(s);
  };
})();

const useInfiniteOpportunityCards = (internshipList, isOpen) => {
  const [visibleCards, setVisibleCards] = useState([]);
  const [pageCount, setPageCount] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const sentinelRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const source = Array.isArray(internshipList) ? internshipList : [];
    queueMicrotask(() => {
      setVisibleCards(source.slice(0, CARDS_PER_PAGE));
      setPageCount(1);
      setHasMore(source.length > CARDS_PER_PAGE);
      setIsLoadingMore(false);
    });
  }, [isOpen, internshipList]);

  const loadMore = useCallback(() => {
    setIsLoadingMore(true);
    const timer = setTimeout(() => {
      const source = Array.isArray(internshipList) ? internshipList : [];
      const start = pageCount * CARDS_PER_PAGE;
      const end = Math.min(start + CARDS_PER_PAGE, source.length);
      setVisibleCards((prev) => [...prev, ...source.slice(start, end)]);
      setIsLoadingMore(false);
      setPageCount((prev) => prev + 1);
      setHasMore(end < source.length);
    }, 300);
    return () => clearTimeout(timer);
  }, [internshipList, pageCount]);

  useEffect(() => {
    if (!hasMore || !isOpen) return;
    const el = sentinelRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !isLoadingMore) {
          loadMore();
        }
      },
      { rootMargin: '100px' }
    );

    obs.observe(el);
    return () => obs.unobserve(el);
  }, [hasMore, isLoadingMore, isOpen, loadMore]);

  return { visibleCards, hasMore, isLoadingMore, sentinelRef };
};

const OpportunityModalHeader = ({ onClose }) => (
  <div className="flex-none bg-[#012C95] text-white px-6 py-5 relative">
    <h2 id="opportunity-modal-title" className="text-lg font-bold">Explore All Opportunities</h2>
    <p className="text-xs text-white/70 mt-0.5">
      Browse verified internships &amp; jobs from top companies
    </p>
    <button
      type="button"
      onClick={onClose}
      className="absolute right-4 top-4 p-2 rounded-xl hover:bg-white/10 transition cursor-pointer"
      aria-label="Close modal"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </button>
  </div>
);

const OpportunityModalSearch = () => (
  <div className="flex-none px-6 py-4 border-b border-[#E9F2FF]">
    <div className="flex items-center gap-3">
      <div className="relative flex-1 max-w-sm">
        <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          type="text"
          placeholder="Search role, location, company..."
          aria-label="Search role, location, or company"
          className="w-full h-10 pl-9 pr-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-sm text-slate-700 placeholder-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-[#012C95]/20 focus:border-[#012C95] transition"
        />
      </div>
      <button type="button" className="h-10 px-5 rounded-xl text-[13px] font-bold text-[#012C95] bg-[#E5F1FF] border border-[#BBD9FF]">All</button>
      <button type="button" className="h-10 px-5 rounded-xl text-[13px] font-bold text-slate-500 bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC]">Internships</button>
      <button type="button" className="h-10 px-5 rounded-xl text-[13px] font-bold text-slate-500 bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC]">Jobs</button>
    </div>
  </div>
);

const OpportunityModalGrid = ({ visibleCards, isLoadingMore, hasMore, sentinelRef, onSelectCard }) => (
  <div className="flex-1 overflow-y-auto px-6 py-5">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {visibleCards.map((c, i) => (
        <div key={c.id || i} className="card-enter" style={{ animationDelay: `${Math.min(i * 60, 350)}ms`, animationFillMode: 'backwards' }}>
          <InternshipCard internship={c} onClick={onSelectCard} />
        </div>
      ))}
      {isLoadingMore && Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={`sk-${i}`} />)}
    </div>

    {hasMore && <div ref={sentinelRef} className="h-10 w-full pointer-events-none" />}

    {!hasMore && visibleCards.length > 0 && (
      <p className="text-center text-sm text-slate-400 mt-6">You've seen all available opportunities</p>
    )}
  </div>
);

const OpportunityModalFooter = ({ onClose }) => (
  <div className="flex-none border-t border-[#E2E8F0] px-6 py-4 text-center">
    <Link
      to="/internships"
      onClick={onClose}
      className="inline-flex items-center gap-2 px-6 h-11 bg-[#012C95] hover:bg-[#002275] text-white text-sm font-extrabold rounded-xl shadow-md transition cursor-pointer group"
    >
      Browse All Opportunities
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300">
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
    </Link>
  </div>
);

const OpportunityModal = ({ isOpen, onClose }) => {
  const { allInternships } = useInternships();
  const [selectedDetail, setSelectedDetail] = useState(null);

  useEffect(() => {
    injectModalStyles();
  }, []);

  const internshipList = Array.isArray(allInternships) && allInternships.length > 0 ? allInternships : mockInternships;

  const { visibleCards, hasMore, isLoadingMore, sentinelRef } = useInfiniteOpportunityCards(internshipList, isOpen);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="opportunity-modal-title"
    >
      <div
        onClick={onClose}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={-1}
        aria-label="Close backdrop"
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-5xl h-[88vh] bg-white rounded-3xl shadow-2xl border border-[#BBD9FF]/40 z-10 flex flex-col overflow-hidden">
        <OpportunityModalHeader onClose={onClose} />
        <OpportunityModalSearch />
        <OpportunityModalGrid
          visibleCards={visibleCards}
          isLoadingMore={isLoadingMore}
          hasMore={hasMore}
          sentinelRef={sentinelRef}
          onSelectCard={setSelectedDetail}
        />
        <OpportunityModalFooter onClose={onClose} />
      </div>

      <Suspense fallback={null}>
        {selectedDetail && (
          <OpportunityDetailModal
            isOpen={true}
            onClose={() => setSelectedDetail(null)}
            opportunity={selectedDetail}
          />
        )}
      </Suspense>
    </div>
  );
};

export default OpportunityModal;