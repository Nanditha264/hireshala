import { describe, it, expect, vi, afterEach } from 'vitest';
import {
  isContentPixel,
  findContentBounds,
  trimImageToDataUrl,
  loadTrimmedLogo,
} from '../logoTrim';

// Builds RGBA data for a width x height image from a function (x, y) => [r, g, b, a].
const makeData = (width, height, pixel) => {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      data.set(pixel(x, y), (y * width + x) * 4);
    }
  }
  return data;
};

const TRANSPARENT = [0, 0, 0, 0];
const WHITE = [255, 255, 255, 255];
const BLUE = [0, 70, 200, 255];

describe('isContentPixel', () => {
  it('treats coloured opaque pixels as content', () => {
    expect(isContentPixel(0, 70, 200, 255)).toBe(true);
    expect(isContentPixel(250, 250, 100, 255)).toBe(true);
  });

  it('ignores transparent and white pixels', () => {
    expect(isContentPixel(0, 0, 0, 0)).toBe(false);
    expect(isContentPixel(0, 0, 0, 24)).toBe(false);
    expect(isContentPixel(255, 255, 255, 255)).toBe(false);
    expect(isContentPixel(245, 246, 250, 255)).toBe(false);
  });
});

describe('findContentBounds', () => {
  it('finds the artwork inside a transparent border', () => {
    const data = makeData(10, 8, (x, y) => (x >= 3 && x <= 6 && y >= 2 && y <= 4 ? BLUE : TRANSPARENT));

    expect(findContentBounds(data, 10, 8)).toEqual({ left: 3, top: 2, right: 7, bottom: 5 });
  });

  it('treats a white background like padding', () => {
    const data = makeData(6, 6, (x, y) => (x === 2 && y === 3 ? BLUE : WHITE));

    expect(findContentBounds(data, 6, 6)).toEqual({ left: 2, top: 3, right: 3, bottom: 4 });
  });

  it('returns the full image when artwork reaches every edge', () => {
    const data = makeData(4, 3, () => BLUE);

    expect(findContentBounds(data, 4, 3)).toEqual({ left: 0, top: 0, right: 4, bottom: 3 });
  });

  it('returns null for an empty image', () => {
    expect(findContentBounds(makeData(4, 4, () => TRANSPARENT), 4, 4)).toBeNull();
  });
});

describe('trimImageToDataUrl', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  // Stubs the two canvases (working + cropped) that trimImageToDataUrl creates.
  const stubCanvas = ({ data, width, height, getImageData }) => {
    const drawCalls = [];
    const contexts = [
      {
        drawImage: vi.fn(),
        getImageData: getImageData || (() => ({ data, width, height })),
      },
      { drawImage: (...args) => drawCalls.push(args) },
    ];
    let canvasIndex = 0;
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
      () => contexts[canvasIndex++ % 2]
    );
    vi.spyOn(HTMLCanvasElement.prototype, 'toDataURL').mockReturnValue('data:image/png;base64,TRIMMED');
    return { drawCalls, contexts };
  };

  it('returns null when the image has no size yet', () => {
    expect(trimImageToDataUrl({ naturalWidth: 0, naturalHeight: 0 })).toBeNull();
  });

  it('crops to the artwork and returns a data URL', () => {
    const data = makeData(8, 4, (x, y) => (x >= 2 && x <= 5 && y >= 1 && y <= 2 ? BLUE : TRANSPARENT));
    const { drawCalls } = stubCanvas({ data, width: 8, height: 4 });

    const url = trimImageToDataUrl({ naturalWidth: 8, naturalHeight: 4 });

    expect(url).toEqual({ src: 'data:image/png;base64,TRIMMED', aspect: 2 });
    // source rectangle of the crop: x=2, y=1, 4 wide, 2 high
    expect(drawCalls[0].slice(1)).toEqual([2, 1, 4, 2, 0, 0, 4, 2]);
  });

  it('scales very large images down before reading pixels', () => {
    const data = makeData(400, 200, () => BLUE);
    const { contexts } = stubCanvas({ data, width: 400, height: 200 });

    trimImageToDataUrl({ naturalWidth: 2000, naturalHeight: 1000 });

    expect(contexts[0].drawImage).toHaveBeenCalledWith({ naturalWidth: 2000, naturalHeight: 1000 }, 0, 0, 400, 200);
  });

  it('returns null when the image has no artwork', () => {
    stubCanvas({ data: makeData(4, 4, () => TRANSPARENT), width: 4, height: 4 });

    expect(trimImageToDataUrl({ naturalWidth: 4, naturalHeight: 4 })).toBeNull();
  });

  it('returns null when canvas is not available', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);

    expect(trimImageToDataUrl({ naturalWidth: 4, naturalHeight: 4 })).toBeNull();
  });

  it('returns null when the cropped canvas cannot be created', () => {
    const data = makeData(4, 4, () => BLUE);
    const working = { drawImage: vi.fn(), getImageData: () => ({ data }) };
    let call = 0;
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() =>
      call++ === 0 ? working : null
    );

    expect(trimImageToDataUrl({ naturalWidth: 4, naturalHeight: 4 })).toBeNull();
  });

  it('returns null when reading the pixels is blocked (cross-origin image)', () => {
    stubCanvas({
      getImageData: () => {
        throw new Error('The canvas has been tainted by cross-origin data.');
      },
    });

    expect(trimImageToDataUrl({ naturalWidth: 4, naturalHeight: 4 })).toBeNull();
  });
});

describe('loadTrimmedLogo', () => {
  const originalImage = globalThis.Image;

  afterEach(() => {
    globalThis.Image = originalImage;
    vi.restoreAllMocks();
  });

  const fakeImage = (outcome) => {
    const created = [];
    globalThis.Image = class {
      constructor() {
        created.push(this);
      }

      set src(value) {
        this.requestedSrc = value;
        queueMicrotask(() => (outcome === 'load' ? this.onload() : this.onerror()));
      }
    };
    return created;
  };

  it('resolves to null without a source', async () => {
    await expect(loadTrimmedLogo('')).resolves.toBeNull();
  });

  it('asks for a CORS-readable copy and resolves to null when it fails to load', async () => {
    const created = fakeImage('error');

    await expect(loadTrimmedLogo('https://cdn.example.com/logo.png')).resolves.toBeNull();
    expect(created[0].crossOrigin).toBe('anonymous');
    expect(created[0].requestedSrc).toBe('https://cdn.example.com/logo.png');
  });

  it('resolves to null when the loaded image cannot be trimmed', async () => {
    fakeImage('load'); // the fake has no natural size, so trimming returns null

    await expect(loadTrimmedLogo('https://cdn.example.com/logo.png')).resolves.toBeNull();
  });
});
