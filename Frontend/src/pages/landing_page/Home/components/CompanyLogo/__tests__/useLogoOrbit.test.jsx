import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { gsap } from 'gsap';
import { useLogoOrbit, getLogoGap, getTrackSegment, getLogoSpeed, LOGO_SPEED } from '../useLogoOrbit';

vi.mock('gsap', () => {
  const gsap = {
    set: vi.fn(),
    to: vi.fn(),
    context: vi.fn(),
  };
  return { gsap };
});

const tweens = [];

const setWidth = (el, width) => Object.defineProperty(el, 'offsetWidth', { value: width, configurable: true });

const setup = ({ width = 1300, logos = 3 } = {}) => {
  const container = document.createElement('div');
  setWidth(container, width);
  document.body.appendChild(container);
  const logoRefs = { current: Array.from({ length: logos }, () => document.createElement('div')) };
  const containerRef = { current: container };
  const hook = renderHook(() => useLogoOrbit(containerRef, logoRefs, logos));
  return { container, logoRefs, containerRef, ...hook };
};


describe('useLogoOrbit', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    tweens.length = 0;
    window.matchMedia = vi.fn().mockReturnValue({ matches: false });

    gsap.context.mockImplementation((fn) => {
      fn();
      return { revert: vi.fn() };
    });
    gsap.to.mockImplementation((target, vars) => {
      if ('progress' in vars) {
        const tween = {
          animObj: target,
          vars,
          progress: vi.fn(() => 0),
          kill: vi.fn(),
        };
        tweens.push(tween);
        return tween;
      }
      return undefined;
    });
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('runs one endless, constant-speed animation and places every logo', () => {
    setup({ logos: 3 });

    expect(tweens).toHaveLength(1);
    expect(tweens[0].vars).toMatchObject({ progress: 1, duration: expect.any(Number), ease: 'none', repeat: -1, paused: false });
    expect(gsap.set).toHaveBeenCalledTimes(3);
  });

  it('keeps one steady speed for a screen size, whatever the number of logos', () => {
    [[1300, 3], [1300, 20], [400, 3], [400, 20]].forEach(([width, logos]) => {
      setup({ width, logos });

      const logoWidth = width < 480 ? 72 : 150;
      const minTrack = (logos * (logoWidth + getLogoGap(width))) / 2;
      const { duration } = tweens.at(-1).vars;

      expect((2 * getTrackSegment(width, logoWidth, minTrack)) / duration).toBeCloseTo(getLogoSpeed(width), 5);
    });
  });

  it('moves slower on smaller screens and at full speed on large ones', () => {
    const speeds = [400, 500, 700, 900, 1300].map(getLogoSpeed);

    expect(speeds[4]).toBe(LOGO_SPEED);
    speeds.slice(1).forEach((speed, i) => expect(speed).toBeGreaterThan(speeds[i]));
  });

  it('places the first logo on the top row, sized for the screen width', () => {
    const expectedTop = [
      [400, 13],
      [500, 16],
      [700, 23],
      [900, 27],
      [1300, 35],
    ];

    expectedTop.forEach(([width, y]) => {
      gsap.set.mockClear();
      setup({ width, logos: 1 });

      expect(gsap.set.mock.calls[0][1]).toMatchObject({ y, opacity: 1 });
    });
  });

  it('sends logos along the bottom row once they pass the end of the top row', () => {
    setup({ width: 1300, logos: 2 });

    const [first, second] = gsap.set.mock.calls.map(([, vars]) => vars.y);
    expect(first).toBe(35); // top row
    expect(second).toBe(35 + 130); // half-way round the loop: bottom row
  });

  it('does nothing without a measurable container or without logos', () => {
    setup({ width: 0, logos: 3 });
    setup({ width: 1300, logos: 0 });

    expect(tweens).toHaveLength(0);
    expect(gsap.set).not.toHaveBeenCalled();
  });

  it('starts paused for people who prefer reduced motion', () => {
    window.matchMedia = vi.fn().mockReturnValue({ matches: true });

    setup();

    expect(tweens[0].vars.paused).toBe(true);
  });

  it('keeps the logos where they were when the window is resized', () => {
    setup();
    tweens[0].progress.mockReturnValue(0.4);

    window.dispatchEvent(new Event('resize'));

    expect(tweens[0].kill).toHaveBeenCalled();
    expect(tweens[1].animObj.progress).toBe(0.4);
  });

  it('stops everything when it unmounts', () => {
    const { unmount } = setup();

    unmount();
    gsap.to.mockClear();
    window.dispatchEvent(new Event('resize'));

    expect(tweens[0].kill).toHaveBeenCalled();
    expect(gsap.to).not.toHaveBeenCalled();
  });
});

describe('spacing between logos', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    tweens.length = 0;
    window.matchMedia = vi.fn().mockReturnValue({ matches: false });
    gsap.context.mockImplementation((fn) => {
      fn();
      return { revert: vi.fn() };
    });
    gsap.to.mockImplementation((target, vars) => {
      if ('progress' in vars) {
        const tween = { animObj: target, vars, progress: vi.fn(() => 0), kill: vi.fn() };
        tweens.push(tween);
        return tween;
      }
      return undefined;
    });
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  // x positions of the logos on the top row (the first half of the logos)
  const topRowXs = (count) => gsap.set.mock.calls.slice(0, count).map(([, vars]) => vars.x);
  const gapsBetween = (xs) => xs.slice(1).map((x, i) => x - xs[i]);

  it('has a bigger gap on bigger screens', () => {
    expect([400, 500, 700, 900, 1300].map(getLogoGap)).toEqual([26, 39, 56, 70, 100]);
  });

  it('spaces every logo exactly the same, at least a logo plus the gap apart', () => {
    setup({ width: 1300, logos: 20 });

    const gaps = gapsBetween(topRowXs(10));

    // equal to the pixel (tiny rounding differences are not visible)
    gaps.forEach((gap) => expect(gap).toBeCloseTo(150 + 100, 5));
  });

  it('keeps the same minimum spacing on a small screen', () => {
    setup({ width: 400, logos: 20 });

    expect(gapsBetween(topRowXs(10))[0]).toBe(72 + 26);
  });

  it('does not squeeze logos closer when there are only a few', () => {
    setup({ width: 1300, logos: 4 });

    const [first, second] = topRowXs(2);

    expect(second - first).toBeGreaterThan(150 + 100);
  });
});

