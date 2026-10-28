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
      className={`rounded-xl border p-4 sm:p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[96px] min-w-0 select-none ${
        isActive
          ? "border-[#0A58D0] bg-[#F8FAFD] ring-2 ring-[#0A58D0]/15 shadow-xs"
          : "bg-white border-slate-200/80 hover:border-slate-300 hover:shadow-xs shadow-2xs"
      }`}
    >
      <div>
        <span
          className={`text-xs sm:text-sm font-semibold block mb-1 truncate ${
            isActive ? "text-[#0A58D0]" : "text-slate-800"
          }`}
          title={label}
        >
          {label}
        </span>
        <span
          className={`text-lg sm:text-[21px] font-bold tracking-tight leading-none mt-1.5 block ${
            isActive ? "text-[#0A58D0]" : "text-blue-600"
          }`}
        >
          {typeof value === "number" ? value.toLocaleString() : value}
        </span>
      </div>

      {sublabel && (
        <p className="text-[11px] text-slate-400 font-normal mt-1">
          {sublabel}
        </p>
      )}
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
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4 mb-6 font-['Inter',sans-serif]">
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
