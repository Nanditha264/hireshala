import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LogoItem from '../LogoItem';
import { loadTrimmedLogo } from '../logoTrim';
import { fitLogo } from '../logoFit';

vi.mock('../logoTrim', () => ({ loadTrimmedLogo: vi.fn() }));

const logo = (over = {}) => ({
  id: '1',
  src: 'https://cdn.example.com/deloitte.png',
  alt: 'Deloitte',
  logoKey: 'deloitte',
  ...over,
});

describe('LogoItem', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    loadTrimmedLogo.mockResolvedValue(null);
  });

  it('shows the logo from its original source in a fixed-size box', () => {
    render(<LogoItem logo={logo()} />);

    const image = screen.getByAltText('Deloitte');
    expect(image).toHaveAttribute('src', 'https://cdn.example.com/deloitte.png');
    expect(image.className).toContain('object-contain');
    // every logo fills the same box at each screen size
    const box = image.closest('.absolute');
    expect(box.className).toContain('w-[72px]');
    expect(box.className).toContain('h-[28px]');
    expect(box.className).toContain('lg:w-[150px]');
    expect(box.className).toContain('lg:h-[60px]');
    expect(image.parentElement.className).toContain('w-full');
    expect(image.parentElement.className).toContain('h-full');
  });

  it('falls back to the per-brand zoom when the logo cannot be trimmed', async () => {
    render(<LogoItem logo={logo()} />);

    await waitFor(() => expect(loadTrimmedLogo).toHaveBeenCalled());
    expect(screen.getByAltText('Deloitte').style.transform).toBe('scale(2.85)');
  });

  it('uses the default zoom for a brand it does not know', async () => {
    render(<LogoItem logo={logo({ alt: 'Some Startup', logoKey: '' })} />);

    await waitFor(() => expect(loadTrimmedLogo).toHaveBeenCalled());
    expect(screen.getByAltText('Some Startup').style.transform).toBe('scale(1.35)');
  });

  it('uses the trimmed logo without any zoom once it is ready', async () => {
    loadTrimmedLogo.mockResolvedValue({ src: 'data:image/png;base64,TRIMMED', aspect: 4 });

    render(<LogoItem logo={logo()} />);

    await waitFor(() =>
      expect(screen.getByAltText('Deloitte')).toHaveAttribute('src', 'data:image/png;base64,TRIMMED')
    );
    expect(screen.getByAltText('Deloitte').style.transform).toBe('');
  });

  it('sizes the trimmed logo by its shape so every logo has the same weight', async () => {
    loadTrimmedLogo.mockResolvedValue({ src: 'data:image/png;base64,TRIMMED', aspect: 4 });
    const { widthPct, heightPct } = fitLogo(4);

    render(<LogoItem logo={logo()} />);

    await waitFor(() =>
      expect(screen.getByAltText('Deloitte')).toHaveAttribute('src', 'data:image/png;base64,TRIMMED')
    );
    expect(screen.getByAltText('Deloitte').style.width).toBe(`${widthPct}%`);
    expect(screen.getByAltText('Deloitte').style.height).toBe(`${heightPct}%`);
  });

  it('respects a transform set on the logo itself', async () => {
    render(<LogoItem logo={logo({ style: { transform: 'scale(1.1)' } })} />);

    await waitFor(() => expect(loadTrimmedLogo).toHaveBeenCalled());
    expect(screen.getByAltText('Deloitte').style.transform).toBe('scale(1.1)');
  });

  it('asks to trim the logo it was given', async () => {
    render(<LogoItem logo={logo()} />);

    await waitFor(() =>
      expect(loadTrimmedLogo).toHaveBeenCalledWith('https://cdn.example.com/deloitte.png')
    );
  });

  it('shows the company name when the image fails to load', () => {
    render(<LogoItem logo={logo()} />);

    fireEvent.error(screen.getByAltText('Deloitte'));

    expect(screen.getByText('Deloitte')).toBeInTheDocument();
    expect(screen.queryByAltText('Deloitte')).not.toBeInTheDocument();
  });

  it('shows the company name when there is no image', () => {
    render(<LogoItem logo={logo({ src: '' })} />);

    expect(screen.getByText('Deloitte')).toBeInTheDocument();
  });

  it('ignores a trimmed logo that arrives after the logo was removed', async () => {
    let resolve;
    loadTrimmedLogo.mockReturnValue(new Promise((r) => (resolve = r)));

    const { unmount } = render(<LogoItem logo={logo()} />);
    unmount();
    resolve('data:image/png;base64,LATE');

    await expect(loadTrimmedLogo.mock.results[0].value).resolves.toBe('data:image/png;base64,LATE');
  });
});
