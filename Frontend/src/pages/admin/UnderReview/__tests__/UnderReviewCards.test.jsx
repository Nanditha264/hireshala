import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import UnderReview from '../UnderReview';
import { getAdminJobs, updateAdminJobStatus } from '../../../../services/admin/admin-jobs';
import { getAdminInternships } from '../../../../services/admin/admin-internships';

vi.mock('../../../../services/admin/admin-jobs', () => ({
  getAdminJobs: vi.fn(),
  updateAdminJobStatus: vi.fn(),
  getAdminJobApplicants: vi.fn(),
}));
vi.mock('../../../../services/admin/admin-internships', () => ({
  getAdminInternships: vi.fn(),
  updateAdminInternshipStatus: vi.fn(),
  getAdminInternshipApplicants: vi.fn(),
}));
vi.mock('react-hot-toast', () => ({ default: { error: vi.fn(), success: vi.fn() } }));

const opportunity = (id, status, title) => ({
  _id: id,
  title,
  status,
  workMode: 'REMOTE',
  createdAt: '2024-01-15T10:00:00.000Z',
  companyId: { organizationName: 'Acme' },
  recruiterId: { _id: 'r1', firstName: 'Asha', lastName: 'Rao' },
});

const card = (title) => screen.getByText(title).parentElement.parentElement;

describe('Under Review overview cards', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getAdminJobs.mockImplementation(async ({ status }) => ({
      success: true,
      data: {
        data: [
          opportunity('j1', 'UNDER_REVIEW', 'Backend Engineer'),
          opportunity('j2', 'REJECTED', 'QA Analyst'),
        ].filter((item) => item.status === status),
      },
    }));
    getAdminInternships.mockImplementation(async ({ status }) => ({
      success: true,
      data: {
        data: {
          internships: [opportunity('i1', 'UNDER_REVIEW', 'Design Intern')].filter(
            (item) => item.status === status
          ),
          pagination: { totalPages: 1 },
        },
      },
    }));
  });

  it('shows job numbers on the Jobs tab and internship numbers on the Internships tab', async () => {
    render(<UnderReview />);
    await screen.findByText('Backend Engineer');

    // Jobs: 1 waiting, 1 rejected (the internship is not counted here)
    expect(card('Waiting for Review')).toHaveTextContent('1');
    expect(card('Total Rejected')).toHaveTextContent('1');
    expect(card('Posted Today')).toHaveTextContent('0');
    expect(card('Posted This Month')).toHaveTextContent('0');

    fireEvent.click(screen.getByRole('tab', { name: /internships/i }));

    // Internships: 1 waiting, 0 rejected (the jobs are not counted here)
    expect(card('Waiting for Review')).toHaveTextContent('1');
    expect(card('Total Rejected')).toHaveTextContent('0');

    fireEvent.click(screen.getByRole('tab', { name: /jobs/i }));

    expect(card('Total Rejected')).toHaveTextContent('1');
  });

  it('drops the waiting count when an item is approved', async () => {
    updateAdminJobStatus.mockResolvedValue({ success: true, data: { data: { status: 'PUBLISHED' } } });

    render(<UnderReview />);
    await screen.findByText('Backend Engineer');
    fireEvent.click(screen.getAllByRole('button', { name: 'View' })[0]);
    fireEvent.click(await screen.findByText('✓ Approve / Live'));

    await waitFor(() => expect(card('Waiting for Review')).toHaveTextContent('0'));
    expect(card('Total Rejected')).toHaveTextContent('1');
  });
});
