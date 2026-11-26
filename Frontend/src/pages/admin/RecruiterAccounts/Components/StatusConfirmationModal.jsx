import { useState } from 'react';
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
    needsReason: true,
    title: 'Reject Recruiter Account',
    subtitle: 'The recruiter profile is marked as rejected. They can fix their details and resubmit.',
    icon: XCircle,
    iconColor: 'text-rose-600',
    iconBg: 'bg-rose-50 border-rose-200',
    confirmBtn: 'bg-rose-600 hover:bg-rose-700 text-white',
    confirmText: 'Yes, Reject Account',
  },
  block: {
    needsReason: true,
    title: 'Block Recruiter Access',
    subtitle: 'The recruiter cannot log in and their live posts are hidden until you unblock them.',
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
  unblacklist: {
    title: 'Remove from Blacklist',
    subtitle: 'Login is restored and the posts that were hidden go live again.',
    icon: CheckCircle2,
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50 border-emerald-200',
    confirmBtn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
    confirmText: 'Yes, Remove from Blacklist',
  },
  blacklist: {
    needsReason: true,
    typeToConfirm: true,
    title: 'Blacklist Recruiter Account',
    subtitle: 'This recruiter will be permanently restricted and their live posts taken down.',
    icon: ShieldAlert,
    iconColor: 'text-purple-600',
    iconBg: 'bg-purple-50 border-purple-200',
    confirmBtn: 'bg-purple-700 hover:bg-purple-800 text-white',
    confirmText: 'Yes, Blacklist Account',
  },
  delete: {
    needsReason: true,
    typeToConfirm: true,
    title: 'Delete Recruiter Account',
    subtitle: 'The recruiter account is removed and can no longer log in. Candidates\' application history is kept.',
    icon: Trash2,
    iconColor: 'text-rose-600',
    iconBg: 'bg-rose-50 border-rose-200',
    confirmBtn: 'bg-rose-600 hover:bg-rose-700 text-white',
    confirmText: 'Yes, Delete Account',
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

const MIN_REASON_LENGTH = 3;

export default function StatusConfirmationModal(props) {
  const { isOpen, recruiter, actionType } = props;

  if (!isOpen || !recruiter) return null;

  // Remounted per action so the reason and the typed name always start empty.
  return (
    <ConfirmationDialog
      key={`${recruiter.id}-${actionType}`}
      {...props}
    />
  );
}

function ConfirmationDialog({
  onClose,
  onConfirm,
  actionType = 'approve',
  recruiter,
  targetStatus,
}) {
  const [reason, setReason] = useState('');
  const [typedName, setTypedName] = useState('');

  const config = ACTION_CONFIG[actionType] || ACTION_CONFIG.approve;
  const IconComponent = config.icon;

  const companyName = (recruiter.company || '').trim();
  const needsTypedName = Boolean(config.typeToConfirm && companyName);
  const reasonOk = !config.needsReason || reason.trim().length >= MIN_REASON_LENGTH;
  const nameOk = !needsTypedName || typedName.trim().toLowerCase() === companyName.toLowerCase();
  const canConfirm = reasonOk && nameOk;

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

          {config.needsReason && (
            <div className="mb-4">
              <label htmlFor="action-reason" className="block text-xs font-medium text-slate-700 mb-1.5">
                Reason <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="action-reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={3}
                maxLength={300}
                placeholder="Explain why. The recruiter will see this."
                className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-[#005DF6] resize-none"
              />
            </div>
          )}

          {needsTypedName && (
            <div className="mb-4">
              <label htmlFor="action-company" className="block text-xs font-medium text-slate-700 mb-1.5">
                Type <span className="font-semibold">{companyName}</span> to confirm
              </label>
              <input
                id="action-company"
                value={typedName}
                onChange={(e) => setTypedName(e.target.value)}
                className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 outline-none focus:border-[#005DF6]"
              />
            </div>
          )}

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
              disabled={!canConfirm}
              onClick={() => {
                onConfirm(reason.trim());
                onClose();
              }}
              className={`px-4 py-2 text-xs font-medium rounded-xl shadow-xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${config.confirmBtn}`}
            >
              {config.confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
