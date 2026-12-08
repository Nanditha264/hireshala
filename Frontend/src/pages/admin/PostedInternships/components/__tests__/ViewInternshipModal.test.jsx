import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ViewInternshipModal from '../ViewInternshipModal';

const baseInternship = {
  id: 'int-123',
  title: 'Frontend Intern',
  company: 'Acme Corp',
  status: 'Under Review',
  location: 'Bengaluru',
  mode: 'Remote',
  duration: '3 months',
  stipend: '₹10,000 / month',
};

describe('ViewInternshipModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('triggers Recheck status update and closes modal on success', async () => {
    const onStatusChange = vi.fn().mockResolvedValue(true);
    const onClose = vi.fn();

    render(
      <ViewInternshipModal
        isOpen
        onClose={onClose}
        internship={baseInternship}
        onStatusChange={onStatusChange}
        onOpenApplications={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Recheck \/ Need improvement/i }));

    await waitFor(() => {
      expect(onStatusChange).toHaveBeenCalledTimes(1);
      expect(onStatusChange).toHaveBeenCalledWith('int-123', 'Recheck');
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  it('preserves Approve / Live, Reject, and Delete post actions and does not render On hold', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const onStatusChange = vi.fn().mockResolvedValue(true);
    const onClose = vi.fn();

    render(
      <ViewInternshipModal
        isOpen
        onClose={onClose}
        internship={baseInternship}
        onStatusChange={onStatusChange}
        onOpenApplications={vi.fn()}
      />
    );

    expect(screen.queryByRole('button', { name: /^On hold$/i })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: /Approve \/ Live/i }));
    await waitFor(() => expect(onStatusChange).toHaveBeenCalledWith('int-123', 'Live'));

    fireEvent.click(screen.getByRole('button', { name: /^Reject$/i }));
    await waitFor(() => expect(onStatusChange).toHaveBeenCalledWith('int-123', 'Rejected'));

    fireEvent.click(screen.getByRole('button', { name: /^Delete post$/i }));
    await waitFor(() => expect(onStatusChange).toHaveBeenCalledWith('int-123', 'Deleted'));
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
      <ViewInternshipModal
        isOpen
        onClose={onClose}
        internship={baseInternship}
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
