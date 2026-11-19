import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * The logo travels on TWO visible horizontal rows.
 *
 * TOP:
 *   left  → right
 *
 * RIGHT EDGE:
 *   logo disappears outside the container
 *   and immediately switches to bottom row
 *
 * BOTTOM:
 *   right → left
 *
 * LEFT EDGE:
 *   logo disappears outside the container
 *   and immediately switches to top row
 *
 * There is NO visible semicircle animation.
 */

const getCoordinatesForProgress = (
  p,
  width,
  rowHeight,
  logoWidth
) => {
  /**
   * How far outside the container the logo
   * is allowed to travel.
   *
   * This creates:
   *
   * FULL
   * HALF
   * GONE
   *
   * before the row changes.
   */
  const outside = logoWidth / 2 + 20;

  /**
   * Track starts before the visible area
   * and ends after the visible area.
   */
  const xStart = -outside;
  const xEnd = width + outside;

  /**
   * Row positions.
   */
  const yTop = rowHeight * 0.5;

  const yBottom =
    yTop + rowHeight;

  /**
   * One complete horizontal pass.
   *
   * We only have TWO segments:
   *
   * TOP    → RIGHT
   * BOTTOM → LEFT
   */
  const segmentLength =
    xEnd - xStart;

  /**
   * Complete loop:
   *
   * TOP + BOTTOM
   */
  const totalLength =
    segmentLength * 2;

  /**
   * Convert 0 → 1 into distance.
   */
  const distance =
    p * totalLength;

  let x;
  let y;

  /**
   * ==========================================
   * TOP ROW
   * ==========================================
   *
   * LEFT → RIGHT
   */
  if (distance < segmentLength) {
    const progress =
      distance / segmentLength;

    x =
      xStart +
      progress *
        segmentLength;

    y = yTop;
  }

  /**
   * ==========================================
   * BOTTOM ROW
   * ==========================================
   *
   * RIGHT → LEFT
   *
   * IMPORTANT:
   *
   * This starts IMMEDIATELY after the top
   * reaches the right side.
   *
   * There is no hidden waiting period.
   */
  else {
    const bottomDistance =
      distance -
      segmentLength;

    const progress =
      bottomDistance /
      segmentLength;

    x =
      xEnd -
      progress *
        segmentLength;

    y = yBottom;
  }

  return {
    x,
    y,
  };
};


/**
 * Update every logo.
 */
const updateLogosPosition = (
  progress,
  logoRefs,
  totalLogos,
  width,
  rowHeight,
  logoWidth,
  logoHeight
) => {
  logoRefs.current.forEach(
    (logoEl, i) => {
      if (!logoEl) return;

      /**
       * Evenly distribute logos around
       * the TWO-ROW loop.
       */
      const startRatio =
        i / totalLogos;

      const p =
        (progress + startRatio) % 1;

      const {
        x,
        y,
      } = getCoordinatesForProgress(
        p,
        width,
        rowHeight,
        logoWidth
      );

      /**
       * Center the logo on the track.
       *
       * No opacity.
       *
       * No fade.
       *
       * overflow-hidden handles everything.
       */
      gsap.set(logoEl, {
        x:
          x -
          logoWidth / 2,

        y:
          y -
          logoHeight / 2,

        opacity: 1,

        force3D: true,
      });
    }
  );
};


export const useLogoOrbit = (
  containerRef,
  logoRefs,
  totalLogos
) => {
  const tweenRef =
    useRef(null);


  const updateAnimation = (
    container,
    prefersReducedMotion
  ) => {
    const width =
      container.offsetWidth;

    if (!width || !totalLogos || totalLogos <= 0) return;


    /**
     * ========================================
     * RESPONSIVE DIMENSIONS
     * ========================================
     */

    let logoWidth = 260;
    let logoHeight = 68;
    let rowHeight = 96;


    if (width < 480) {
      logoWidth = 90;
      logoHeight = 34;
      rowHeight = 48;
    }

    else if (width < 640) {
      logoWidth = 110;
      logoHeight = 40;
      rowHeight = 54;
    }

    else if (width < 768) {
      logoWidth = 170;
      logoHeight = 52;
      rowHeight = 74;
    }

    else if (width < 1024) {
      logoWidth = 210;
      logoHeight = 60;
      rowHeight = 84;
    }


    /**
     * ========================================
     * KEEP CURRENT POSITION ON RESIZE
     * ========================================
     */

    let currentProgress = 0;

    if (tweenRef.current) {
      currentProgress =
        tweenRef.current.progress();

      tweenRef.current.kill();
    }


    const animObj = {
      progress:
        currentProgress,
    };


    /**
     * ========================================
     * MASTER ANIMATION
     * ========================================
     */

    const tween = gsap.to(
      animObj,
      {
        progress: 1,

        /**
         * Animation speed.
         */
        duration: 32,

        /**
         * Constant movement.
         */
        ease: "none",

        /**
         * Infinite loop.
         */
        repeat: -1,

        /**
         * Respect reduced motion.
         */
        paused:
          prefersReducedMotion,

        /**
         * Update every logo.
         */
        onUpdate: () => {
          updateLogosPosition(
            animObj.progress,
            logoRefs,
            totalLogos,
            width,
            rowHeight,
            logoWidth,
            logoHeight
          );
        },
      }
    );


    tweenRef.current =
      tween;


    /**
     * Initial positioning.
     */
    updateLogosPosition(
      currentProgress,
      logoRefs,
      totalLogos,
      width,
      rowHeight,
      logoWidth,
      logoHeight
    );
  };


  useLayoutEffect(() => {
    const prefersReducedMotion =
      window
        .matchMedia(
          "(prefers-reduced-motion: reduce)"
        )
        .matches;


    const container =
      containerRef.current;

    if (!container) return;


    const handleResize = () => {
      updateAnimation(
        container,
        prefersReducedMotion
      );
    };


    const ctx =
      gsap.context(() => {
        handleResize();

        window.addEventListener(
          "resize",
          handleResize
        );
      });


    return () => {
      ctx.revert();

      window.removeEventListener(
        "resize",
        handleResize
      );

      if (tweenRef.current) {
        tweenRef.current.kill();

        tweenRef.current = null;
      }
    };
  }, [
    containerRef,
    logoRefs,
    totalLogos,
  ]);


  return tweenRef;
};