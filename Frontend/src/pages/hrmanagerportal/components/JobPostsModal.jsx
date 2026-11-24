import { useState, useEffect } from 'react';
import { X, ExternalLink, Building2, Loader2 } from 'lucide-react';
import companyLogo from '../../../assets/images/company_logo.svg';
import { getHrJobPosts } from '../../../services/admin/managerManagementService';

export default function JobPostsModal({ isOpen = true, onClose, hr }) {
  const [jobPosts, setJobPosts] = useState(hr?.jobPosts || []);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadPosts() {
      if (!hr) return;
      if (Array.isArray(hr.jobPosts) && hr.jobPosts.length > 0) {
        setJobPosts(hr.jobPosts);
        return;
      }

      try {
        setIsLoading(true);
        const posts = await getHrJobPosts(hr.id || hr.hrId || hr._id);
        if (isMounted && Array.isArray(posts)) {
          setJobPosts(posts);
        }
      } catch (err) {
        console.warn('Could not fetch HR opportunities:', err?.message);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    void loadPosts();

    return () => {
      isMounted = false;
    };
  }, [hr]);

  const renderTableContent = () => {
    if (isLoading) {
      return (
        <tr>
          <td colSpan={10} className="py-10 text-center text-slate-400">
            <div className="flex items-center justify-center gap-2">
              <Loader2 size={16} className="animate-spin text-blue-600" />
              <span>Loading real-time opportunities...</span>
            </div>
          </td>
        </tr>
      );
    }

    if (jobPosts.length === 0) {
      return (
        <tr>
          <td colSpan={10} className="py-8 text-center text-slate-400">
            <Building2 size={24} className="mx-auto mb-1.5 text-slate-300" />
            No opportunities posted by this HR account yet.
          </td>
        </tr>
      );
    }

    return jobPosts.map((job) => (
      <tr key={job.id} className="hover:bg-slate-50/50 transition-colors">
        <td className="py-3 px-4 font-semibold text-slate-900 whitespace-nowrap">
          {job.title}
        </td>
        <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
          <div className="flex items-center gap-2">
            <img
              src={companyLogo}
              alt={job.company}
              className="w-5 h-5 rounded object-contain shadow-2xs"
            />
            <span>{job.company}</span>
          </div>
        </td>
        <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
          {job.type}
        </td>
        <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
          {job.location}
        </td>
        <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
          {job.mode}
        </td>
        <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
          {job.datePosted}
        </td>
        <td className="py-3 px-4 font-bold text-slate-900 whitespace-nowrap">
          {job.applications}
        </td>
        <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
          {job.interviews}
        </td>
        <td className="py-3 px-4 whitespace-nowrap">
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium ${
              job.status === 'Active'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-slate-100 text-slate-600 border border-slate-200'
            }`}
          >
            {job.status}
          </span>
        </td>
        <td className="py-3 px-4 whitespace-nowrap">
          <a
            href={job.link || '#'}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#003996] hover:text-blue-700 hover:underline"
          >
            View post
            <ExternalLink size={12} />
          </a>
        </td>
      </tr>
    ));
  };

  if (!isOpen || !hr) return null;

  const totalPosts = jobPosts.length;
  const totalApplications = jobPosts.reduce((acc, j) => acc + (j.applications || 0), 0);
  const totalInterviews = jobPosts.reduce((acc, j) => acc + (j.interviews || 0), 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs font-['Inter',sans-serif]">
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-5 pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">
              Job Posts — {hr.name}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {hr.hrId} · Opportunities posted by this HR account
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {/* Top 3 Stat Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4">
              <p className="text-xs text-slate-500 font-medium">Total job posts</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{totalPosts}</p>
            </div>
            <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4">
              <p className="text-xs text-slate-500 font-medium">Applications</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{totalApplications}</p>
            </div>
            <div className="bg-slate-50/70 border border-slate-200/80 rounded-xl p-4">
              <p className="text-xs text-slate-500 font-medium">Interviews</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{totalInterviews}</p>
            </div>
          </div>

          {/* Table */}
          <div className="border border-slate-200/80 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-200/80 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    <th className="py-3 px-4">Job Title</th>
                    <th className="py-3 px-4">Company</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Location</th>
                    <th className="py-3 px-4">Mode</th>
                    <th className="py-3 px-4">Date Posted</th>
                    <th className="py-3 px-4">Applications</th>
                    <th className="py-3 px-4">Interviews</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Job Post</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {renderTableContent()}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end px-6 py-3.5 border-t border-slate-100 bg-slate-50/50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
