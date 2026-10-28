import React from "react";
import {
  IndianRupee,
  SquareDot,
  GraduationCap,
  Rocket,
  Compass,
  Star,
  Edit2,
  AlertCircle,
} from "lucide-react";

const getSectionIcon = (iconType) => {
  switch (iconType) {
    case "rupee":
      return <IndianRupee className="w-4 h-4 text-blue-600" />;
    case "freeJob":
      return <SquareDot className="w-4 h-4 text-blue-600" />;
    case "internship":
      return <GraduationCap className="w-4 h-4 text-blue-600" />;
    case "launchpad":
      return <Rocket className="w-4 h-4 text-blue-600" />;
    case "careerSupport":
      return <Compass className="w-4 h-4 text-blue-600" />;
    case "star":
      return <Star className="w-4 h-4 text-blue-600" fill="currentColor" />;
    default:
      return <IndianRupee className="w-4 h-4 text-blue-600" />;
  }
};

export default function PricingCard({ data, onEdit }) {
  if (!data) return null;

  const {
    id,
    title,
    subtitle,
    iconType,
    isAvailable,
    disabledDescription,
  } = data;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/70 p-5 shadow-2xs hover:shadow-xs transition-all duration-200 flex flex-col justify-between">
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50/70 flex items-center justify-center shrink-0">
              {getSectionIcon(iconType)}
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                {title}
              </h3>
              <p className="text-xs text-slate-500 font-normal mt-0.5">{subtitle}</p>
            </div>
          </div>

          <div>
            {isAvailable ? (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                Active
              </span>
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200/70">
                Disabled
              </span>
            )}
          </div>
        </div>

        {/* Section Specific Content Grid */}
        <div className="mt-4">
          {/* 1. Free Job Post */}
          {id === "freeJobPost" && (
            <div className={`bg-slate-50/60 border border-slate-150/70 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3 transition-opacity ${!isAvailable ? "opacity-60" : ""}`}>
              <div>
                <span className="block text-[11px] font-medium text-slate-500">
                  Job posts per month
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 block">
                  {data.jobPostsPerMonth} posts
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-medium text-slate-500">
                  Applications per job
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 block">
                  {data.applicationsPerJob} applications
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-medium text-slate-500">
                  Post live duration
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 block">
                  {data.postLiveDuration} days
                </span>
              </div>
            </div>
          )}

          {/* 2. Paid Job Post */}
          {id === "paidJobPost" && (
            <div className={`bg-slate-50/60 border border-slate-150/70 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3 transition-opacity ${!isAvailable ? "opacity-60" : ""}`}>
              <div>
                <span className="block text-[11px] font-medium text-slate-500">
                  Price per job
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 block">
                  ₹{Number(data.pricePerJob).toLocaleString()}
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-medium text-slate-500">
                  Application capacity
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 block">
                  {data.applicationsPerJob} applications
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-medium text-slate-500">
                  Visibility duration
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 block">
                  {data.visibilityDuration} days
                </span>
              </div>
            </div>
          )}

          {/* 3. Internship Program */}
          {id === "internshipProgram" && (
            <div className={`space-y-3 transition-opacity ${!isAvailable ? "opacity-60" : ""}`}>
              <div className="bg-slate-50/60 border border-slate-150/70 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="block text-[11px] font-medium text-slate-500">
                    Program amount
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 block">
                    ₹{Number(data.programAmount).toLocaleString()}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-slate-500">
                    Selection timeline
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 block">
                    {data.selectionTimeline} days
                  </span>
                </div>
              </div>
              {data.programName && (
                <div className="text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Program: </span>
                  {data.programName}
                </div>
              )}
            </div>
          )}

          {/* 4. Corporate Launchpad */}
          {id === "corporateLaunchpad" && (
            <div className={`space-y-3 transition-opacity ${!isAvailable ? "opacity-60" : ""}`}>
              <div className="bg-slate-50/60 border border-slate-150/70 rounded-xl p-3.5 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500">
                      Total amount
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 block">
                      ₹{Number(data.totalAmount).toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500">
                      Program duration
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 block">
                      {data.programDuration} months
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500">
                      Registration charge
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 block">
                      ₹{Number(data.registrationCharge).toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-medium text-slate-500">
                      Candidate waitlist
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 block">
                      {data.candidateWaitlist} candidates
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  <span className="block text-[11px] font-medium text-slate-500">
                    Deployment commitment
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 block">
                    {data.deploymentCommitment} days
                  </span>
                </div>
              </div>
              {data.programName && (
                <div className="text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Program: </span>
                  {data.programName}
                </div>
              )}
            </div>
          )}

          {/* 5. Career Support */}
          {id === "careerSupport" && (
            <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 transition-opacity ${!isAvailable ? "opacity-60" : ""}`}>
              {Object.entries(data.plans || {}).map(([key, plan]) => (
                <div
                  key={key}
                  className="bg-slate-50/60 border border-slate-150/70 rounded-xl p-3 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-slate-600">
                      {plan.label}
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/70">
                      Active
                    </span>
                  </div>
                  <div className="mt-2">
                    <span className="text-sm font-bold text-slate-900">
                      ₹{Number(plan.price).toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400">Availability</span>
                    <button
                      onClick={() => onEdit(data)}
                      className="text-blue-600 font-medium hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 6. Premium Opportunities */}
          {id === "premiumOpportunities" && (
            <div className={`bg-slate-50/60 border border-slate-150/70 rounded-xl p-3.5 max-w-xs transition-opacity ${!isAvailable ? "opacity-60" : ""}`}>
              <span className="block text-[11px] font-medium text-slate-500">
                Fee per application
              </span>
              <span className="text-xs sm:text-sm font-semibold text-slate-800 mt-0.5 block">
                ₹{Number(data.feePerApplication).toLocaleString()}
              </span>
            </div>
          )}

          {/* ONLY show message when section is disabled ("only disable wala message show hoga") */}
          {!isAvailable && (
            <div className="mt-4 pt-3 border-t border-slate-100">
              <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-3 flex items-start gap-2.5">
                <AlertCircle size={15} className="text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="text-[11px] font-bold text-amber-900 tracking-wide uppercase block">
                    Disabled Notice
                  </span>
                  <p className="text-xs text-amber-800/90 leading-relaxed font-normal">
                    {disabledDescription || "This service is currently disabled."}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="text-slate-400 text-[11px] font-normal">
          Demo configuration
        </span>
        <button
          onClick={() => onEdit(data)}
          className="inline-flex items-center gap-1.5 text-blue-600 font-semibold text-xs hover:text-blue-700 hover:underline cursor-pointer"
        >
          <Edit2 size={13} />
          <span>Edit settings</span>
        </button>
      </div>
    </div>
  );
}
