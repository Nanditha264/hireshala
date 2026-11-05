import { CheckCircle2, Clock } from "lucide-react";
import { ProfileCard, CardHeader } from "./ProfileSection";

const ProfileVerificationCard = () => {
  return (
    <ProfileCard>
      <CardHeader
        icon={CheckCircle2}
        title="Profile Verification"
        subtitle="Account verification status"
        rightBadge={
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700 border border-amber-200">
            Under Review
          </span>
        }
      />

      {/* Review Box */}
      <div className="bg-[#FFFDF7] border border-[#FDE8B5] rounded-xl p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center shrink-0 mt-0.5">
            <Clock size={13} className="text-amber-700" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 leading-snug">
              Your profile is under review
            </h3>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              The Hireshala team reviews recruiter details before enabling full hiring features.
            </p>
          </div>
        </div>

        {/* Verification Checkpoints */}
        <div className="mt-4 pt-4 border-t border-amber-100/80 flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-xs py-1">
            <span className="font-medium text-slate-700">Recruiter information</span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
              Submitted
            </span>
          </div>

          <div className="flex items-center justify-between text-xs py-1">
            <span className="font-medium text-slate-700">Company Information</span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
              Submitted
            </span>
          </div>

          <div className="flex items-center justify-between text-xs py-1">
            <span className="font-medium text-slate-700">Verification review</span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700 border border-amber-200">
              Under Review
            </span>
          </div>
        </div>
      </div>

      <p className="mt-3 text-[11px] sm:text-xs text-slate-400 font-normal leading-normal">
        Review timing depends on the completeness of your details and supporting documentation.
      </p>
    </ProfileCard>
  );
};

export default ProfileVerificationCard;
