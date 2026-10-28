import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import StatusConfirmationModal from './StatusConfirmationModal';

export default function ViewRecruiterModal({
  recruiter,
  isOpen,
  onClose,
  onUpdateStatus,
  onDelete,
  onRequestConfirmation,
}) {
  const [localConfirmation, setLocalConfirmation] = useState({
    isOpen: false,
    actionType: 'approve',
    targetStatus: '',
    onConfirm: () => {},
  });

  if (!isOpen || !recruiter) return null;

  const infoFields = [
    { label: 'Company Name', value: recruiter.company },
    { label: 'Recruiter Name', value: recruiter.name },
    { label: 'Unique ID', value: recruiter.uniqueId },
    { label: 'Recruiter Designation', value: recruiter.designation },
    { label: 'Email ID', value: recruiter.email },
    { label: 'Mobile No.', value: recruiter.mobile },
    { label: 'Location', value: recruiter.location },
    { label: 'Company Website', value: recruiter.website || '—' },
    { label: 'Company Size', value: recruiter.companySize },
    { label: 'Headquarters', value: recruiter.headquarters },
    { label: 'Account Creation Date', value: recruiter.accountCreationDate },
    { label: 'Account Status', value: recruiter.status },
    { label: 'Last Login', value: recruiter.lastLogin },
    { label: 'Profile Complete', value: recruiter.profileComplete || 'Yes' },
    { label: 'First Job Submitted', value: recruiter.firstJobSubmitted || 'Yes' },
    { label: 'Access Status', value: recruiter.accessStatus || 'Not blocked' },
    ...(recruiter.idProofType
      ? [
          { label: 'ID Proof Type', value: recruiter.idProofType },
          { label: 'ID Number', value: recruiter.idNumber || 'Review required' },
        ]
      : []),
    ...(recruiter.cinNumber
      ? [{ label: 'CIN Number', value: recruiter.cinNumber }]
      : []),
    ...(recruiter.registrationNumber
      ? [{ label: 'Registration No.', value: recruiter.registrationNumber }]
      : []),
  ];

  const triggerConfirmation = (actionType, onConfirm, targetStatus = '') => {
    if (onRequestConfirmation) {
      onRequestConfirmation({
        actionType,
        recruiter,
        targetStatus,
        onConfirm,
      });
    } else {
      setLocalConfirmation({
        isOpen: true,
        actionType,
        targetStatus,
        onConfirm,
      });
    }
  };

  const isBlocked = recruiter.accessStatus === 'Blocked' || recruiter.status === 'Blacklist';

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]">
        <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
          {/* Header */}
          <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{recruiter.company}</h2>
              <p className="text-xs text-slate-500 mt-1">
                {recruiter.name} · {recruiter.uniqueId} · {recruiter.status}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
            {/* 3-Column Info Tiles Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {infoFields.map((field) => (
                <div
                  key={field.label}
                  className="bg-white border border-slate-200/80 rounded-xl px-4 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
                >
                  <p className="text-[11px] font-medium text-slate-400">{field.label}</p>
                  <p className="text-xs font-semibold text-slate-900 mt-0.5 truncate" title={field.value}>
                    {field.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Company Overview */}
            <div>
              <h4 className="text-xs font-semibold text-slate-900 mb-2">Company overview</h4>
              <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-3 text-xs text-slate-700 leading-relaxed">
                {recruiter.overview ||
                  `${recruiter.company} provides business operations, staffing and technology services to growing companies.`}
              </div>
            </div>

            {/* Admin Review Notes */}
            <div>
              <h4 className="text-xs font-semibold text-slate-900 mb-2">Admin review notes</h4>
              <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-3 text-xs text-slate-700 leading-relaxed">
                {recruiter.adminNotes ||
                  'First job submitted and awaiting admin review before it can go live.'}
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5 font-normal">
                Approval should only be available once all required details and the first job submission have been reviewed.
              </p>
            </div>
          </div>

          {/* Footer Actions with Confirmation Required */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-white border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-2">
              {/* Approve & Verify Button */}
              <button
                type="button"
                onClick={() =>
                  triggerConfirmation('approve', () => {
                    onUpdateStatus?.(recruiter.id, 'Verified', 'Not blocked');
                  }, 'Verified')
                }
                className="inline-flex items-center gap-1.5 bg-[#005DF6] hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-xl text-xs shadow-sm transition-colors cursor-pointer"
              >
                <Check size={14} strokeWidth={2.5} />
                Approve & Verify
              </button>

              {/* Reject Button */}
              <button
                type="button"
                onClick={() =>
                  triggerConfirmation('reject', () => {
                    onUpdateStatus?.(recruiter.id, 'Rejected');
                  }, 'Rejected')
                }
                className="border border-rose-300 text-rose-600 hover:bg-rose-50 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer"
              >
                Reject
              </button>

              {/* Edit Profile Button */}
              <button
                type="button"
                onClick={() => alert(`Edit profile for ${recruiter.name} (${recruiter.company})`)}
                className="border border-slate-300 text-slate-700 hover:bg-slate-50 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer"
              >
                Edit Profile
              </button>

              {/* Block / Unblock Access Button */}
              <button
                type="button"
                onClick={() =>
                  triggerConfirmation(isBlocked ? 'unblock' : 'block', () => {
                    onUpdateStatus?.(
                      recruiter.id,
                      recruiter.status === 'Blacklist' && isBlocked ? 'Verified' : recruiter.status,
                      isBlocked ? 'Not blocked' : 'Blocked'
                    );
                  }, isBlocked ? 'Not blocked' : 'Blocked')
                }
                className="border border-amber-300 text-amber-700 hover:bg-amber-50 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer"
              >
                {isBlocked ? 'Unblock Access' : 'Block Access'}
              </button>

              {/* Blacklist Button */}
              <button
                type="button"
                onClick={() =>
                  triggerConfirmation('blacklist', () => {
                    onUpdateStatus?.(recruiter.id, 'Blacklist', 'Blocked');
                  }, 'Blacklist')
                }
                className="border border-purple-300 text-purple-700 hover:bg-purple-50 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer"
              >
                Blacklist
              </button>

              {/* Delete Button */}
              <button
                type="button"
                onClick={() =>
                  triggerConfirmation('delete', () => {
                    onDelete?.(recruiter.id);
                    onClose();
                  })
                }
                className="border border-rose-300 text-rose-600 hover:bg-rose-50 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer"
              >
                Delete
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="border border-slate-300 text-slate-700 hover:bg-slate-50 px-5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {/* Local Confirmation Modal Fallback */}
      {!onRequestConfirmation && (
        <StatusConfirmationModal
          isOpen={localConfirmation.isOpen}
          onClose={() => setLocalConfirmation((prev) => ({ ...prev, isOpen: false }))}
          onConfirm={localConfirmation.onConfirm}
          actionType={localConfirmation.actionType}
          recruiter={recruiter}
          targetStatus={localConfirmation.targetStatus}
        />
      )}
    </>
  );
}
