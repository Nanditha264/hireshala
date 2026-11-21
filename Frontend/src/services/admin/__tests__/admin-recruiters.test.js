import { describe, it, expect, vi, beforeEach } from 'vitest';
import PrivateApi from '../../../utils/privateApi';
import {
  getAdminRecruiters,
  getAdminRecruiterById,
  updateAdminRecruiterStatus,
} from '../admin-recruiters';

vi.mock('../../../utils/privateApi', () => ({
  default: {
    get: vi.fn(),
    patch: vi.fn(),
  },
}));

describe('admin-recruiters service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('lists recruiters with the given page params', async () => {
    PrivateApi.get.mockResolvedValue({ data: { data: { recruiters: [] } } });

    const res = await getAdminRecruiters({ page: 2, limit: 100 });

    expect(PrivateApi.get).toHaveBeenCalledWith('/admin/recruiters', {
      params: { page: 2, limit: 100 },
      skipToast: true,
    });
    expect(res.success).toBe(true);
  });

  it('returns an error response when listing fails', async () => {
    PrivateApi.get.mockRejectedValue(new Error('Network Error'));

    const res = await getAdminRecruiters();

    expect(res.success).toBe(false);
  });

  it('fetches a single recruiter from the management endpoint', async () => {
    PrivateApi.get.mockResolvedValue({ data: { data: { industry: 'Software' } } });

    const res = await getAdminRecruiterById('rec1');

    expect(PrivateApi.get).toHaveBeenCalledWith('/admin/recruiter-management/rec1', {
      skipToast: true,
    });
    expect(res.success).toBe(true);
  });

  it('returns an error response when the detail request fails', async () => {
    PrivateApi.get.mockRejectedValue(new Error('Not found'));

    const res = await getAdminRecruiterById('missing');

    expect(res.success).toBe(false);
  });

  it('patches the recruiter status', async () => {
    PrivateApi.patch.mockResolvedValue({ data: { data: { accountStatus: 'approved' } } });

    const res = await updateAdminRecruiterStatus('rec1', 'approved');

    expect(PrivateApi.patch).toHaveBeenCalledWith(
      '/admin/recruiter-management/rec1/status',
      { status: 'approved' },
      { skipToast: true }
    );
    expect(res.success).toBe(true);
  });

  it('surfaces the backend message when the status update fails', async () => {
    PrivateApi.patch.mockRejectedValue({
      response: { data: { message: 'Invalid recruiter status' } },
    });

    const res = await updateAdminRecruiterStatus('rec1', 'bogus');

    expect(res.success).toBe(false);
    expect(res.message).toBe('Invalid recruiter status');
  });
});
