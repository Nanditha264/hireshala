import React from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';

const ACTION_CONFIG = {
  approve: {
    title: 'Approve & Verify Recruiter',
    subtitle: 'This will verify the recruiter profile and grant full hiring access.',
    icon: CheckCircle2,
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50 border-emerald-200',
    confirmBtn: 'bg-[#005DF6] hover:bg-blue-700 text-white',
    confirmText: 'Yes, Approve & Verify',
  },
  reject: {
    title: 'Reject Recruiter Account',
    subtitle: 'The recruiter profile will be marked as rejected and access restricted.',
    icon: XCircle,
    iconColor: 'text-rose-600',
    iconBg: 'bg-rose-50 border-rose-200',
    confirmBtn: 'bg-rose-600 hover:bg-rose-700 text-white',
    confirmText: 'Yes, Reject Account',
  },
  block: {
    title: 'Block Recruiter Access',
    subtitle: 'The recruiter will be blocked from logging in until unblocked by an admin.',
    icon: AlertTriangle,
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-50 border-amber-200',
    confirmBtn: 'bg-amber-600 hover:bg-amber-700 text-white',
    confirmText: 'Yes, Block Access',
  },
  unblock: {
    title: 'Unblock Recruiter Access',
    subtitle: 'Account login and portal access will be restored for this recruiter.',
    icon: CheckCircle2,
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50 border-emerald-200',
    confirmBtn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    confirmText: 'Yes, Unblock Access',
  },
  blacklist: {
    title: 'Blacklist Recruiter Account',
    subtitle: 'This recruiter and company will be permanently blacklisted and blocked.',
    icon: ShieldAlert,
    iconColor: 'text-purple-600',
    iconBg: 'bg-purple-50 border-purple-200',
    confirmBtn: 'bg-purple-700 hover:bg-purple-800 text-white',
    confirmText: 'Yes, Blacklist Account',
  },
  delete: {
    title: 'Delete Recruiter Account',
    subtitle: 'This will permanently remove the recruiter account. This action cannot be undone.',
    icon: Trash2,
    iconColor: 'text-rose-600',
    iconBg: 'bg-rose-50 border-rose-200',
    confirmBtn: 'bg-rose-600 hover:bg-rose-700 text-white',
    confirmText: 'Yes, Delete Permanently',
  },
  reapprove: {
    title: 'Re-Approve Recruiter Account',
    subtitle: 'This will re-approve and verify the recruiter profile, granting full hiring access.',
    icon: CheckCircle2,
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50 border-emerald-200',
    confirmBtn: 'bg-[#005DF6] hover:bg-blue-700 text-white',
    confirmText: 'Yes, Re-Approve Account',
  },
  markPending: {
    title: 'Mark Account as Pending',
    subtitle: 'This will set the recruiter status back to Pending Verification.',
    icon: AlertTriangle,
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-50 border-amber-200',
    confirmBtn: 'bg-amber-600 hover:bg-amber-700 text-white',
    confirmText: 'Yes, Mark as Pending',
  },
  statusChange: {
    title: 'Confirm Status Change',
    subtitle: 'Are you sure you want to update this recruiter account status?',
    icon: AlertTriangle,
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-50 border-blue-200',
    confirmBtn: 'bg-[#005DF6] hover:bg-blue-700 text-white',
    confirmText: 'Yes, Update Status',
  },
};

export default function StatusConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  actionType = 'approve',
  recruiter,
  targetStatus,
}) {
  if (!isOpen || !recruiter) return null;

  const config = ACTION_CONFIG[actionType] || ACTION_CONFIG.approve;
  const IconComponent = config.icon;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs font-['Inter',sans-serif]">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="p-6">
          {/* Icon Header */}
          <div className="flex items-start gap-3.5 mb-4">
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center border shrink-0 ${config.iconBg} ${config.iconColor}`}
            >
              <IconComponent size={22} strokeWidth={2.2} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 leading-tight">
                {config.title}
              </h3>
              <p className="text-xs text-slate-500 font-normal mt-1 leading-relaxed">
                {config.subtitle}
              </p>
            </div>
          </div>

          {/* Account Detail Box */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 space-y-2 mb-5 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-normal">Company:</span>
              <span className="font-semibold text-slate-900">{recruiter.company}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-normal">Recruiter:</span>
              <span className="font-medium text-slate-800">{recruiter.name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-normal">Unique ID:</span>
              <span className="font-semibold text-[#005DF6]">{recruiter.uniqueId}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 font-normal">Current Status:</span>
              <span className="font-medium text-slate-700">{recruiter.status}</span>
            </div>
            {targetStatus && (
              <div className="flex justify-between items-center pt-1.5 border-t border-slate-200/60">
                <span className="text-slate-500 font-medium">New Status:</span>
                <span className="font-bold text-[#005DF6]">{targetStatus}</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className={`px-4 py-2 text-xs font-medium rounded-xl shadow-xs transition-colors cursor-pointer ${config.confirmBtn}`}
            >
              {config.confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
