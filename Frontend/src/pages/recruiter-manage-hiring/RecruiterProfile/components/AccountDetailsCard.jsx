import { UserCheck } from "lucide-react";
import { ProfileCard, CardHeader } from "./ProfileSection";

const AccountDetailsCard = ({ data }) => {
  const loginEmail =
    data?.personalEmailId ||
    data?.companyEmailId ||
    "Not provided";

  return (
    <ProfileCard>
      <CardHeader
        icon={UserCheck}
        title="Account Details"
        subtitle="Your Hireshala account"
      />

      <div className="flex flex-col gap-4">
        {/* Account Type */}
        <div>
          <p className="text-[11px] sm:text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">
            Account Type
          </p>
          <p className="text-sm font-medium leading-5 text-slate-800">
            Recruiter
          </p>
        </div>

        {/* Login Email */}
        <div>
          <p className="text-[11px] sm:text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">
            Login Email
          </p>
          <p className="text-sm font-medium leading-5 text-slate-800 break-words">
            {loginEmail}
          </p>
        </div>

        {/* Account Status */}
        <div>
          <p className="text-[11px] sm:text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">
            Account Status
          </p>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
            Active
          </span>
        </div>

        {/* Profile Status */}
        <div>
          <p className="text-[11px] sm:text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">
            Profile Status
          </p>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700 border border-amber-200">
            Verification Pending
          </span>
        </div>
      </div>
    </ProfileCard>
  );
};

export default AccountDetailsCard;
