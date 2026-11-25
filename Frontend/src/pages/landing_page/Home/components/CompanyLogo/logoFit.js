/**
 * Sizes a logo inside its display box so every logo carries the same visual
 * weight. A very wide wordmark and a compact emblem would look unequal at the
 * same box size, so each one gets the same *area*, limited by the box edges.
 *
 * Returns the logo's width and height as a percentage of the box.
 */
export const BOX_ASPECT = 2.5; // box width / box height, the same at every screen size
export const FILL = 0.6; // share of the box area an average logo should cover

export const fitLogo = (aspect, boxAspect = BOX_ASPECT, fill = FILL) => {
  if (!Number.isFinite(aspect) || aspect <= 0) {
    return { widthPct: 100, heightPct: 100 };
  }

  const boxHeight = 1 / boxAspect; // box width is 1
  let height = Math.sqrt((fill * boxHeight) / aspect);
  let width = height * aspect;

  if (width > 1) {
    width = 1;
    height = 1 / aspect;
  }
  if (height > boxHeight) {
    height = boxHeight;
    width = height * aspect;
  }

  return {
    widthPct: Math.round(width * 1000) / 10,
    heightPct: Math.round((height / boxHeight) * 1000) / 10,
  };
};
