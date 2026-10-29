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
    <div className="bg-white rounded-xl border border-slate-200/80 p-4.5 shadow-2xs hover:shadow-xs transition-all duration-150 flex flex-col justify-between">
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-blue-50/80 flex items-center justify-center shrink-0">
              {getSectionIcon(iconType)}
            </div>
            <div>
              <h3 className="text-sm font-medium text-slate-800 leading-snug">
                {title}
              </h3>
              <p className="text-xs text-slate-400 font-light mt-0.5 leading-relaxed">
                {subtitle}
              </p>
            </div>
          </div>

          <div>
            {isAvailable ? (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-normal bg-emerald-50 text-emerald-600 border border-emerald-200/60">
                Active
              </span>
            ) : (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-normal bg-amber-50 text-amber-600 border border-amber-200/60">
                Disabled
              </span>
            )}
          </div>
        </div>

        {/* Section Specific Content Grid */}
        <div className="mt-3.5">
          {/* 1. Free Job Post */}
          {id === "freeJobPost" && (
            <div
              className={`bg-slate-50/60 border border-slate-100 rounded-lg p-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 transition-opacity ${
                !isAvailable ? "opacity-60" : ""
              }`}
            >
              <div>
                <span className="block text-[11px] font-light text-slate-400">
                  Job posts per month
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5 block">
                  {data.jobPostsPerMonth} posts
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-light text-slate-400">
                  Applications per job
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5 block">
                  {data.applicationsPerJob} applications
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-light text-slate-400">
                  Post live duration
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5 block">
                  {data.postLiveDuration} days
                </span>
              </div>
            </div>
          )}

          {/* 2. Paid Job Post */}
          {id === "paidJobPost" && (
            <div
              className={`bg-slate-50/60 border border-slate-100 rounded-lg p-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 transition-opacity ${
                !isAvailable ? "opacity-60" : ""
              }`}
            >
              <div>
                <span className="block text-[11px] font-light text-slate-400">
                  Price per job
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5 block">
                  ₹{Number(data.pricePerJob).toLocaleString("en-IN")}
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-light text-slate-400">
                  Application capacity
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5 block">
                  {data.applicationsPerJob} applications
                </span>
              </div>
              <div>
                <span className="block text-[11px] font-light text-slate-400">
                  Visibility duration
                </span>
                <span className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5 block">
                  {data.visibilityDuration} days
                </span>
              </div>
            </div>
          )}

          {/* 3. Internship Program */}
          {id === "internshipProgram" && (
            <div
              className={`space-y-2.5 transition-opacity ${
                !isAvailable ? "opacity-60" : ""
              }`}
            >
              <div className="bg-slate-50/60 border border-slate-100 rounded-lg p-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <span className="block text-[11px] font-light text-slate-400">
                    Program amount
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5 block">
                    ₹{Number(data.programAmount).toLocaleString("en-IN")}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-light text-slate-400">
                    Selection timeline
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5 block">
                    {data.selectionTimeline} days
                  </span>
                </div>
              </div>
              {data.programName && (
                <div className="text-xs text-slate-400 font-light px-0.5">
                  <span className="font-normal text-slate-600">Program: </span>
                  {data.programName}
                </div>
              )}
            </div>
          )}

          {/* 4. Corporate Launchpad */}
          {id === "corporateLaunchpad" && (
            <div
              className={`space-y-2.5 transition-opacity ${
                !isAvailable ? "opacity-60" : ""
              }`}
            >
              <div className="bg-slate-50/60 border border-slate-100 rounded-lg p-3 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <span className="block text-[11px] font-light text-slate-400">
                      Total amount
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5 block">
                      ₹{Number(data.totalAmount).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-light text-slate-400">
                      Program duration
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5 block">
                      {data.programDuration} months
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                  <div>
                    <span className="block text-[11px] font-light text-slate-400">
                      Registration charge
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5 block">
                      ₹{Number(data.registrationCharge).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] font-light text-slate-400">
                      Candidate waitlist
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5 block">
                      {data.candidateWaitlist} candidates
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-light text-slate-400">
                    Deployment commitment
                  </span>
                  <span className="text-xs font-medium text-slate-700">
                    {data.deploymentCommitment} days
                  </span>
                </div>
              </div>
              {data.programName && (
                <div className="text-xs text-slate-400 font-light px-0.5">
                  <span className="font-normal text-slate-600">Program: </span>
                  {data.programName}
                </div>
              )}
            </div>
          )}

          {/* 5. Career Support */}
          {id === "careerSupport" && (
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 transition-opacity ${
                !isAvailable ? "opacity-60" : ""
              }`}
            >
              {Object.entries(data.plans || {}).map(([key, plan]) => (
                <div
                  key={key}
                  className="bg-slate-50/60 border border-slate-100 rounded-lg p-2.5 flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-normal text-slate-600">
                      {plan.label}
                    </span>
                    <span className="text-[10px] font-normal text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-100">
                      Active
                    </span>
                  </div>
                  <div className="mt-1.5">
                    <span className="text-xs sm:text-sm font-medium text-slate-800">
                      ₹{Number(plan.price).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className="text-slate-400 font-light">Status</span>
                    <button
                      type="button"
                      onClick={() => onEdit(data)}
                      className="text-blue-600 font-normal hover:underline cursor-pointer"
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
            <div
              className={`bg-slate-50/60 border border-slate-100 rounded-lg p-3 max-w-xs transition-opacity ${
                !isAvailable ? "opacity-60" : ""
              }`}
            >
              <span className="block text-[11px] font-light text-slate-400">
                Fee per application
              </span>
              <span className="text-xs sm:text-sm font-medium text-slate-700 mt-0.5 block">
                ₹{Number(data.feePerApplication).toLocaleString("en-IN")}
              </span>
            </div>
          )}

          {/* Disabled Notice */}
          {!isAvailable && (
            <div className="mt-3.5 pt-2.5 border-t border-slate-100">
              <div className="rounded-lg border border-amber-200/70 bg-amber-50/40 p-2.5 flex items-start gap-2">
                <AlertCircle size={14} className="text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <span className="text-[11px] font-medium text-amber-800 block">
                    Disabled Notice
                  </span>
                  <p className="text-xs text-amber-700 font-light leading-relaxed">
                    {disabledDescription || "This service is currently disabled."}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-end text-xs">
        <button
          type="button"
          onClick={() => onEdit(data)}
          className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-normal text-xs hover:underline cursor-pointer"
        >
          <Edit2 size={12} />
          <span>Edit settings</span>
        </button>
      </div>
    </div>
  );
}
