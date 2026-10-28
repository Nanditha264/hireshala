import React, { useMemo } from 'react';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ViewJobModal({
  isOpen,
  onClose,
  job,
  onStatusChange,
  onOpenApplications,
}) {
  // Normalize responsibilities: cleanly handle strings with \n, arrays, and bullet points
  const normalizedResponsibilities = useMemo(() => {
    if (!job) return [];
    let rawItems = [];
    if (Array.isArray(job.responsibilities)) {
      rawItems = job.responsibilities.flatMap((r) =>
        typeof r === 'string' ? r.split(/\\n|\n/) : [r]
      );
    } else if (typeof job.responsibilities === 'string') {
      rawItems = job.responsibilities.split(/\\n|\n/);
    } else if (job.description) {
      rawItems = [
        job.description,
        'Collaborate with cross-functional engineering teams to architect scalable solutions.',
        'Participate in agile development, sprint planning, and thorough peer code reviews.',
        'Troubleshoot, debug, and optimize application throughput and responsiveness.',
      ];
    } else {
      rawItems = [
        'Design, build, and maintain efficient, reusable, and reliable code.',
        'Collaborate with product managers and designers to implement innovative features.',
        'Ensure the best possible performance, quality, and responsiveness of applications.',
      ];
    }
    return rawItems
      .map((item) => (typeof item === 'string' ? item.replace(/^[•\-\*]\s*/, '').trim() : item))
      .filter(Boolean);
  }, [job]);

  if (!isOpen || !job) return null;

  const title = job.jobTitle || job.title || 'Job Details';
  const uniqueId = job.uniqueId || (job.job_id ? `JOB-${job.job_id}` : 'JOB-101');
  const company = job.company || 'Company';
  const postedDate = job.postedDate || '28 Oct 2026';
  const recruiterName = job.recruiter?.name || job.recruiterName || 'Recruiter';
  const isManaged = Boolean(
    job.isManaged ||
    job.isManagedRecruiter ||
    job.recruiter?.isManaged ||
    (job.recruiterRole && job.recruiterRole.toLowerCase().includes('managed')) ||
    (job.recruiter?.role && job.recruiter?.role.toLowerCase().includes('managed')) ||
    (job.recruiterID && String(job.recruiterID).toUpperCase().includes('HSMR')) ||
    (job.recruiter?.id && String(job.recruiter?.id).toUpperCase().includes('HSMR'))
  );
  const recruiterID = job.recruiterID || job.recruiter?.id || (isManaged ? 'HSMR01' : 'HSR01');
  const experience = job.experience || '1-3 Years';
  const location = job.location || 'Remote';
  const mode = job.mode ? (job.mode.charAt(0).toUpperCase() + job.mode.slice(1)) : 'Remote';
  const packageVal = job.package || job.salary || '12 LPA';
  const openings = job.openings ?? (job.numberOfOpenings || 4);
  const applicationEndDate = job.deadline || job.applicationEndDate || '15 Nov 2026';
  const postType = job.postType || 'Paid';
  const rawStatus = (job.status || 'Under Review');
  const status = rawStatus === 'Pending' ? 'Under Review' : rawStatus;
  const mobile = job.recruiter?.phone || job.mobile || '+91 98765 43210';
  const email = job.recruiter?.email || job.email || 'recruiter@company.example';

  const activity = job.activity || {
    totalApplications: job.application || 58,
    selected: 5,
    rejected: 22,
    pendingInterview: 12,
  };

  const about =
    job.description ||
    job.about ||
    'Drive end-to-end design, implementation, and enhancement of scalable production systems and client-facing platforms.';

  const whoCanApply =
    job.whoCanApply ||
    'Graduates or experienced professionals with strong computer science foundations and relevant technical expertise.';

  const skills = Array.isArray(job.skillsRequired)
    ? job.skillsRequired.join(', ')
    : (job.skills || 'React, Node.js, SQL, Problem Solving, System Design');

  const perks =
    job.perks ||
    'Health insurance coverage, flexible work hours, annual performance bonus, and learning allowance.';

  const additionalInfo =
    job.additionalInfo ||
    'Candidates are encouraged to link their GitHub, portfolio, or past live projects.';

  const handleUpdateStatus = (newStatus) => {
    if (onStatusChange) {
      onStatusChange(job.job_id || job.id, newStatus);
    }
    toast.success(`Job status changed to "${newStatus}"`);
  };

  const handleDeletePost = () => {
    if (window.confirm('Are you sure you want to delete this job post?')) {
      if (onStatusChange) {
        onStatusChange(job.job_id || job.id, 'Deleted');
      }
      toast.success('Job post deleted');
      onClose();
    }
  };

  // Status Badge Pill matching Screenshots 2 & 4
  const getStatusBadge = (st) => {
    const s = st?.toLowerCase();
    if (s === 'live' || s === 'approved') {
      return (
        <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-[#DCFCE7] text-[#166534]">
          Live
        </span>
      );
    }
    if (s === 'rejected' || s === 'delete') {
      return (
        <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-[#FEE2E2] text-[#991B1B]">
          Rejected
        </span>
      );
    }
    if (s === 'on hold') {
      return (
        <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
          On Hold
        </span>
      );
    }
    return (
      <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-[#FEF3C7] text-[#92400E]">
        {st || 'Under Review'}
      </span>
    );
  };

  // Post Type Badge Pill
  const getPostTypeBadge = (type) => {
    if (type?.toLowerCase() === 'paid') {
      return (
        <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-[#F3E8FF] text-[#7E22CE]">
          Paid
        </span>
      );
    }
    return (
      <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-[#DBEAFE] text-[#1D4ED8]">
        {type || 'Free'}
      </span>
    );
  };

  const isLive = status?.toLowerCase() === 'live' || status?.toLowerCase() === 'approved';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-xs font-['Inter',sans-serif] animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-150">
        {/* Modal Top Header */}
        <div className="shrink-0 p-4 sm:p-5 border-b border-slate-100 flex items-start justify-between gap-3 bg-white z-10">
          <div>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">
              {title}
            </h3>
            <p className="text-xs text-slate-400 font-normal mt-0.5">
              {uniqueId} · {company} · Posted {postedDate}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
            title="Close"
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 text-xs text-slate-600">
          {/* Top Banner: Current status & Post type */}
          <div className="bg-[#EFF6FF] border border-[#BFDBFE]/70 rounded-xl px-4 py-3 flex flex-wrap items-center gap-6 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <span className="text-slate-600 font-normal">Current status:</span>
              {getStatusBadge(status)}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-600 font-normal">Post type:</span>
              {getPostTypeBadge(postType)}
            </div>
          </div>

          {/* 10 Key Details Cards (3 columns) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Row 1 */}
            <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-2xs">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                JOB TITLE
              </span>
              <span className="text-sm font-bold text-slate-800 block">
                {title}
              </span>
            </div>
            <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-2xs">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                COMPANY NAME
              </span>
              <span className="text-sm font-bold text-slate-800 block">
                {company}
              </span>
            </div>
            <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-2xs">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                RECRUITER NAME
              </span>
              <span className="text-sm font-bold text-slate-800 block">
                {recruiterName}
              </span>
            </div>

            {/* Row 2 */}
            <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-2xs">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                EXPERIENCE
              </span>
              <span className="text-sm font-bold text-slate-800 block">
                {experience}
              </span>
            </div>
            <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-2xs">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                LOCATION
              </span>
              <span className="text-sm font-bold text-slate-800 block">
                {location}
              </span>
            </div>
            <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-2xs">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                WORK MODE
              </span>
              <span className="text-sm font-bold text-slate-800 block">
                {mode}
              </span>
            </div>

            {/* Row 3 */}
            <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-2xs">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                PACKAGE
              </span>
              <span className="text-sm font-bold text-slate-800 block">
                {packageVal}
              </span>
            </div>
            <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-2xs">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                NUMBER OF OPENINGS
              </span>
              <span className="text-sm font-bold text-slate-800 block">
                {openings}
              </span>
            </div>
            <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-2xs">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                DATE POSTED
              </span>
              <span className="text-sm font-bold text-slate-800 block">
                {postedDate}
              </span>
            </div>

            {/* Row 4 */}
            <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-2xs">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                APPLICATION END DATE
              </span>
              <span className="text-sm font-bold text-slate-800 block">
                {applicationEndDate}
              </span>
            </div>
          </div>

          {/* Section: About the role */}
          <div className="space-y-1 pt-1">
            <h4 className="text-sm font-bold text-slate-900 tracking-tight">
              About the role
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              {about}
            </p>
          </div>

          {/* Section: Roles and responsibilities */}
          <div className="space-y-1.5">
            <h4 className="text-sm font-bold text-slate-900 tracking-tight">
              Roles and responsibilities
            </h4>
            <div className="space-y-1 font-normal text-xs text-slate-600">
              {normalizedResponsibilities.map((r, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-slate-400 leading-tight">•</span>
                  <span>{r}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Who can apply */}
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900 tracking-tight">
              Who can apply
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              {whoCanApply}
            </p>
          </div>

          {/* Section: Requirements and skills */}
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900 tracking-tight">
              Requirements and skills
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              {skills}
            </p>
          </div>

          {/* Section: Perks and benefits */}
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900 tracking-tight">
              Perks and benefits
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              {perks}
            </p>
          </div>

          {/* Section: Additional information */}
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900 tracking-tight">
              Additional information
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              {additionalInfo}
            </p>
          </div>

          {/* Section: Recruiter contact */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-slate-900 tracking-tight">
              Recruiter contact
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-0.5">
                  RECRUITER ID
                </span>
                <span className="text-xs font-bold text-slate-800 block font-mono">
                  {recruiterID}
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-0.5">
                  MOBILE NO.
                </span>
                <span className="text-xs font-bold text-slate-800 block">
                  {mobile}
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-0.5">
                  EMAIL ID
                </span>
                <span className="text-xs font-bold text-slate-800 block">
                  {email}
                </span>
              </div>
            </div>
          </div>

          {/* Section: Application overview (Shown when job is Live) */}
          {isLive && (
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <h4 className="text-sm font-bold text-slate-900 tracking-tight">
                Application overview
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 sm:p-4 shadow-2xs">
                  <span className="text-xs text-slate-500 font-medium block mb-1">
                    Total applications
                  </span>
                  <div className="text-xl sm:text-2xl font-medium text-slate-900">
                    {activity.totalApplications ?? 0}
                  </div>
                </div>
                <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 sm:p-4 shadow-2xs">
                  <span className="text-xs text-slate-500 font-medium block mb-1">
                    Selected
                  </span>
                  <div className="text-xl sm:text-2xl font-medium text-slate-900">
                    {activity.selected ?? 0}
                  </div>
                </div>
                <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 sm:p-4 shadow-2xs">
                  <span className="text-xs text-slate-500 font-medium block mb-1">
                    Rejected
                  </span>
                  <div className="text-xl sm:text-2xl font-medium text-slate-900">
                    {activity.rejected ?? 0}
                  </div>
                </div>
                <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 sm:p-4 shadow-2xs">
                  <span className="text-xs text-slate-500 font-medium block mb-1">
                    Pending interview
                  </span>
                  <div className="text-xl sm:text-2xl font-medium text-slate-900">
                    {activity.pendingInterview ?? 0}
                  </div>
                </div>
              </div>

              {/* View all applications button */}
              <button
                type="button"
                onClick={() => {
                  if (onOpenApplications) {
                    onOpenApplications(job);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-semibold rounded-lg shadow-xs transition-colors cursor-pointer"
              >
                <span>View all applications</span>
                <span>→</span>
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="shrink-0 p-4 sm:p-5 border-t border-slate-100 bg-white flex flex-wrap items-center justify-between gap-3 z-10">
          {/* Left Buttons: Approve / Live (only if not already live), Reject, Recheck */}
          <div className="flex items-center gap-2.5">
            {!isLive && (
              <button
                type="button"
                onClick={() => handleUpdateStatus('Live')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold shadow-2xs transition-all cursor-pointer"
              >
                <span>✓ Approve / Live</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => handleUpdateStatus('Rejected')}
              className="px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold shadow-2xs transition-all cursor-pointer"
            >
              Reject
            </button>
            <button
              type="button"
              onClick={() => handleUpdateStatus('Recheck')}
              className="px-4 py-2 rounded-lg bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E] border border-amber-200 text-xs font-semibold shadow-2xs transition-all cursor-pointer"
            >
              Recheck / Need improvement
            </button>
          </div>

          {/* Right Buttons: On hold, Delete post */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleUpdateStatus('On Hold')}
              className="px-4 py-2 rounded-lg bg-[#E2E8F0] hover:bg-slate-300 text-slate-700 text-xs font-semibold transition-all cursor-pointer"
            >
              On hold
            </button>
            <button
              type="button"
              onClick={handleDeletePost}
              className="px-4 py-2 rounded-lg bg-[#E2E8F0] hover:bg-rose-100 hover:text-rose-700 text-slate-700 text-xs font-semibold transition-all cursor-pointer"
            >
              Delete post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
