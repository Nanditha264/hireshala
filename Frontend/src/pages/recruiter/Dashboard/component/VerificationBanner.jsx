import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Clock, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";

/**
 * VerificationBanner Component
 * Fully dynamic verification alert banner for the recruiter dashboard.
 * - Automatically hides when accountStatus is ACTIVE, APPROVED, or VERIFIED.
 * - Dynamically computes progress percentage based on profile completion.
 * - Dynamically adapts styling and messaging for PENDING, UNDER_REVIEW, REJECTED, and INCOMPLETE states.
 */
const VerificationBanner = ({
  progress: propProgress,
  accountStatus: propAccountStatus,
  title: propTitle,
  subtitle: propSubtitle,
  tag: propTag,
  actionText: propActionText,
  onActionClick,
}) => {
  const navigate = useNavigate();

  // 1. Resolve Account Status dynamically from prop or local storage
  const accountInfo = useMemo(() => {
    let rawStatus = propAccountStatus;
    let recruiterData = {};
    let companyData = {};
    let userData = {};

    try {
      const direct = localStorage.getItem("accountStatus");
      if (direct && (!rawStatus || rawStatus === "PENDING")) {
        rawStatus = direct;
      }
      userData = JSON.parse(localStorage.getItem("user") || "{}");
      recruiterData = JSON.parse(
        localStorage.getItem("recruiterProfileData") || "{}"
      );
      companyData = JSON.parse(
        localStorage.getItem("companyInfoData") || "{}"
      );

      if (!rawStatus) {
        rawStatus =
          userData?.accountStatus ||
          userData?.status ||
          recruiterData?.accountStatus ||
          recruiterData?.status ||
          "PENDING";
      }
    } catch {
      if (!rawStatus) rawStatus = "PENDING";
    }

    const normalized = String(rawStatus || "PENDING").trim().toUpperCase();
    const hasCompany = Boolean(
      companyData?.organizationName ||
      companyData?.companyName ||
      recruiterData?.companyName
    );

    return {
      status: normalized,
      hasCompany,
      recruiterData,
      companyData,
      userData,
    };
  }, [propAccountStatus]);

  // 2. Dynamically compute progress percentage if not explicitly passed
  const progress = useMemo(() => {
    if (typeof propProgress === "number" && propProgress >= 0) {
      return Math.min(100, Math.max(0, propProgress));
    }

    let completedPoints = 0;
    const { recruiterData, companyData } = accountInfo;

    // Recruiter details (40%)
    if (recruiterData.firstName || recruiterData.name) completedPoints += 15;
    if (recruiterData.personalEmail || recruiterData.email) completedPoints += 15;
    if (recruiterData.contactNo || recruiterData.phone) completedPoints += 10;

    // Company details (50%)
    if (companyData.organizationName || companyData.companyName) completedPoints += 20;
    if (companyData.officialEmail || companyData.officeEmail) completedPoints += 15;
    if (companyData.location || companyData.city) completedPoints += 10;
    if (companyData.website || companyData.logo) completedPoints += 5;

    return Math.max(40, Math.min(90, completedPoints));
  }, [propProgress, accountInfo]);

  // 3. Dynamic Theme, Icon, Title, and Description based on status
  const config = useMemo(() => {
    if (accountInfo.status === "REJECTED") {
      return {
        bg: "bg-gradient-to-r from-rose-50/90 via-red-50/40 to-white border-rose-200/90",
        accent: "from-rose-100/30",
        iconBox: "bg-rose-100 text-rose-600 border-rose-200",
        titleColor: "text-rose-900",
        textColor: "text-rose-700",
        tagBg: "bg-rose-100 text-rose-800 border-rose-200",
        progressTrack: "bg-rose-200/60",
        progressBar: "bg-rose-600",
        buttonBg: "bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white",
        icon: AlertCircle,
        title: propTitle || "Verification Rejected",
        subtitle:
          propSubtitle ||
          "Your company verification could not be approved. Please review your details and re-submit for review.",
        tag: propTag || "Action Required",
        actionText: propActionText || "Update Profile",
        actionRoute: "/recruiter/profile",
      };
    }

    // Default / Under Review / Pending
    const isIncomplete = !accountInfo.hasCompany;
    return {
      bg: "bg-gradient-to-r from-amber-50/80 via-orange-50/30 to-white border-amber-200/80",
      accent: "from-amber-100/30",
      iconBox: "bg-amber-100 text-[#D97706] border-amber-200",
      titleColor: "text-[#9A3412]",
      textColor: "text-[#B45309]",
      tagBg: "bg-amber-100/90 text-[#9A3412] border-amber-200/90",
      progressTrack: "bg-amber-200/60",
      progressBar: "bg-[#D97706]",
      buttonBg: "bg-gradient-to-r from-[#D97706] to-[#B45309] hover:from-[#B45309] hover:to-[#92400E] text-white",
      icon: ShieldCheck,
      title: propTitle || (isIncomplete ? "Complete Company Profile" : "Verification Pending"),
      subtitle:
        propSubtitle ||
        "Your company profile is under review. Complete your profile to unlock full access and start attracting top talent.",
      tag: propTag || (isIncomplete ? `${progress}% Incomplete` : "Reviewing: ~24 hrs"),
      actionText: propActionText || (isIncomplete ? "Complete Profile" : "View Details"),
      actionRoute: isIncomplete ? "/recruiter/company-info" : "/recruiter/profile",
    };
  }, [accountInfo, propTitle, propSubtitle, propTag, propActionText, progress]);

  // 4. If status is ACTIVE / APPROVED / VERIFIED, completely remove / hide banner
  // NOTE: Must be after all useMemo hooks to obey Rules of Hooks!
  if (
    accountInfo.status === "ACTIVE" ||
    accountInfo.status === "APPROVED" ||
    accountInfo.status === "VERIFIED"
  ) {
    return null;
  }

  const IconComponent = config.icon;

  const handleAction = () => {
    if (onActionClick) {
      onActionClick();
    } else {
      navigate(config.actionRoute);
    }
  };

  return (
    <div
      className={`border rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xs relative overflow-hidden transition-all ${config.bg}`}
    >
      {/* Decorative Accent */}
      <div
        className={`absolute right-0 top-0 bottom-0 w-36 bg-gradient-to-l ${config.accent} to-transparent pointer-events-none`}
      />

      {/* Left: Icon + Text Content */}
      <div className="flex items-center gap-3.5 sm:gap-4 flex-1 min-w-0">
        <div
          className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 border shadow-2xs ${config.iconBox}`}
        >
          <IconComponent size={22} className="sm:size-6" strokeWidth={2.2} />
        </div>

        <div className="flex flex-col min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <h3
              className={`font-bold text-sm xs:text-base sm:text-[17px] tracking-tight ${config.titleColor}`}
            >
              {config.title}
            </h3>
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border shrink-0 ${config.tagBg}`}
            >
              <Clock size={11} />
              {config.tag}
            </span>
          </div>

          <p className={`text-xs sm:text-[13px] mt-1 sm:mt-0.5 ${config.textColor}`}>
            {config.subtitle}
          </p>

          {/* Mobile Progress Bar */}
          <div className="flex md:hidden flex-col gap-1 w-full mt-2.5">
            <div
              className={`flex justify-between items-center text-[10px] font-bold ${config.titleColor}`}
            >
              <span className="uppercase tracking-wider">Profile Progress</span>
              <span>{progress}%</span>
            </div>
            <div className={`w-full ${config.progressTrack} h-2 rounded-full overflow-hidden`}>
              <div
                className={`${config.progressBar} h-full rounded-full transition-all duration-700 ease-out`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right: Desktop Progress & Action Button */}
      <div className="flex items-center gap-4 sm:gap-6 md:gap-7 w-full md:w-auto shrink-0 justify-between md:justify-end pt-2 md:pt-0 border-t md:border-t-0 border-amber-100/60">
        {/* Desktop Progress Bar */}
        <div className="hidden md:flex flex-col gap-1.5 w-32 lg:w-36">
          <div
            className={`flex justify-between items-center text-[11px] font-bold ${config.titleColor}`}
          >
            <span className="uppercase tracking-wider text-[10px]">Progress</span>
            <span>{progress}%</span>
          </div>
          <div className={`w-full ${config.progressTrack} h-2 rounded-full overflow-hidden`}>
            <div
              className={`${config.progressBar} h-full rounded-full transition-all duration-700 ease-out shadow-xs`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Action Button */}
        <button
          type="button"
          onClick={handleAction}
          className={`px-4.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-2xs hover:shadow-sm cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap w-full md:w-auto active:scale-[0.98] ${config.buttonBg}`}
        >
          <span>{config.actionText}</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default React.memo(VerificationBanner);
