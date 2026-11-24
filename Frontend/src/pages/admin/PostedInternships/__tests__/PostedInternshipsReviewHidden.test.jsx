import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import PostedInternships from '../PostedInternships';
import {
  getAdminInternships,
  updateAdminInternshipStatus,
} from '../../../../services/admin/admin-internships';

vi.mock('react-hot-toast', () => ({ default: { success: vi.fn(), error: vi.fn() } }));
vi.mock('../../../../services/admin/admin-internships', () => ({
  getAdminInternships: vi.fn(),
  updateAdminInternshipStatus: vi.fn(),
}));
vi.mock('../components/StatsSection', () => ({
  default: ({ internships }) => <div data-testid="stats">{internships.length}</div>,
}));
vi.mock('../components/InternshipTable', () => ({
  default: ({ internships, onStatusChange }) => (
    <div>
      {internships.map((item) => (
        <span key={item.id} data-testid={`row-${item.id}`}>
          {item.status}
        </span>
      ))}
      <button onClick={() => onStatusChange('i1', 'Rejected')}>reject</button>
    </div>
  ),
}));

const backendInternship = (id, status) => ({
  _id: id,
  title: `Intern ${id}`,
  status,
  workMode: 'REMOTE',
});

const pageOf = (internships) => ({
  success: true,
  data: { data: { internships, pagination: { totalPages: 1 } } },
});

describe('Posted Internships hides items that belong on Under Review', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('only lists items that already have a decision outcome', async () => {
    getAdminInternships.mockResolvedValue(
      pageOf([
        backendInternship('i1', 'PUBLISHED'),
        backendInternship('i2', 'UNDER_REVIEW'),
        backendInternship('i3', 'REJECTED'),
        backendInternship('i4', 'CLOSED'),
      ])
    );

    render(<PostedInternships />);

    await waitFor(() => expect(screen.getByTestId('stats').textContent).toBe('2'));
    expect(screen.getByTestId('row-i1')).toBeTruthy();
    expect(screen.queryByTestId('row-i2')).toBeNull();
    expect(screen.queryByTestId('row-i3')).toBeNull();
  });

  it('removes an internship from the list once it is rejected', async () => {
    getAdminInternships.mockResolvedValue(pageOf([backendInternship('i1', 'PUBLISHED')]));
    updateAdminInternshipStatus.mockResolvedValue({
      success: true,
      data: { data: { status: 'REJECTED' } },
    });

    render(<PostedInternships />);
    await screen.findByTestId('row-i1');

    fireEvent.click(screen.getByText('reject'));

    await waitFor(() => expect(screen.queryByTestId('row-i1')).toBeNull());
    expect(screen.getByTestId('stats').textContent).toBe('0');
  });
});
