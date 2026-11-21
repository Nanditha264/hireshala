import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import JobsTable from '../components/JobsTable';

const job = {
  id: 'j1',
  job_id: 'j1',
  jobTitle: 'Backend Engineer',
  company: 'Acme',
  mode: 'remote',
  status: 'Under Review',
  postedDate: '2026-11-18',
  recruiter: { name: 'Asha Rao', email: 'asha@acme.com' },
};

describe('JobsTable data source', () => {
  it('shows a loading message while jobs are being fetched', () => {
    render(<JobsTable jobs={[]} isLoading />);

    expect(screen.getByText('Loading job posts...')).toBeTruthy();
  });

  it('shows the empty state instead of mock jobs when there are no jobs', () => {
    render(<JobsTable jobs={[]} />);

    expect(
      screen.getByText('No job posts found matching your search and filter criteria.')
    ).toBeTruthy();
    expect(screen.queryByText('Senior ML Engineer')).toBeNull();
  });

  it('renders the jobs it is given', () => {
    render(<JobsTable jobs={[job]} />);

    expect(screen.getByText('Backend Engineer')).toBeTruthy();
    expect(screen.getByText('Asha Rao')).toBeTruthy();
  });

  it('defaults to an empty list when no jobs prop is passed', () => {
    render(<JobsTable />);

    expect(
      screen.getByText('No job posts found matching your search and filter criteria.')
    ).toBeTruthy();
  });
});
