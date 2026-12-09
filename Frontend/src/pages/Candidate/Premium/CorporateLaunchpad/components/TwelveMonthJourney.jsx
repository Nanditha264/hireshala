
import { formatRupees, readLaunchpadPricing } from "../utils/launchpadPricing";

export default function TwelveMonthJourney({ programData }) {
  const pricing = readLaunchpadPricing(programData);
  const deploymentCommitment = programData?.deploymentCommitment ?? 60;

  const steps = [
    {
      step: "STEP 01",
      title: "Complete Registration",
      desc: pricing.isConfigured
        ? pricing.registrationCharge > 0
          ? `Submit your details and pay the ${formatRupees(pricing.registrationCharge)} registration fee.`
          : `Submit your details and pay the ${formatRupees(pricing.amount)} program fee.`
        : "Submit your details and complete the registration payment once the fee is published.",
      tag: "Start here",
    },
    {
      step: "STEP 02",
      title: "Team Review & Processing",
      desc: "Our team reviews your profile and contacts you about the next steps.",
      tag: "After registration",
    },
    {
      step: "STEP 03",
      title: "Partner Company Process",
      desc: "Follow the required coordination, documentation and company process.",
      tag: `Within ${deploymentCommitment} days`,
    },
    {
      step: "STEP 04",
      title: "Deployment Outcome",
      desc: `Deployment is completed, or the applicable refund policy is followed if the ${deploymentCommitment}-day commitment is not met.`,
      tag: `${deploymentCommitment}-day commitment`,
    },
  ];

  return (
    <div className="w-full">
      {/* Section Header */}
      <div>
        <span className="text-[#0052CC] font-bold text-[11px] sm:text-xs tracking-wider uppercase block">
          AFTER YOU REGISTER
        </span>
        <h2 className="font-bold text-xl sm:text-2xl lg:text-[26px] text-slate-900 tracking-tight mt-1">
          Your next steps, explained clearly
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-400 font-normal">
          Registration starts the process. Hireshala’s team guides you through the next steps.
        </p>
      </div>

      {/* 4 Cards Grid */}
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-5 sm:mt-6">
        {steps.map((item, index) => (
          <div
            key={item.step}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(0,82,204,0.45)] hover:border-blue-200 transition-all duration-300 flex flex-col justify-between"
          >
            <span
              className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${
                index === 0 ? "from-emerald-400 to-emerald-500" : "from-[#0052CC] to-sky-400"
              }`}
            />
            <div>
              <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-[#0052CC] font-bold text-[10px] sm:text-[11px] uppercase tracking-wider mb-3 ring-1 ring-inset ring-blue-100">
                {item.step}
              </span>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 leading-snug">
                {item.title}
              </h3>
              <p className="mt-2 text-xs sm:text-[13px] text-slate-500 leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>

            <div className="mt-5">
              <span className="inline-flex items-center gap-1.5 bg-slate-50 text-slate-600 text-[10px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-full ring-1 ring-inset ring-slate-200">
                <span className={`h-1.5 w-1.5 rounded-full ${index === 0 ? "bg-emerald-500" : "bg-[#0052CC]"}`} />
                {item.tag}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
