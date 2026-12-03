import { memo } from "react";

const PlanKpiStrip = ({ kpis, defaults, activeFilter, onSelectFilter }) => {
  const defaultFreeLimit = defaults?.freeLimitPerMonth ?? 5;
  const defaultAppLimit = defaults?.applicationLimitPerJob ?? 50;

  const cards = [
    {
      key: "All",
      label: "Total Recruiters",
      count: kpis?.totalRecruiters ?? 0,
      subtext: "All active portal accounts",
      accentClass: "text-slate-900",
    },
    {
      key: "Default",
      label: "Default Plans",
      count: kpis?.defaultPlans ?? 0,
      subtext: `${defaultFreeLimit} free jobs/mo · ${defaultAppLimit} cap`,
      accentClass: "text-[#0B2E7A]",
    },
    {
      key: "ActiveCustom",
      label: "Active Custom Plans",
      count: kpis?.activeCustomPlans ?? 0,
      subtext: "Active custom overrides",
      accentClass: "text-emerald-700",
    },
    {
      key: "ExpiredCustom",
      label: "Expired Custom Plans",
      count: kpis?.expiredCustomPlans ?? 0,
      subtext: "Validity period ended",
      accentClass: "text-amber-700",
    },
    {
      key: "PaidServices",
      label: "Purchased Paid Services",
      count: kpis?.purchasedPaidServices ?? 0,
      subtext: "Recruiters with paid posts",
      accentClass: "text-[#0B2E7A]",
    },
  ];

  return (
    <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {cards.map((c) => {
        const isSelected = activeFilter === c.key;
        const borderStyle = isSelected
          ? "border-2 border-[#0B2E7A] bg-blue-50/40 shadow-xs"
          : "border border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/80";

        return (
          <button
            key={c.key}
            type="button"
            onClick={() => onSelectFilter(c.key)}
            className={`text-left rounded-xl p-3 sm:p-3.5 transition cursor-pointer ${borderStyle}`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                {c.label}
              </span>
              {isSelected && (
                <span className="px-1.5 py-0.5 rounded bg-[#0B2E7A] text-white text-[9px] font-extrabold uppercase">
                  Active
                </span>
              )}
            </div>
            <p
              className={`text-xl sm:text-2xl font-extrabold ${c.accentClass} mt-1 leading-none`}
            >
              {c.count}
            </p>
            <p className="text-[11px] text-slate-500 mt-1.5 truncate">
              {c.subtext}
            </p>
          </button>
        );
      })}
    </section>
  );
};

export default memo(PlanKpiStrip);
