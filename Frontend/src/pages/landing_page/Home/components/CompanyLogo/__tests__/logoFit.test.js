import { describe, it, expect } from 'vitest';
import { fitLogo, BOX_ASPECT, FILL } from '../logoFit';

// Area of the logo as a share of the box area.
const areaShare = ({ widthPct, heightPct }) => (widthPct / 100) * (heightPct / 100);

describe('fitLogo', () => {
  it('gives logos of different shapes the same visual weight', () => {
    const shares = [1.6, 2, 3, 4].map((aspect) => areaShare(fitLogo(aspect)));

    shares.forEach((share) => expect(share).toBeCloseTo(FILL, 1));
  });

  it('keeps a very wide logo inside the box width', () => {
    const { widthPct, heightPct } = fitLogo(10);

    expect(widthPct).toBe(100);
    expect(heightPct).toBeLessThan(50);
  });

  it('keeps a square logo inside the box height', () => {
    const { widthPct, heightPct } = fitLogo(1);

    expect(heightPct).toBe(100);
    expect(widthPct).toBeCloseTo(100 / BOX_ASPECT, 0);
  });

  it('never exceeds the box on either side', () => {
    [0.2, 0.5, 1, 2, 3.6, 6, 12, 40].forEach((aspect) => {
      const { widthPct, heightPct } = fitLogo(aspect);

      expect(widthPct).toBeLessThanOrEqual(100);
      expect(heightPct).toBeLessThanOrEqual(100);
      expect(widthPct).toBeGreaterThan(0);
      expect(heightPct).toBeGreaterThan(0);
    });
  });

  it('fills the whole box for an unusable aspect ratio', () => {
    [0, -1, NaN, Infinity, undefined].forEach((aspect) =>
      expect(fitLogo(aspect)).toEqual({ widthPct: 100, heightPct: 100 })
    );
  });

  it('accepts a different box shape and fill', () => {
    const { widthPct, heightPct } = fitLogo(2, 2, 0.5);

    expect(areaShare({ widthPct, heightPct })).toBeCloseTo(0.5, 1);
  });
});
