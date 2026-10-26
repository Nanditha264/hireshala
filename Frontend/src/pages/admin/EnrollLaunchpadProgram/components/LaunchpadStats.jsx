import React, { memo } from "react";

export const LaunchpadStatCard = memo(function LaunchpadStatCard({
  label,
  sublabel,
  value,
  isActive = false,
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl border p-4 sm:p-4.5 transition-all duration-200 cursor-pointer flex flex-col justify-between h-[112px] min-w-0 select-none ${isActive
        ? "border-[#0A58D0] bg-[#F8FAFD] ring-2 ring-[#0A58D0]/15 shadow-xs"
        : "bg-white border-slate-200/90 hover:border-slate-300 hover:shadow-xs shadow-2xs"
        }`}
    >
      {/* Label and Sublabel Header (Pinned to Top) */}
      <div className="flex flex-col justify-start min-h-[40px]">
        <span
          className="text-xs sm:text-[13px] font-semibold text-slate-700 leading-snug line-clamp-2"
          title={label}
        >
          {label}
        </span>
        {sublabel ? (
          <span className="text-[11px] text-slate-400 font-medium leading-tight mt-0.5">
            {sublabel}
          </span>
        ) : null}
      </div>

      {/* Value Row (Pinned to Bottom with mt-auto for perfect horizontal alignment across all cards) */}
      <div className="flex items-baseline justify-between mt-auto pt-1">
        <span className="text-2xl sm:text-[20px] font-semibold text-slate-900 tracking-tight leading-none">
          {value}
        </span>
      </div>
    </div>
  );
});

export default memo(function LaunchpadStats({
  stats = {},
  activeStatus = "All",
  onSelectStatus,
}) {
  const cards = [
    {
      id: "All",
      label: "All",
      value: stats.all ?? 248,
    },
    {
      id: "Registration Completed",
      label: "Registration Completed",
      sublabel: "(₹1,000 Paid)",
      value: stats.registrationCompleted ?? 49,
    },
    {
      id: "Not Approved",
      label: "Not Approved",
      value: stats.approved ?? 51,
    },
    {
      id: "Approved/Payment Due",
      label: "Approved/Payment Due",
      value: stats.paymentDue ?? 51,
    },
    {
      id: "Payment Completed",
      label: "Payment Completed",
      value: stats.paymentCompleted ?? 49,
    },
    {
      id: "Onboarded",
      label: "Onboarded",
      value: stats.onboarded ?? 48,
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
      {cards.map((c) => (
        <LaunchpadStatCard
          key={c.id}
          label={c.label}
          sublabel={c.sublabel}
          value={c.value}
          isActive={activeStatus === c.id}
          onClick={() => onSelectStatus && onSelectStatus(c.id)}
        />
      ))}
    </div>
  );
});
