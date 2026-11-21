import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import toast from 'react-hot-toast';
import RecruiterAccounts from '../RecruiterAccounts';
import {
  getAdminRecruiters,
  getAdminRecruiterById,
  updateAdminRecruiterStatus,
} from '../../../../services/admin/admin-recruiters';

vi.mock('react-hot-toast', () => ({
  default: { success: vi.fn(), error: vi.fn() },
}));

vi.mock('../../../../services/admin/admin-recruiters', () => ({
  getAdminRecruiters: vi.fn(),
  getAdminRecruiterById: vi.fn(),
  updateAdminRecruiterStatus: vi.fn(),
}));

vi.mock('../Components/StatsOverview', () => ({
  default: ({ stats }) => (
    <div>
      <span data-testid="total">{stats.total}</span>
      <span data-testid="today">{stats.createdToday}</span>
      <span data-testid="month">{stats.createdThisMonth}</span>
      <span data-testid="year">{stats.createdThisYear}</span>
    </div>
  ),
}));

vi.mock('../Components/SearchFilter', () => ({
  default: ({ onLastLoginFilterChange }) => (
    <div>
      {['Today', 'This Week', 'This Month', 'Never'].map((option) => (
        <button key={option} onClick={() => onLastLoginFilterChange(option)}>
          {`login:${option}`}
        </button>
      ))}
    </div>
  ),
}));

vi.mock('../Components/ViewRecruiterModal', () => ({
  default: () => null,
}));

vi.mock('../../../../components/admin/common/CommonPagination', () => ({
  default: () => null,
}));

vi.mock('../Components/RecruiterTable', () => ({
  default: ({ rows, onViewRecruiter }) => (
    <div>
      {rows.map((row) => (
        <button key={row.id} onClick={() => onViewRecruiter(row)}>
          {`${row.name} - ${row.status}`}
        </button>
      ))}
    </div>
  ),
}));

vi.mock('../Components/RecruiterAccountDetails', () => ({
  default: ({ recruiter, onUpdateStatus, onDelete, onBack }) => (
    <div>
      <span data-testid="detail-status">{recruiter.status}</span>
      <span data-testid="detail-industry">{recruiter.industry}</span>
      <button onClick={() => onUpdateStatus(recruiter.id, 'Verified', 'Not blocked')}>verify</button>
      <button onClick={() => onUpdateStatus(recruiter.id, 'Blacklist', 'Blocked')}>blacklist</button>
      <button onClick={() => onUpdateStatus(recruiter.id, recruiter.status, 'Blocked')}>block</button>
      <button onClick={() => onDelete(recruiter.id)}>delete</button>
      <button onClick={onBack}>back</button>
    </div>
  ),
}));

const row = (overrides = {}) => ({
  id: 'rec1',
  recruiterName: 'Asha Rao',
  companyName: 'Acme',
  joiningDate: '2026-11-18T10:00:00.000Z',
  companyEmail: 'hr@acme.com',
  contactNumber: '9999999999',
  lastLogin: null,
  accountStatus: 'under_review',
  ...overrides,
});

const listResponse = (recruiters, totalPages = 1) => ({
  success: true,
  data: { data: { recruiters, pagination: { totalPages } } },
});

const openFirstRecruiter = async () => {
  fireEvent.click(await screen.findByText('Asha Rao - Pending Verification'));
  await screen.findByTestId('detail-status');
};

describe('RecruiterAccounts page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getAdminRecruiterById.mockResolvedValue({ success: false });
  });

  it('loads recruiters from the API', async () => {
    getAdminRecruiters.mockResolvedValue(listResponse([row()]));

    render(<RecruiterAccounts />);

    expect(await screen.findByText('Asha Rao - Pending Verification')).toBeTruthy();
    expect(screen.getByTestId('total').textContent).toBe('1');
    expect(getAdminRecruiters).toHaveBeenCalledWith({ page: 1, limit: 100 });
  });

  it('fetches every page when the backend has more than one', async () => {
    getAdminRecruiters
      .mockResolvedValueOnce(listResponse([row()], 2))
      .mockResolvedValueOnce(listResponse([row({ id: 'rec2', recruiterName: 'Ben Roy' })], 2));

    render(<RecruiterAccounts />);

    await waitFor(() => expect(screen.getByTestId('total').textContent).toBe('2'));
    expect(getAdminRecruiters).toHaveBeenCalledTimes(2);
    expect(getAdminRecruiters).toHaveBeenLastCalledWith({ page: 2, limit: 100 });
  });

  it('shows an error banner and retries when loading fails', async () => {
    getAdminRecruiters
      .mockResolvedValueOnce({ success: false, message: 'Server down' })
      .mockResolvedValueOnce(listResponse([row()]));

    render(<RecruiterAccounts />);

    expect(await screen.findByText('Server down')).toBeTruthy();

    fireEvent.click(screen.getByText('Retry'));

    expect(await screen.findByText('Asha Rao - Pending Verification')).toBeTruthy();
    expect(screen.queryByText('Server down')).toBeNull();
  });

  it('enriches the recruiter with company details when opened', async () => {
    getAdminRecruiters.mockResolvedValue(listResponse([row()]));
    getAdminRecruiterById.mockResolvedValue({
      success: true,
      data: { data: { industry: 'Software' } },
    });

    render(<RecruiterAccounts />);
    await openFirstRecruiter();

    await waitFor(() => expect(screen.getByTestId('detail-industry').textContent).toBe('Software'));
    expect(getAdminRecruiterById).toHaveBeenCalledWith('rec1');
  });

  it('saves a verification through the API and updates the status', async () => {
    getAdminRecruiters.mockResolvedValue(listResponse([row()]));
    updateAdminRecruiterStatus.mockResolvedValue({
      success: true,
      data: { data: { accountStatus: 'approved' } },
    });

    render(<RecruiterAccounts />);
    await openFirstRecruiter();

    fireEvent.click(screen.getByText('verify'));

    await waitFor(() => expect(screen.getByTestId('detail-status').textContent).toBe('Verified'));
    expect(updateAdminRecruiterStatus).toHaveBeenCalledWith('rec1', 'approved');
    expect(toast.success).toHaveBeenCalled();
  });

  it('keeps the status and shows the backend error when the update fails', async () => {
    getAdminRecruiters.mockResolvedValue(listResponse([row()]));
    updateAdminRecruiterStatus.mockResolvedValue({ success: false, message: 'Not allowed' });

    render(<RecruiterAccounts />);
    await openFirstRecruiter();

    fireEvent.click(screen.getByText('verify'));

    await waitFor(() => expect(toast.error).toHaveBeenCalledWith('Not allowed'));
    expect(screen.getByTestId('detail-status').textContent).toBe('Pending Verification');
  });

  it('does not call the API for statuses the backend does not support', async () => {
    getAdminRecruiters.mockResolvedValue(listResponse([row()]));

    render(<RecruiterAccounts />);
    await openFirstRecruiter();

    fireEvent.click(screen.getByText('blacklist'));
    await waitFor(() => expect(toast.error).toHaveBeenCalled());

    fireEvent.click(screen.getByText('block'));
    await waitFor(() => expect(toast.error).toHaveBeenCalledTimes(2));

    expect(updateAdminRecruiterStatus).not.toHaveBeenCalled();
  });

  it('does not delete a recruiter because the backend has no delete endpoint', async () => {
    getAdminRecruiters.mockResolvedValue(listResponse([row()]));

    render(<RecruiterAccounts />);
    await openFirstRecruiter();

    fireEvent.click(screen.getByText('delete'));

    expect(toast.error).toHaveBeenCalledWith('Deleting a recruiter account is not supported yet');
    expect(screen.getByTestId('detail-status')).toBeTruthy();
  });

  describe('derived values from real dates', () => {
    const daysAgo = (n) => {
      const d = new Date();
      d.setDate(d.getDate() - n);
      return d.toISOString();
    };

    const withLogins = () => [
      row({ id: 'r-today', recruiterName: 'Today Tina', lastLogin: new Date().toISOString(), joiningDate: new Date().toISOString() }),
      row({ id: 'r-old', recruiterName: 'Old Omar', lastLogin: daysAgo(40), joiningDate: daysAgo(400) }),
      row({ id: 'r-never', recruiterName: 'Never Nia', lastLogin: null, joiningDate: daysAgo(400) }),
    ];

    it('computes the KPI cards from account creation dates', async () => {
      getAdminRecruiters.mockResolvedValue(listResponse(withLogins()));

      render(<RecruiterAccounts />);

      await waitFor(() => expect(screen.getByTestId('total').textContent).toBe('3'));
      expect(screen.getByTestId('today').textContent).toBe('1');
      expect(screen.getByTestId('month').textContent).toBe('1');
      expect(screen.getByTestId('year').textContent).toBe('1');
    });

    it('filters by last login using the real current date', async () => {
      getAdminRecruiters.mockResolvedValue(listResponse(withLogins()));

      render(<RecruiterAccounts />);
      await screen.findByText('Today Tina - Pending Verification');

      fireEvent.click(screen.getByText('login:Today'));
      expect(screen.getByText('Today Tina - Pending Verification')).toBeTruthy();
      expect(screen.queryByText('Old Omar - Pending Verification')).toBeNull();
      expect(screen.queryByText('Never Nia - Pending Verification')).toBeNull();

      fireEvent.click(screen.getByText('login:This Week'));
      expect(screen.getByText('Today Tina - Pending Verification')).toBeTruthy();
      expect(screen.queryByText('Old Omar - Pending Verification')).toBeNull();
      expect(screen.queryByText('Never Nia - Pending Verification')).toBeNull();

      fireEvent.click(screen.getByText('login:This Month'));
      expect(screen.getByText('Today Tina - Pending Verification')).toBeTruthy();
      expect(screen.queryByText('Never Nia - Pending Verification')).toBeNull();

      fireEvent.click(screen.getByText('login:Never'));
      expect(screen.getByText('Never Nia - Pending Verification')).toBeTruthy();
      expect(screen.queryByText('Today Tina - Pending Verification')).toBeNull();
    });
  });
});
