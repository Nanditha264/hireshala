import React, { useMemo } from 'react';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ViewInternshipModal({
  isOpen,
  onClose,
  internship,
  onStatusChange,
  onOpenApplications,
}) {
  // Normalize responsibilities: cleanly handle strings with \n, arrays, and bullet points
  const normalizedResponsibilities = useMemo(() => {
    if (!internship) return [];
    let rawItems = [];
    if (Array.isArray(internship.responsibilities)) {
      rawItems = internship.responsibilities.flatMap((r) =>
        typeof r === 'string' ? r.split(/\\n|\n/) : [r]
      );
    } else if (typeof internship.responsibilities === 'string') {
      rawItems = internship.responsibilities.split(/\\n|\n/);
    } else {
      rawItems = [
        'Draft social media content',
        'Track campaign performance',
        'Research audience and competitors',
      ];
    }
    return rawItems
      .map((item) => (typeof item === 'string' ? item.replace(/^[•\-\*]\s*/, '').trim() : item))
      .filter(Boolean);
  }, [internship]);

  if (!isOpen || !internship) return null;

  const title = internship.title || 'Internship Details';
  const uniqueId = internship.uniqueId || 'INT-101';
  const company = internship.company || 'Company';
  const postedDate = internship.postedDate || '28 Oct 2026';
  const recruiterName = internship.recruiterName || 'Recruiter';
  const isManaged = Boolean(
    internship.isManaged ||
    internship.isManagedRecruiter ||
    internship.recruiter?.isManaged ||
    (internship.recruiterID && String(internship.recruiterID).toUpperCase().includes('HSMR'))
  );
  const recruiterID = internship.recruiterID || internship.recruiter?.id || (isManaged ? 'HSMR01' : 'HSR01');
  const duration = internship.duration || '3 months';
  const location = internship.location || 'Remote';
  const mode = internship.mode || 'Remote';
  const stipend = internship.stipend || '₹8,000 / month';
  const openings = internship.openings ?? 3;
  const applicationEndDate = internship.applicationEndDate || '15 Nov 2026';
  const postType = internship.postType || 'Free';
  const status = internship.status || 'Under Review';
  const mobile = internship.mobile || '9876543210';
  const email = internship.email || 'contact@example.com';

  const activity = internship.activity || {
    totalApplications: 67,
    selected: 3,
    rejected: 24,
    pendingInterview: 17,
  };

  const about =
    internship.about ||
    'Support marketing campaigns, social media calendars and content performance analysis.';

  const whoCanApply =
    internship.whoCanApply ||
    'Students interested in digital marketing, communications or business.';

  const skills =
    internship.skills ||
    'Communication, social media knowledge, Excel basics.';

  const perks =
    internship.perks ||
    'Certificate and guided learning.';

  const additionalInfo =
    internship.additionalInfo ||
    'Work samples are welcome.';

  const handleUpdateStatus = (newStatus) => {
    if (onStatusChange) {
      onStatusChange(internship.id, newStatus);
    }
    toast.success(`Internship status changed to "${newStatus}"`);
  };

  const handleDeletePost = () => {
    if (window.confirm('Are you sure you want to delete this internship post?')) {
      if (onStatusChange) {
        onStatusChange(internship.id, 'Deleted');
      }
      toast.success('Internship post deleted');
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
    if (s === 'rejected') {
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

  // Post Type Badge Pill matching Screenshots 2 & 4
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
        {/* Modal Top Header matching Screenshots 2 & 4 */}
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
          {/* Top Banner: Current status & Post type matching Screenshots 2 & 4 */}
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

          {/* 12 Key Details Cards (3 columns x 4 rows) matching Screenshots 2 & 4 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Row 1 */}
            <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-2xs">
              <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                INTERNSHIP NAME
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
                DURATION
              </span>
              <span className="text-sm font-bold text-slate-800 block">
                {duration}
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
                STIPEND
              </span>
              <span className="text-sm font-bold text-slate-800 block">
                {stipend}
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

          {/* Section: Application overview (Shown when internship is Live) */}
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
                    onOpenApplications(internship);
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

        {/* Modal Footer Actions matching Screenshots 2 & 4 */}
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
