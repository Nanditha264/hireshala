/**
 * Logo images come with very different amounts of empty padding, so the same
 * display box makes some logos look tiny and others huge. These helpers find
 * the real artwork inside the image and cut the padding away, so every logo can
 * fill an identical box.
 */

const MAX_PROBE_SIZE = 400; // longest side of the working canvas, in px
const ALPHA_CUTOFF = 24; // below this a pixel counts as transparent
const WHITE_CUTOFF = 245; // at or above this (on every channel) a pixel counts as white

/** True for pixels that belong to the logo itself (not transparent, not white background). */
export const isContentPixel = (r, g, b, a) =>
  a > ALPHA_CUTOFF && (r < WHITE_CUTOFF || g < WHITE_CUTOFF || b < WHITE_CUTOFF);

/**
 * Finds the smallest rectangle that contains every content pixel.
 * Returns { left, top, right, bottom } (right/bottom exclusive) or null when
 * the image has no content at all.
 */
export const findContentBounds = (data, width, height) => {
  let left = width;
  let top = height;
  let right = -1;
  let bottom = -1;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 4;
      if (isContentPixel(data[i], data[i + 1], data[i + 2], data[i + 3])) {
        if (x < left) left = x;
        if (x > right) right = x;
        if (y < top) top = y;
        if (y > bottom) bottom = y;
      }
    }
  }

  if (right < left || bottom < top) return null;
  return { left, top, right: right + 1, bottom: bottom + 1 };
};

/**
 * Crops an already loaded image to its artwork. Returns { src, aspect } (a data
 * URL and the artwork's width / height), or null when that is not possible
 * (no canvas, blocked by CORS, empty image).
 */
export const trimImageToDataUrl = (image) => {
  try {
    const naturalWidth = image.naturalWidth;
    const naturalHeight = image.naturalHeight;
    if (!naturalWidth || !naturalHeight) return null;

    const ratio = Math.min(1, MAX_PROBE_SIZE / Math.max(naturalWidth, naturalHeight));
    const width = Math.max(1, Math.round(naturalWidth * ratio));
    const height = Math.max(1, Math.round(naturalHeight * ratio));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return null;

    context.drawImage(image, 0, 0, width, height);
    const bounds = findContentBounds(context.getImageData(0, 0, width, height).data, width, height);
    if (!bounds) return null;

    const cropWidth = bounds.right - bounds.left;
    const cropHeight = bounds.bottom - bounds.top;
    const cropped = document.createElement("canvas");
    cropped.width = cropWidth;
    cropped.height = cropHeight;
    const croppedContext = cropped.getContext("2d");
    if (!croppedContext) return null;

    croppedContext.drawImage(
      canvas,
      bounds.left,
      bounds.top,
      cropWidth,
      cropHeight,
      0,
      0,
      cropWidth,
      cropHeight
    );
    return { src: cropped.toDataURL("image/png"), aspect: cropWidth / cropHeight };
  } catch {
    return null; // for example a cross-origin image without CORS headers
  }
};

/**
 * Loads `src` in the background and resolves to the trimmed logo ({ src, aspect }),
 * or null when it could not be trimmed. The logo that is shown on the page
 * keeps loading from the original `src` either way.
 */
export const loadTrimmedLogo = (src) =>
  new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }

    const probe = new Image();
    probe.crossOrigin = "anonymous";
    probe.onload = () => resolve(trimImageToDataUrl(probe));
    probe.onerror = () => resolve(null);
    probe.src = src;
  });
