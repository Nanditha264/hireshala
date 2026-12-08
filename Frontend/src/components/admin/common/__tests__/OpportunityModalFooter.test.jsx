import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import OpportunityModalFooter from '../OpportunityModalFooter';

describe('OpportunityModalFooter', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('triggers Recheck and closes modal on success', async () => {
    const onStatusChange = vi.fn().mockResolvedValue(true);
    const onClose = vi.fn();

    render(
      <OpportunityModalFooter
        itemId="opp-1"
        isLive={false}
        deleteConfirmMessage="Delete?"
        onStatusChange={onStatusChange}
        onClose={onClose}
      />
    );

    expect(screen.queryByRole('button', { name: /^On hold$/i })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: /Recheck \/ Need improvement/i }));

    await waitFor(() => {
      expect(onStatusChange).toHaveBeenCalledWith('opp-1', 'Recheck');
      expect(onClose).toHaveBeenCalledTimes(1);
    });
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
      <OpportunityModalFooter
        itemId="opp-1"
        isLive={false}
        deleteConfirmMessage="Delete?"
        onStatusChange={onStatusChange}
        onClose={onClose}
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
    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
  });
});
