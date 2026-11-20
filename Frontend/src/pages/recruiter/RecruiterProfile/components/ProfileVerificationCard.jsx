import { CheckCircle2, Clock, ArrowUpRight, AlertCircle } from "lucide-react";
import { ProfileCard, CardHeader } from "./ProfileSection";

const completionBadge = (completion) => {
  if (!completion) return { label: "Not available", className: "bg-slate-100 text-slate-600 border-slate-200" };
  if (completion.completed)
    return { label: "Completed", className: "bg-emerald-50 text-emerald-700 border-emerald-200" };
  return { label: "Action needed", className: "bg-amber-50 text-amber-700 border-amber-200" };
};

const StatusPill = ({ label, className }) => (
  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${className}`}>
    {label}
  </span>
);

const Checkpoint = ({ label, completion, onEdit }) => {
  const badge = completionBadge(completion);
  return (
    <div className="flex items-center justify-between gap-3 text-xs py-1">
      <div className="flex items-center gap-2 min-w-0">
        <span className="font-medium text-slate-700 truncate">{label}</span>
        {onEdit && !completion?.completed && (
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#005DF6] hover:underline cursor-pointer"
          >
            Complete <ArrowUpRight size={11} />
          </button>
        )}
      </div>
      <StatusPill label={badge.label} className={badge.className} />
    </div>
  );
};

const ProfileVerificationCard = ({
  recruiterCompletion,
  companyCompletion,
  accountStatusLabel,
  verificationLabel,
  canPostOpportunities,
  onEditRecruiter,
  onEditCompany,
}) => {
  const isComplete = Boolean(
    recruiterCompletion?.completed && companyCompletion?.completed
  );
  const verificationBadge = completionBadge(
    isComplete ? { completed: true } : null
  );
  const incomplete = [
    ...(recruiterCompletion?.incomplete || []).map((field) => `Profile: ${field}`),
    ...(companyCompletion?.incomplete || []).map((field) => `Company: ${field}`),
  ];

  return (
    <ProfileCard>
      <CardHeader
        icon={CheckCircle2}
        title="Profile Verification"
        subtitle="Account verification status"
        rightBadge={
          <StatusPill
            label={verificationLabel || accountStatusLabel || "Not available"}
            className={
              isComplete
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-amber-50 text-amber-700 border-amber-200"
            }
          />
        }
      />

      <div className="bg-[#FFFDF7] border border-[#FDE8B5] rounded-xl p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
              isComplete ? "bg-emerald-100" : "bg-amber-100"
            }`}
          >
            {isComplete ? (
              <CheckCircle2 size={13} className="text-emerald-700" />
            ) : (
              <Clock size={13} className="text-amber-700" />
            )}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 leading-snug">
              {isComplete
                ? "Your profiles are complete"
                : "Complete your profiles to post opportunities"}
            </h3>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              {canPostOpportunities
                ? "You can post jobs and internships. The Hireshala team reviews verification separately."
                : "Posting is enabled after both your recruiter profile and company profile are complete."}
            </p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-amber-100/80 flex flex-col gap-2.5">
          <Checkpoint
            label="Recruiter information"
            completion={recruiterCompletion}
            onEdit={onEditRecruiter}
          />
          <Checkpoint
            label="Company Information"
            completion={companyCompletion}
            onEdit={onEditCompany}
          />
          <div className="flex items-center justify-between text-xs py-1">
            <span className="font-medium text-slate-700">Verification review</span>
            <StatusPill
              label={verificationLabel || accountStatusLabel || "Not available"}
              className={verificationBadge.className}
            />
          </div>
        </div>

        {incomplete.length > 0 && (
          <div className="mt-4 pt-3 border-t border-amber-100/80 flex items-start gap-2">
            <AlertCircle size={13} className="text-amber-600 shrink-0 mt-0.5" />
            <p className="text-[11px] text-amber-800 leading-relaxed">
              Pending: {incomplete.join(", ")}.
            </p>
          </div>
        )}
      </div>

      <p className="mt-3 text-[11px] sm:text-xs text-slate-400 font-normal leading-normal">
        Review timing depends on the completeness of your details and supporting documentation.
      </p>
    </ProfileCard>
  );
};

export default ProfileVerificationCard;
