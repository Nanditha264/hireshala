import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ViewJobModal from '../components/ViewJobModal';
import { getAdminJobApplicants } from '../../../../services/admin/admin-jobs';

vi.mock('../../../../services/admin/admin-jobs', () => ({
  getAdminJobApplicants: vi.fn(),
}));

const job = {
  id: 'j1',
  job_id: 'j1',
  jobTitle: 'Backend Engineer',
  company: 'Acme',
  status: 'Under Review',
  recruiter: { name: 'Asha Rao' },
};

const setup = (onStatusChange) => {
  const onClose = vi.fn();
  render(
    <ViewJobModal
      isOpen
      onClose={onClose}
      job={job}
      onStatusChange={onStatusChange}
      onOpenApplications={vi.fn()}
    />
  );
  return { onClose };
};

describe('ViewJobModal status actions', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('closes after the status change is saved', async () => {
    const onStatusChange = vi.fn().mockResolvedValue(true);
    const { onClose } = setup(onStatusChange);

    fireEvent.click(screen.getByText('✓ Approve / Live'));

    await waitFor(() => expect(onClose).toHaveBeenCalled());
    expect(onStatusChange).toHaveBeenCalledWith('j1', 'Live');
  });

  it('stays open when the status change fails', async () => {
    const onStatusChange = vi.fn().mockResolvedValue(false);
    const { onClose } = setup(onStatusChange);

    fireEvent.click(screen.getByText('Reject'));

    await waitFor(() => expect(onStatusChange).toHaveBeenCalledWith('j1', 'Rejected'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('asks for confirmation before deleting and closes once saved', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    const onStatusChange = vi.fn().mockResolvedValue(true);
    const { onClose } = setup(onStatusChange);

    fireEvent.click(screen.getByText('Delete post'));

    await waitFor(() => expect(onClose).toHaveBeenCalled());
    expect(onStatusChange).toHaveBeenCalledWith('j1', 'Deleted');
  });

  it('does nothing when the delete confirmation is cancelled', () => {
    vi.spyOn(window, 'confirm').mockReturnValue(false);
    const onStatusChange = vi.fn();
    const { onClose } = setup(onStatusChange);

    fireEvent.click(screen.getByText('Delete post'));

    expect(onStatusChange).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('does not throw when no status handler is provided', async () => {
    const { onClose } = setup(undefined);

    fireEvent.click(screen.getByText('Reject'));

    await Promise.resolve();
    expect(onClose).not.toHaveBeenCalled();
  });

  it('renders HTML description and responsibilities as formatted elements instead of raw tags', () => {
    const htmlJob = {
      ...job,
      description:
        '<p><strong>Experience:</strong> 5+ Years</p><h3>About the Role</h3><p>Lead academic operations.</p>',
      responsibilities:
        '<h3>Key Responsibilities</h3><ul><li><p>Oversee school operations.</p></li><li><p>Support teachers.</p></li></ul>',
    };

    const { container } = render(
      <ViewJobModal
        isOpen
        onClose={vi.fn()}
        job={htmlJob}
        onStatusChange={vi.fn()}
        onOpenApplications={vi.fn()}
      />
    );

    expect(screen.getByText('About the Role').tagName).toBe('H3');
    expect(screen.getByText('Key Responsibilities').tagName).toBe('H3');
    expect(screen.getByText('Oversee school operations.')).toBeTruthy();
    expect(container.textContent).not.toContain('<h3>');
    expect(container.textContent).not.toContain('<ul>');
  });

  it('uses provided backend activity counts without hardcoded 58/5/22/12 fallbacks', () => {
    render(
      <ViewJobModal
        isOpen
        onClose={vi.fn()}
        job={{
          ...job,
          status: 'Live',
          application: 2,
          activity: {
            totalApplications: 2,
            selected: 0,
            rejected: 1,
            pendingInterview: 1,
          },
        }}
        onStatusChange={vi.fn()}
        onOpenApplications={vi.fn()}
      />
    );

    expect(getAdminJobApplicants).not.toHaveBeenCalled();
    expect(screen.queryByText('58')).toBeNull();
    expect(screen.queryByText('5')).toBeNull();
    expect(screen.queryByText('22')).toBeNull();
    expect(screen.queryByText('12')).toBeNull();
    expect(screen.getByText('Total applications').nextSibling.textContent).toBe('2');
    expect(screen.getByText('Selected').nextSibling.textContent).toBe('0');
    expect(screen.getByText('Rejected').nextSibling.textContent).toBe('1');
    expect(screen.getByText('Pending interview').nextSibling.textContent).toBe('1');
  });

  it('fetches live applicant breakdown for Live jobs when job.activity is missing and never shows 58 for 0 apps', async () => {
    getAdminJobApplicants.mockResolvedValue({
      success: true,
      data: {
        data: {
          applicants: [],
          summary: { total: 2, selected: 1, rejected: 0, pending: 1 },
        },
      },
    });

    render(
      <ViewJobModal
        isOpen
        onClose={vi.fn()}
        job={{ ...job, status: 'Live', application: 0 }}
        onStatusChange={vi.fn()}
        onOpenApplications={vi.fn()}
      />
    );

    // Before fetch resolves, 0 applications must display 0 (not 58) and placeholders instead of 5/22/12
    expect(screen.queryByText('58')).toBeNull();
    expect(screen.queryByText('22')).toBeNull();

    await waitFor(() => expect(getAdminJobApplicants).toHaveBeenCalledWith('j1'));
    expect(screen.getByText('Total applications').nextSibling.textContent).toBe('2');
    expect(screen.getByText('Selected').nextSibling.textContent).toBe('1');
    expect(screen.getByText('Rejected').nextSibling.textContent).toBe('0');
    expect(screen.getByText('Pending interview').nextSibling.textContent).toBe('1');
  });
});
