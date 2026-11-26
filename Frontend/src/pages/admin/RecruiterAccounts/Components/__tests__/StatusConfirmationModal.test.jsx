import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import StatusConfirmationModal from '../StatusConfirmationModal';

const recruiter = {
  id: 'rec1',
  company: 'Edunova',
  name: 'Krushna Pawar',
  uniqueId: 'HSR-8062E6',
  status: 'Verified',
};

const renderModal = (props = {}) => {
  const onConfirm = vi.fn();
  const onClose = vi.fn();
  const view = render(
    <StatusConfirmationModal
      isOpen
      recruiter={recruiter}
      actionType="approve"
      onConfirm={onConfirm}
      onClose={onClose}
      {...props}
    />
  );
  return { onConfirm, onClose, ...view };
};

const reasonBox = () => screen.getByLabelText(/Reason/);
const confirmButton = (name) => screen.getByRole('button', { name });

describe('StatusConfirmationModal', () => {
  it('renders nothing when it is closed or has no recruiter', () => {
    const closed = renderModal({ isOpen: false });
    expect(closed.container).toBeEmptyDOMElement();
    closed.unmount();

    const empty = renderModal({ recruiter: null });
    expect(empty.container).toBeEmptyDOMElement();
  });

  it('asks for no reason when approving, and confirms straight away', () => {
    const { onConfirm, onClose } = renderModal({ actionType: 'approve', targetStatus: 'Verified' });

    expect(screen.queryByLabelText(/Reason/)).not.toBeInTheDocument();
    fireEvent.click(confirmButton('Yes, Approve & Verify'));

    expect(onConfirm).toHaveBeenCalledWith('');
    expect(onClose).toHaveBeenCalled();
  });

  it('asks for no reason when unblocking or removing a blacklist', () => {
    const unblock = renderModal({ actionType: 'unblock' });
    expect(screen.queryByLabelText(/Reason/)).not.toBeInTheDocument();
    expect(confirmButton('Yes, Unblock Access')).toBeEnabled();
    unblock.unmount();

    renderModal({ actionType: 'unblacklist' });
    expect(screen.queryByLabelText(/Reason/)).not.toBeInTheDocument();
    expect(confirmButton('Yes, Remove from Blacklist')).toBeEnabled();
  });

  it.each([
    ['reject', 'Yes, Reject Account'],
    ['block', 'Yes, Block Access'],
  ])('needs a reason of at least three characters to %s', (actionType, label) => {
    const { onConfirm } = renderModal({ actionType });

    expect(confirmButton(label)).toBeDisabled();
    fireEvent.change(reasonBox(), { target: { value: ' ab ' } });
    expect(confirmButton(label)).toBeDisabled();

    fireEvent.change(reasonBox(), { target: { value: '  Fake documents  ' } });
    expect(confirmButton(label)).toBeEnabled();
    fireEvent.click(confirmButton(label));

    expect(onConfirm).toHaveBeenCalledWith('Fake documents');
  });

  it.each([
    ['blacklist', 'Yes, Blacklist Account'],
    ['delete', 'Yes, Delete Account'],
  ])('needs a reason and the company name typed to %s', (actionType, label) => {
    const { onConfirm } = renderModal({ actionType });

    fireEvent.change(reasonBox(), { target: { value: 'Repeated fraud' } });
    expect(confirmButton(label)).toBeDisabled();

    fireEvent.change(screen.getByLabelText(/to confirm/), { target: { value: 'Wrong Co' } });
    expect(confirmButton(label)).toBeDisabled();

    fireEvent.change(screen.getByLabelText(/to confirm/), { target: { value: ' edunova ' } });
    expect(confirmButton(label)).toBeEnabled();
    fireEvent.click(confirmButton(label));

    expect(onConfirm).toHaveBeenCalledWith('Repeated fraud');
  });

  it('skips the typed confirmation when the recruiter has no company name', () => {
    renderModal({ actionType: 'delete', recruiter: { ...recruiter, company: '' } });

    expect(screen.queryByLabelText(/to confirm/)).not.toBeInTheDocument();
    fireEvent.change(reasonBox(), { target: { value: 'Left the company' } });
    expect(confirmButton('Yes, Delete Account')).toBeEnabled();
  });

  it('starts empty again for the next action', () => {
    const { rerender, onConfirm, onClose } = renderModal({ actionType: 'block' });
    fireEvent.change(reasonBox(), { target: { value: 'Spam' } });

    rerender(
      <StatusConfirmationModal
        isOpen
        recruiter={recruiter}
        actionType="reject"
        onConfirm={onConfirm}
        onClose={onClose}
      />
    );

    expect(reasonBox()).toHaveValue('');
    expect(confirmButton('Yes, Reject Account')).toBeDisabled();
  });

  it('closes without confirming when cancelled', () => {
    const { onConfirm, onClose } = renderModal({ actionType: 'block' });

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(onClose).toHaveBeenCalled();
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('falls back to the approve wording for an unknown action', () => {
    renderModal({ actionType: 'mystery' });

    expect(screen.getByText('Approve & Verify Recruiter')).toBeInTheDocument();
  });
});
