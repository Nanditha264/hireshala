import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import JobsTable from '../components/JobsTable';
import { getAdminJobApplicants } from '../../../../services/admin/admin-jobs';

vi.mock('../../../../services/admin/admin-jobs', () => ({
  getAdminJobApplicants: vi.fn(),
}));

const job = (over = {}) => ({
  id: 'j1',
  job_id: 'j1',
  jobTitle: 'Backend Engineer',
  company: 'Acme',
  mode: 'remote',
  status: 'Live',
  postedDate: '2026-11-18',
  recruiter: { name: 'Asha Rao', email: 'asha@acme.com' },
  ...over,
});

describe('JobsTable Applications column', () => {
  it('shows a single clear count button with the right wording', () => {
    render(
      <JobsTable
        jobs={[
          job({ id: 'a', job_id: 'a', application: 1 }),
          job({ id: 'b', job_id: 'b', application: 12 }),
          job({ id: 'c', job_id: 'c', application: 0 }),
        ]}
      />
    );

    expect(screen.getByRole('button', { name: 'View 1 application' })).toHaveTextContent(/^Applications\s*1$/);
    expect(screen.getByRole('button', { name: 'View 12 applications' })).toHaveTextContent(/^Applications\s*12$/);
    expect(screen.getByRole('button', { name: 'View 0 applications' })).toHaveTextContent(/^Applications\s*0$/);
    expect(screen.queryByText(/apps$/)).not.toBeInTheDocument();
  });

  it('opens the applications popup for that job when clicked', () => {
    getAdminJobApplicants.mockResolvedValue({
      success: true,
      data: { data: { applicants: [], summary: { total: 0, selected: 0, rejected: 0, pending: 0 } } },
    });

    render(<JobsTable jobs={[job({ application: 3 })]} />);
    fireEvent.click(screen.getByRole('button', { name: 'View 3 applications' }));

    expect(getAdminJobApplicants).toHaveBeenCalledWith('j1');
  });
});
