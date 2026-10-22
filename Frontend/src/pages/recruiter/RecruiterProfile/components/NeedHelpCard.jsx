import { Info, ArrowRight } from "lucide-react";
import { ProfileCard, CardHeader } from "./ProfileSection";

const NeedHelpCard = ({ onHelpClick }) => {
  return (
    <ProfileCard>
      <CardHeader
        icon={Info}
        title="Need help?"
        subtitle="We're here to assist you"
      />

      <div>
        <h4 className="text-xs sm:text-sm font-semibold text-slate-800">
          Questions about your recruiter profile?
        </h4>
        <p className="text-xs text-slate-500 mt-1 leading-relaxed">
          Contact Hireshala support for help with verification or account details.
        </p>

        <button
          type="button"
          onClick={onHelpClick}
          className="mt-4 w-full py-2.5 px-4 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 rounded-lg text-xs font-semibold text-slate-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span>Help & Support</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </ProfileCard>
  );
};

export default NeedHelpCard;
