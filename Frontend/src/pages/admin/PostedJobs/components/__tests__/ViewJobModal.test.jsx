import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ViewJobModal from '../ViewJobModal';

const baseJob = {
  id: 'job-123',
  title: 'Frontend Developer',
  company: 'Acme Corp',
  status: 'Under Review',
  location: 'Bengaluru',
  workMode: 'Remote',
  experience: '1-3 yrs',
  salary: '8-12 LPA',
  skills: ['React', 'JavaScript'],
};

describe('ViewJobModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('triggers Recheck status update and closes modal on success', async () => {
    const onStatusChange = vi.fn().mockResolvedValue(true);
    const onClose = vi.fn();

    render(
      <ViewJobModal
        isOpen
        onClose={onClose}
        job={baseJob}
        onStatusChange={onStatusChange}
        onOpenApplications={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Recheck \/ Need improvement/i }));

    await waitFor(() => {
      expect(onStatusChange).toHaveBeenCalledTimes(1);
      expect(onStatusChange).toHaveBeenCalledWith('job-123', 'Recheck');
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  it('preserves Approve / Live and Reject actions and does not render On hold', async () => {
    const onStatusChange = vi.fn().mockResolvedValue(true);
    const onClose = vi.fn();

    render(
      <ViewJobModal
        isOpen
        onClose={onClose}
        job={baseJob}
        onStatusChange={onStatusChange}
        onOpenApplications={vi.fn()}
      />
    );

    expect(screen.queryByRole('button', { name: /^On hold$/i })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Approve \/ Live/i }));
    await waitFor(() => expect(onStatusChange).toHaveBeenCalledWith('job-123', 'Live'));

    fireEvent.click(screen.getByRole('button', { name: /^Reject$/i }));
    await waitFor(() => expect(onStatusChange).toHaveBeenCalledWith('job-123', 'Rejected'));
  });

  it('prevents duplicate submissions while status update is in flight', async () => {
    let resolveUpdate;
    const onStatusChange = vi.fn(
      () =>
        new Promise((resolve) => {
          resolveUpdate = resolve;
        })
    );
    const onClose = vi.fn();

    render(
      <ViewJobModal
        isOpen
        onClose={onClose}
        job={baseJob}
        onStatusChange={onStatusChange}
        onOpenApplications={vi.fn()}
      />
    );

    const recheckBtn = screen.getByRole('button', { name: /Recheck \/ Need improvement/i });
    const approveBtn = screen.getByRole('button', { name: /Approve \/ Live/i });

    fireEvent.click(recheckBtn);
    fireEvent.click(recheckBtn);
    fireEvent.click(approveBtn);

    expect(onStatusChange).toHaveBeenCalledTimes(1);
    expect(recheckBtn).toBeDisabled();
    expect(approveBtn).toBeDisabled();

    resolveUpdate(true);
    await waitFor(() => {
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});
