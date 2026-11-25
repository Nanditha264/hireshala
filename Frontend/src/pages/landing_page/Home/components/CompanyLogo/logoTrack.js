/**
 * The logo track keeps a fixed gap between logos. That only works if there are
 * enough logos to fill the full width, so a short list is repeated until the
 * track is long enough (whole copies only, in the original order).
 */
export const MIN_TRACK_LOGOS = 20;

export const fillTrack = (logos, minimum = MIN_TRACK_LOGOS) => {
  if (!logos.length) return [];

  const copies = Math.max(1, Math.ceil(minimum / logos.length));
  return Array.from({ length: copies }, () => logos).flat();
};
