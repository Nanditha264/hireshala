import React from "react";

const TotalCards = () => {
  const stats = [
    {
      title: "Total Students",
      value: 18246,
      valColor: "text-blue-600",
    },
    {
      title: "Total Recruiters",
      value: 21246,
      valColor: "text-blue-600",
    },
    {
      title: "Total Companies",
      value: 15820,
      valColor: "text-blue-600",
    },
    {
      title: "Active Internships",
      value: 17246,
      valColor: "text-blue-600",
    },
    {
      title: "Active Jobs",
      value: 12246,
      valColor: "text-blue-600",
    },
    {
      title: "Number of Subadmins",
      value: 56,
      valColor: "text-blue-600",
    },
  ];

  return (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6 font-['Inter',sans-serif]">
      {stats.map((item) => (
        <div
          key={item.title}
          className="flex flex-col justify-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:shadow-xs transition-all duration-200"
        >
          <span className="text-xs sm:text-sm font-semibold text-slate-800 truncate" title={item.title}>
            {item.title}
          </span>
          <span className={`text-lg sm:text-[21px] font-bold tracking-tight leading-none mt-2 ${item.valColor}`}>
            {item.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
};

export default TotalCards;