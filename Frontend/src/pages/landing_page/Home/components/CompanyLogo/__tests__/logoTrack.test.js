import { describe, it, expect } from 'vitest';
import { fillTrack, MIN_TRACK_LOGOS } from '../logoTrack';

const logos = (count) => Array.from({ length: count }, (_, i) => ({ id: `c${i}` }));

describe('fillTrack', () => {
  it('returns nothing when there are no logos', () => {
    expect(fillTrack([])).toEqual([]);
  });

  it('repeats a short list in whole copies until the track is long enough', () => {
    const track = fillTrack(logos(3));

    expect(track).toHaveLength(21); // 7 copies of 3
    expect(track.slice(0, 3)).toEqual(logos(3));
    expect(track.slice(3, 6)).toEqual(logos(3));
  });

  it('repeats twelve logos twice', () => {
    expect(fillTrack(logos(12))).toHaveLength(24);
  });

  it('leaves a long list as it is', () => {
    expect(fillTrack(logos(MIN_TRACK_LOGOS))).toHaveLength(MIN_TRACK_LOGOS);
    expect(fillTrack(logos(30))).toHaveLength(30);
  });

  it('accepts a different minimum', () => {
    expect(fillTrack(logos(2), 5)).toHaveLength(6);
  });
});
