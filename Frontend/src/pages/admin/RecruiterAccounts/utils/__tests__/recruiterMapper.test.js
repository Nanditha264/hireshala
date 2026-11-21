import { describe, it, expect } from 'vitest';
import {
  mapBackendRecruiter,
  mapBackendRecruiters,
  mergeRecruiterDetails,
  toBackendRecruiterStatus,
  toUiRecruiterStatus,
} from '../recruiterMapper';

const row = (overrides = {}) => ({
  id: '64f0c0ffee0000000000abcd',
  recruiterName: 'Asha Rao',
  companyName: 'Acme Corp',
  joiningDate: '2026-11-18T10:00:00.000Z',
  companyEmail: 'hr@acme.com',
  personalEmail: 'asha@gmail.com',
  contactNumber: '9999999999',
  lastLogin: null,
  accountStatus: 'under_review',
  ...overrides,
});

describe('recruiter status mapping', () => {
  it('maps backend statuses to UI labels', () => {
    expect(toUiRecruiterStatus('under_review')).toBe('Pending Verification');
    expect(toUiRecruiterStatus('approved')).toBe('Verified');
    expect(toUiRecruiterStatus('rejected')).toBe('Rejected');
    expect(toUiRecruiterStatus('on_hold')).toBe('Pending Verification');
  });

  it('maps UI labels to backend statuses', () => {
    expect(toBackendRecruiterStatus('Verified')).toBe('approved');
    expect(toBackendRecruiterStatus('Rejected')).toBe('rejected');
    expect(toBackendRecruiterStatus('Pending Verification')).toBe('under_review');
  });

  it('returns null for labels the backend does not support', () => {
    expect(toBackendRecruiterStatus('Blacklist')).toBeNull();
    expect(toBackendRecruiterStatus('Incomplete profiles')).toBeNull();
  });

  it('ignores inherited object keys instead of treating them as statuses', () => {
    expect(toBackendRecruiterStatus('constructor')).toBeNull();
    expect(toBackendRecruiterStatus('__proto__')).toBeNull();
    expect(toUiRecruiterStatus('constructor')).toBe('Pending Verification');
    expect(toUiRecruiterStatus('toString')).toBe('Pending Verification');
  });
});

describe('mapBackendRecruiter', () => {
  it('maps list fields and derives display values', () => {
    const r = mapBackendRecruiter(row());
    expect(r).toMatchObject({
      id: '64f0c0ffee0000000000abcd',
      uniqueId: 'HSR-00ABCD',
      name: 'Asha Rao',
      company: 'Acme Corp',
      companyInitials: 'AC',
      email: 'hr@acme.com',
      mobile: '9999999999',
      status: 'Pending Verification',
      accountStatus: 'under_review',
      lastLogin: 'Never',
    });
    expect(r.accountCreationDate).toMatch(/^2026-11-1[789]$/);
  });

  it('falls back to the personal email when there is no company email', () => {
    expect(mapBackendRecruiter(row({ companyEmail: null })).email).toBe('asha@gmail.com');
  });

  it('never produces undefined text fields used by search and CSV export', () => {
    const r = mapBackendRecruiter(row());
    ['designation', 'location', 'companySize', 'website'].forEach((key) => {
      expect(r[key]).toBe('');
    });
  });

  it('returns an empty list for non-array input', () => {
    expect(mapBackendRecruiters(null)).toEqual([]);
  });
});

describe('mergeRecruiterDetails', () => {
  it('adds company details from the detail endpoint', () => {
    const merged = mergeRecruiterDetails(mapBackendRecruiter(row()), {
      industry: 'Software',
      companySize: '11–50 employees',
      website: 'https://acme.com',
      location: 'Pune, Maharashtra',
    });
    expect(merged).toMatchObject({
      industry: 'Software',
      companySize: '11–50 employees',
      website: 'https://acme.com',
      location: 'Pune, Maharashtra',
    });
  });

  it('keeps the row unchanged when there are no details', () => {
    const base = mapBackendRecruiter(row());
    expect(mergeRecruiterDetails(base, null)).toBe(base);
  });
});
