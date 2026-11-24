import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import PostedJobs from '../PostedJobs';
import { getAdminJobs, updateAdminJobStatus } from '../../../../services/admin/admin-jobs';

vi.mock('react-hot-toast', () => ({ default: { success: vi.fn(), error: vi.fn() } }));
vi.mock('../../../../services/admin/admin-jobs', () => ({
  getAdminJobs: vi.fn(),
  updateAdminJobStatus: vi.fn(),
}));
vi.mock('../components/StatsSection', () => ({
  default: ({ jobs }) => <div data-testid="stats">{jobs.length}</div>,
}));
vi.mock('../components/JobsTable', () => ({
  default: ({ jobs, onStatusChange }) => (
    <div>
      {jobs.map((job) => (
        <span key={job.id} data-testid={`row-${job.id}`}>
          {job.status}
        </span>
      ))}
      <button onClick={() => onStatusChange('j1', 'Rejected')}>reject</button>
    </div>
  ),
}));

const backendJob = (id, status) => ({ _id: id, title: `Job ${id}`, status, workMode: 'REMOTE' });

describe('Posted Jobs hides items that belong on Under Review', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('only lists items that already have a decision outcome', async () => {
    getAdminJobs.mockResolvedValue({
      success: true,
      data: {
        data: [
          backendJob('j1', 'PUBLISHED'),
          backendJob('j2', 'UNDER_REVIEW'),
          backendJob('j3', 'REJECTED'),
          backendJob('j4', 'CLOSED'),
          backendJob('j5', 'ON_HOLD'),
          backendJob('j6', 'EXPIRED'),
        ],
      },
    });

    render(<PostedJobs />);

    await waitFor(() => expect(screen.getByTestId('stats').textContent).toBe('4'));
    expect(screen.getByTestId('row-j1')).toBeTruthy();
    expect(screen.queryByTestId('row-j2')).toBeNull();
    expect(screen.queryByTestId('row-j3')).toBeNull();
  });

  it('removes a job from the list once it is rejected', async () => {
    getAdminJobs.mockResolvedValue({ success: true, data: { data: [backendJob('j1', 'PUBLISHED')] } });
    updateAdminJobStatus.mockResolvedValue({ success: true, data: { data: { status: 'REJECTED' } } });

    render(<PostedJobs />);
    await screen.findByTestId('row-j1');

    fireEvent.click(screen.getByText('reject'));

    await waitFor(() => expect(screen.queryByTestId('row-j1')).toBeNull());
    expect(screen.getByTestId('stats').textContent).toBe('0');
  });
});
