import React from "react";

const refundStats = [
  {
    id: 1,
    title: "Total Refund Requests",
    value: 186,
    valColor: "text-blue-600",
  },
  {
    id: 2,
    title: "Approved Refunds",
    value: 110,
    valColor: "text-emerald-600",
  },
  {
    id: 3,
    title: "Pending Requests",
    value: 35,
    valColor: "text-amber-500",
  },
  {
    id: 4,
    title: "Rejected Refunds",
    value: 41,
    valColor: "text-rose-600",
  },
];

const RefundStats = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-6 font-['Inter',sans-serif]">
      {refundStats.map((item) => (
        <div
          key={item.id}
          className="flex flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200"
        >
          <span
            className="text-xs sm:text-sm font-semibold text-slate-800 truncate"
            title={item.title}
          >
            {item.title}
          </span>
          <span className={`text-lg sm:text-[21px] font-bold tracking-tight leading-none mt-2 ${item.valColor}`}>
            {typeof item.value === "number" ? item.value.toLocaleString() : item.value}
          </span>
        </div>
      ))}
    </div>
  );
};

export default RefundStats;