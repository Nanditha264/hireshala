import { describe, it, expect } from 'vitest';
import { ADMIN_MANAGEMENT_GROUPS } from '../../../../constants/adminNavigation';

const jobManagement = ADMIN_MANAGEMENT_GROUPS.find((group) => group.id === 'job-management');

describe('Job Management menu', () => {
  it('lists Total Vacancies, Posted Jobs, Posted Internships and Under Review in order', () => {
    expect(jobManagement.items.map((item) => item.name)).toEqual([
      'Total Vacancies',
      'Posted Jobs',
      'Posted Internships',
      'Under Review',
    ]);
  });

  it('points the Under Review entry at its own page', () => {
    const entry = jobManagement.items.find((item) => item.id === 'under_review');

    expect(entry.path).toBe('/admin/under-review');
    expect(entry.matchPaths).toContain('/admin/under-review');
  });

  it('gives every menu entry a unique id and path', () => {
    const items = ADMIN_MANAGEMENT_GROUPS.flatMap((group) => group.items);

    expect(new Set(items.map((item) => item.id)).size).toBe(items.length);
    expect(new Set(items.map((item) => item.path)).size).toBe(items.length);
  });
});
