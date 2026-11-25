import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { forwardRef } from 'react';
import LogoOrbit from '../LogoOrbit';
import { useLogoOrbit } from '../useLogoOrbit';
import { getHomepageCompanyLogos } from '../../../../../../services/admin/admin-company';

vi.mock('../../../../../../services/admin/admin-company', () => ({
  getHomepageCompanyLogos: vi.fn(),
}));
vi.mock('../useLogoOrbit', () => ({ useLogoOrbit: vi.fn() }));
vi.mock('../LogoItem', () => ({
  default: forwardRef(({ logo }, ref) => (
    <div ref={ref} data-testid="logo">
      {logo.alt}
    </div>
  )),
}));

const company = (over = {}) => ({
  _id: 'c1',
  organizationName: 'Acme',
  logo: 'https://cdn.example.com/acme.png',
  showOnWebsite: true,
  ...over,
});

const labels = () => new Set(screen.getAllByTestId('logo').map((el) => el.textContent));

const respond = (list) => getHomepageCompanyLogos.mockResolvedValue({ success: true, data: { data: list } });

describe('LogoOrbit', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('shows a loading message first', () => {
    getHomepageCompanyLogos.mockReturnValue(new Promise(() => {}));

    render(<LogoOrbit />);

    expect(screen.getByText('Loading partner companies...')).toBeInTheDocument();
  });

  it('shows the visible companies and runs the orbit for them', async () => {
    respond([company(), company({ _id: 'c2', organizationName: 'Beta' })]);

    render(<LogoOrbit />);

    // two companies are repeated until the track is long enough for the fixed gap
    expect(await screen.findAllByTestId('logo')).toHaveLength(20);
    expect(labels()).toEqual(new Set(['Acme', 'Beta']));
    await waitFor(() => expect(useLogoOrbit).toHaveBeenLastCalledWith(expect.anything(), expect.anything(), 20));
  });

  it('fades the logos out softly at both edges and focuses the hovered one', async () => {
    respond([company()]);

    render(<LogoOrbit />);
    const [logo] = await screen.findAllByTestId('logo');
    const track = logo.parentElement;

    expect(track.className).toContain('mask-image');
    expect(track.className).toContain('group/orbit');
  });

  it('hides companies that are not marked to show on the website', async () => {
    respond([company(), company({ _id: 'c2', organizationName: 'Hidden', showOnWebsite: false })]);

    render(<LogoOrbit />);

    await screen.findAllByTestId('logo');
    expect(screen.queryByText('Hidden')).not.toBeInTheDocument();
  });

  it('falls back to the visible flag, and hides companies without one', async () => {
    respond([
      company({ showOnWebsite: undefined, visible: true }),
      company({ _id: 'c2', organizationName: 'Beta', showOnWebsite: undefined, visible: false }),
    ]);

    render(<LogoOrbit />);

    await screen.findAllByTestId('logo');
    expect(labels()).toEqual(new Set(['Acme']));
  });

  it('removes duplicates by id and by name, and ignores empty entries', async () => {
    respond([
      company(),
      company({ organizationName: 'Same id' }),
      company({ _id: 'c2', organizationName: ' acme ' }),
      null,
      company({ _id: 'c3', organizationName: 'Gamma', logo: undefined, logoUrl: 'https://cdn.example.com/g.png' }),
    ]);

    render(<LogoOrbit />);

    await screen.findAllByTestId('logo');
    expect(labels()).toEqual(new Set(['Acme', 'Gamma']));
  });

  it('accepts a plain array response', async () => {
    getHomepageCompanyLogos.mockResolvedValue({ success: true, data: [company()] });

    render(<LogoOrbit />);

    await screen.findAllByTestId('logo');
    expect(labels()).toEqual(new Set(['Acme']));
  });

  it('tells visitors partners are coming when there are none', async () => {
    respond([]);

    render(<LogoOrbit />);

    expect(await screen.findByText('Partner companies will appear here soon.')).toBeInTheDocument();
  });

  it('shows the same message when the response has no list', async () => {
    getHomepageCompanyLogos.mockResolvedValue({ success: true, data: { data: 'nope' } });

    render(<LogoOrbit />);

    expect(await screen.findByText('Partner companies will appear here soon.')).toBeInTheDocument();
  });

  it('shows an error message when the request fails', async () => {
    getHomepageCompanyLogos.mockResolvedValue({ success: false });

    render(<LogoOrbit />);

    expect(await screen.findByText('Unable to load company logos at this moment.')).toBeInTheDocument();
  });

  it('shows an error message when the request throws', async () => {
    getHomepageCompanyLogos.mockRejectedValue(new Error('offline'));

    render(<LogoOrbit />);

    expect(await screen.findByText('Unable to load company logos at this moment.')).toBeInTheDocument();
  });

  it('ignores a response that arrives after it was removed from the page', async () => {
    let resolve;
    getHomepageCompanyLogos.mockReturnValue(new Promise((r) => (resolve = r)));

    const { unmount } = render(<LogoOrbit />);
    unmount();
    resolve({ success: true, data: { data: [company()] } });

    await expect(getHomepageCompanyLogos.mock.results[0].value).resolves.toBeTruthy();
    expect(screen.queryByTestId('logo')).not.toBeInTheDocument();
  });
});
