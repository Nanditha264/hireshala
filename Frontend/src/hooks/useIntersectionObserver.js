import { useEffect, useRef } from "react";

export function useIntersectionObserver({ hasMore, loadMore, rootMargin = "200px" }) {
  const sentryRef = useRef(null);

  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { rootMargin }
    );

    const currentSentry = sentryRef.current;
    if (currentSentry) {
      observer.observe(currentSentry);
    }

    return () => {
      if (currentSentry) {
        observer.unobserve(currentSentry);
      }
    };
  }, [hasMore, loadMore, rootMargin]);

  return sentryRef;
}
