import { useRef, useState, useEffect, useCallback } from "react";

/**
 * Reusable hook for horizontal scroll containers with smooth scrolling,
 * dynamic card-width measurement, and left/right button visibility state.
 */
export function useHorizontalScroll(defaultCardWidth = 280) {
  const scrollContainerRef = useRef(null);
  const [hasScrolledLeft, setHasScrolledLeft] = useState(false);

  const checkScroll = useCallback(() => {
    if (scrollContainerRef.current) {
      setHasScrolledLeft(scrollContainerRef.current.scrollLeft > 10);
    }
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", checkScroll, { passive: true });
      checkScroll();
      return () => container.removeEventListener("scroll", checkScroll);
    }
  }, [checkScroll]);

  const scroll = useCallback(
    (direction) => {
      const container = scrollContainerRef.current;
      if (container) {
        const cardElement = container.firstElementChild;
        const cardWidth = cardElement ? cardElement.offsetWidth : defaultCardWidth;
        const computedGap = Number.parseFloat(window.getComputedStyle(container).gap) || 24;
        const scrollAmount = cardWidth + computedGap;

        container.scrollBy({
          left: direction === "left" ? -scrollAmount : scrollAmount,
          behavior: "smooth",
        });
      }
    },
    [defaultCardWidth]
  );

  return { scrollContainerRef, hasScrolledLeft, scroll };
}

export default useHorizontalScroll;

