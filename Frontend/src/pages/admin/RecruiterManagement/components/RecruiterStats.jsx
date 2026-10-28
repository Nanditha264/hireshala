import React from "react";

const recruiterStats = [
  {
    id: 1,
    title: "Total Recruiters",
    value: 248,
    valColor: "text-blue-600",
  },
  {
    id: 2,
    title: "Premium Opportunities",
    value: 96,
    valColor: "text-purple-600",
  },
  {
    id: 3,
    title: "Direct Posting",
    value: 54,
    valColor: "text-emerald-600",
  },
];

const RecruiterStats = ({ stats = recruiterStats }) => {
  return (
    <div className="mt-4 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-6 font-['Inter',sans-serif]">
      {stats.map((item) => (
        <div
          key={item.id}
          className="flex flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200"
        >
          <span
            className="text-xs font-medium text-slate-600 truncate"
            title={item.title}
          >
            {item.title}
          </span>
          <span className={`text-lg sm:text-[19px] font-semibold tracking-tight leading-none mt-1 ${item.valColor || "text-blue-600"}`}>
            {typeof item.value === "number" ? item.value.toLocaleString() : item.value}
          </span>
        </div>
      ))}
    </div>
  );
};

export default RecruiterStats;