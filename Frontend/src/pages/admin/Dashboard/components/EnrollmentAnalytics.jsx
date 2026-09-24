import React, { useMemo, useState } from "react";
import {
  GraduationCap,
  Rocket,
  Brain,
  TrendingUp,
} from "lucide-react";

const DEFAULT_DATA = {
  month: [
    {
      id: 1,
      title: "Internship Students",
      period: "JANUARY",
      orders: "2,842 ORDERS",
      value: "6,214",
      growth: "+12.5%",
      progress: 72,
      color: "#8DB6E8",
      iconColor: "#2563EB",
      iconBg: "#C9DDF5",
      icon: GraduationCap,
    },
    {
      id: 2,
      title: "Launchpad Enrollments",
      period: "JANUARY",
      orders: "1,120 ORDERS",
      value: "180K",
      growth: "+18.2%",
      progress: 45,
      color: "#86DEB9",
      iconColor: "#047857",
      iconBg: "#C8F3DD",
      icon: Rocket,
    },
    {
      id: 3,
      title: "Career Guidance",
      period: "JANUARY",
      orders: "430 SESSIONS",
      value: "95K",
      growth: "+3.4%",
      progress: 32,
      color: "#E8C796",
      iconColor: "#F04432",
      iconBg: "#F6E5C9",
      icon: Brain,
    },
  ],

  year: [
    {
      id: 1,
      title: "Internship Students",
      period: "2026",
      orders: "28,420 ORDERS",
      value: "72.4K",
      growth: "+24.5%",
      progress: 84,
      color: "#8DB6E8",
      iconColor: "#2563EB",
      iconBg: "#C9DDF5",
      icon: GraduationCap,
    },
    {
      id: 2,
      title: "Launchpad Enrollments",
      period: "2026",
      orders: "12,840 ORDERS",
      value: "1.2M",
      growth: "+28.2%",
      progress: 68,
      color: "#86DEB9",
      iconColor: "#047857",
      iconBg: "#C8F3DD",
      icon: Rocket,
    },
    {
      id: 3,
      title: "Career Guidance",
      period: "2026",
      orders: "5,420 SESSIONS",
      value: "680K",
      growth: "+13.4%",
      progress: 52,
      color: "#E8C796",
      iconColor: "#F04432",
      iconBg: "#F6E5C9",
      icon: Brain,
    },
  ],
};

const TABS = [
  {
    id: "month",
    label: "This Month",
  },
  {
    id: "year",
    label: "This Year",
  },
];

const EnrollmentAnalytics = ({
  data = DEFAULT_DATA,
  defaultTab = "month",
}) => {
  const [activeTab, setActiveTab] = useState(defaultTab);

  const analytics = useMemo(() => {
    const currentData = data?.[activeTab];

    if (!Array.isArray(currentData)) {
      return [];
    }

    return currentData;
  }, [data, activeTab]);

  return (
    <section className="w-full overflow-hidden rounded-[22px] border border-[#CBD2DE] bg-white shadow-[0_4px_4px_0px_#00000040]">
      
      {/* Header */}
      <header className="flex flex-col gap-5 border-b border-[#CBD2DE] px-6 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        
        <h2 className="text-[24px] font-semibold tracking-[-0.5px] text-[#0B1C30] sm:text-[16px]">
          Enrollment Analytics
        </h2>

        {/* Tabs */}
        <div className="flex rounded-[15px] bg-[#EEF3FF] p-1.5">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={isActive}
                className={`
                  flex-1 cursor-pointer rounded-[11px]
                  px-4 py-3 text-[10px] font-semibold
                  transition-all duration-200
                  sm:flex-none sm:px-4
                  ${
                    isActive
                      ? "bg-white text-[#075294] shadow-sm"
                      : "text-[#4B4F59] hover:text-[#075294]"
                  }
                `}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Analytics */}
      <div className="space-y-11 px-6 py-10 sm:px-10 sm:py-5">
        {analytics.length > 0 ? (
          analytics.map((item) => (
            <AnalyticsItem
              key={item.id}
              item={item}
            />
          ))
        ) : (
          <div className="py-10 text-center text-gray-500">
            No enrollment data available.
          </div>
        )}
      </div>
    </section>
  );
};

const AnalyticsItem = ({ item }) => {
  const Icon = item.icon;

  const progress = Math.min(
    Math.max(Number(item.progress) || 0, 0),
    100
  );

  const growth = String(item.growth ?? "");

  const isNegativeGrowth = growth.startsWith("-");

  return (
    <article className="w-full">
      
      {/* Top Content */}
      <div className="flex flex-row gap-4 sm:flex-row sm:items-center sm:justify-between">
        
        {/* Left */}
        <div className="flex min-w-0 items-center gap-5">
          
          {/* Icon */}
          <div
            className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[15px]"
            style={{
              backgroundColor: item.iconBg,
            }}
          >
            {Icon && (
              <Icon
                strokeWidth={2.5}
                className="h-5 w-5 sm:h-8 sm:w-8 md:h-[22px] md:w-[22px]"
                style={{
                  color: item.iconColor,
                }}
              />
            )}
          </div>

          {/* Details */}
          <div className="min-w-0">
            <h3 className="truncate text-[15px] font-semibold tracking-[-0.3px] text-[#10233D] sm:text-[16px]">
              {item.title}
            </h3>

            <p className="mt-1 text-[10px] font-medium tracking-[0.5px] text-[#4B4F59] sm:text-[12px]">
              {item.period}

              <span className="mx-2">•</span>

              {item.orders}
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          
          {/* Growth */}
          <div
            className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-[10px] font-semibold ${
              isNegativeGrowth
                ? "bg-[#FFF1F1] text-[#D92D20]"
                : "bg-[#DFF9EF] text-[#087F5B]"
            }`}
          >
            <TrendingUp
              size={20}
              strokeWidth={2.5}
              className={`h-4 w-4 sm:h-[18px] sm:w-[18px] md:h-4 md:w-4 ${
                isNegativeGrowth ? "rotate-180" : ""
              }`}
            />

            {growth}
          </div>

          {/* Value */}
          <span className="text-[13px] font-semibold text-[#075294] md:text-[16px] lg:text-[12px]">
            {item.value}
          </span>
        </div>
      </div>

      {/* Progress */}
      <div
        className="relative mt-5 h-[25px] w-full overflow-hidden rounded-full bg-[#E4EDFC] md:h-[24px]"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label={`${item.title} progress`}
      >
        <div
          className="flex h-full items-center justify-end rounded-full px-5 transition-[width] duration-500 ease-out"
          style={{
            width: `${progress}%`,
            backgroundColor: item.color,
          }}
        >
          <span className="text-[13px] font-semibold text-white md:text-[10px]">
            {progress}%
          </span>
        </div>
      </div>
    </article>
  );
};

export default EnrollmentAnalytics;