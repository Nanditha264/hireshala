import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import JobsTable from '../../PostedJobs/components/JobsTable';
import InternshipTable from '../../PostedInternships/components/InternshipTable';
import UnderReview from '../UnderReview';
import { getAdminJobs } from '../../../../services/admin/admin-jobs';
import { getAdminInternships } from '../../../../services/admin/admin-internships';
import {
  DECIDED_STATUS_TABS,
  REVIEW_STATUS_TABS,
} from '../../../../components/admin/common/opportunityStatusTabs';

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

const tabNames = ['All', 'Under Review', 'Rejected', 'Approved / Live', 'Recheck', 'Expired', 'Closed', 'On Hold'];

const shownTabs = () =>
  tabNames.filter((name) =>
    screen.queryAllByRole('button').some((button) => button.textContent.startsWith(name))
  );

describe('status filter tabs', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('defines which tabs belong to which screen', () => {
    expect(DECIDED_STATUS_TABS).toEqual(['All', 'Approved / Live', 'Expired', 'Closed']);
    expect(REVIEW_STATUS_TABS).toEqual(['All', 'Under Review', 'Rejected', 'Recheck']);
  });

  it('Posted Jobs hides the review tabs by default', () => {
    render(<JobsTable jobs={[]} />);

    expect(shownTabs()).toEqual(['All', 'Approved / Live', 'Expired', 'Closed']);
  });

  it('Posted Internships hides the review tabs by default', () => {
    render(<InternshipTable internships={[]} />);

    expect(shownTabs()).toEqual(['All', 'Approved / Live', 'Expired', 'Closed']);
  });

  it('a table can be given the review tabs instead', () => {
    render(<JobsTable jobs={[]} statusTabs={REVIEW_STATUS_TABS} />);

    expect(shownTabs()).toEqual(['All', 'Under Review', 'Rejected', 'Recheck']);
  });

  it('the Under Review page shows only the review tabs for jobs and internships', async () => {
    getAdminJobs.mockResolvedValue({ success: true, data: { data: [] } });
    getAdminInternships.mockResolvedValue({
      success: true,
      data: { data: { internships: [], pagination: { totalPages: 1 } } },
    });

    render(<UnderReview />);
    await screen.findByText('No job posts found matching your search and filter criteria.');

    expect(shownTabs()).toEqual(['All', 'Under Review', 'Rejected', 'Recheck']);
  });
});
