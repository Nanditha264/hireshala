import React, { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";

const RevenueDistribution = () => {
  const [activePeriod, setActivePeriod] = useState("month");
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // =========================
  // Donut helpers
  // =========================
  const polarToCartesian = (cx, cy, radius, angle) => {
    const angleInRadians = ((angle - 90) * Math.PI) / 180;

    return {
      x: cx + radius * Math.cos(angleInRadians),
      y: cy + radius * Math.sin(angleInRadians),
    };
  };

  const describeDonutArc = (
    cx,
    cy,
    outerRadius,
    innerRadius,
    startAngle,
    endAngle
  ) => {
    const outerStart = polarToCartesian(
      cx,
      cy,
      outerRadius,
      endAngle
    );

    const outerEnd = polarToCartesian(
      cx,
      cy,
      outerRadius,
      startAngle
    );

    const innerStart = polarToCartesian(
      cx,
      cy,
      innerRadius,
      endAngle
    );

    const innerEnd = polarToCartesian(
      cx,
      cy,
      innerRadius,
      startAngle
    );

    const largeArcFlag =
      endAngle - startAngle <= 180 ? 0 : 1;

    return [
      `M ${outerStart.x} ${outerStart.y}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 0 ${outerEnd.x} ${outerEnd.y}`,
      `L ${innerEnd.x} ${innerEnd.y}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 1 ${innerStart.x} ${innerStart.y}`,
      "Z",
    ].join(" ");
  };

  // =========================
  // Dynamic Data
  // =========================
  const revenueData = {
    month: [
      {
        id: 1,
        label: "Internship Program",
        value: 200,
        growth: 62.5,
        color: "#3282E8",
      },
      {
        id: 2,
        label: "Corporate LaunchPad",
        value: 56,
        growth: 7.5,
        color: "#A7BEF9",
      },
      {
        id: 3,
        label: "Career Guidance",
        value: 109,
        growth: 13.5,
        color: "#718BA5",
      },
      {
        id: 4,
        label: "Recruiter Revenue",
        value: 109,
        growth: 13.5,
        color: "#25A46B",
      },
    ],

    year: [
      {
        id: 1,
        label: "Internship Program",
        value: 1200,
        growth: 32.5,
        color: "#3282E8",
      },
      {
        id: 2,
        label: "Corporate LaunchPad",
        value: 430,
        growth: 12.5,
        color: "#A7BEF9",
      },
      {
        id: 3,
        label: "Career Guidance",
        value: 680,
        growth: 18.5,
        color: "#718BA5",
      },
      {
        id: 4,
        label: "Recruiter Revenue",
        value: 890,
        growth: 22.5,
        color: "#25A46B",
      },
    ],
  };

  const currentData = revenueData[activePeriod];

  // =========================
  // Total Revenue
  // =========================
  const totalRevenue = useMemo(() => {
    return currentData.reduce(
      (sum, item) => sum + item.value,
      0
    );
  }, [currentData]);

  // =========================
  // Format Revenue
  // =========================
  const formatRevenue = (value) => {
    return `₹${value}K`;
  };

  // =========================
  // Growth Badge Positions
  // =========================
  const badgePositions = [
    "left-[2px] top-[4px]",
    "right-[0px] top-[7px]",
    "right-[-8px] bottom-[17px]",
    "left-[-5px] bottom-[12px]",
  ];

  const hoveredItem =
    hoveredIndex !== null
      ? currentData[hoveredIndex]
      : null;

  return (
    <div className="w-full rounded-[24px] bg-white px-4 py-5 shadow-[0_4px_4px_0px_#00000040] sm:px-6 sm:py-6">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-[16px] font-medium leading-none text-[#000000] ">
          Revenue Distribution
        </h2>

        {/* Toggle */}
        <div className="flex w-full rounded-[14px] bg-[#EEF3FC] p-1 md:w-[200px]">
          {[
            {
              id: "month",
              label: "This Month",
            },
            {
              id: "year",
              label: "This Year",
            },
          ].map((period) => (
            <button
              key={period.id}
              type="button"
              onClick={() =>
                setActivePeriod(period.id)
              }
              className={`h-[42px] flex-1 rounded-[10px] text-[17px] cursor-pointer  md:text-[12px] font-semibold transition-all ${
                activePeriod === period.id
                  ? "bg-white text-[#004688] shadow-[0_2px_8px_rgba(0,0,0,0.05)]"
                  : "text-[#424751]"
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="mt-2 flex flex-col items-center gap-4 lg:flex-row lg:items-center lg:gap-6">
        {/* ================= DONUT ================= */}
        <div className="relative flex h-[240px] w-full shrink-0 items-center justify-center sm:h-[200px] lg:w-[200px]">

  {/* ================= DONUT ================= */}
  <div className="relative h-[190px] w-[190px]">

    <svg
      viewBox="0 0 300 300"
      className="h-full w-full overflow-visible"
    >
      {(() => {
        let startAngle = 0;

        return currentData.map((item, index) => {
          const percentage = (item.value / totalRevenue) * 100;

          const endAngle =
            startAngle + (percentage / 100) * 360;

            const path = describeDonutArc(
              150,
              150,
              160, // outer radius
              40,  // inner radius
              startAngle,
              endAngle
            );

          startAngle = endAngle;

          return (
            <path
              key={item.id}
              d={path}
              fill={item.color}
              className="cursor-pointer transition-opacity duration-200 hover:opacity-90"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          );
        });
      })()}
    </svg>

    {/* ================= CENTER ================= */}
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <div className="flex h-[134px] w-[134px] flex-col items-center justify-center rounded-full bg-white text-center">

        <p className="text-[16px] font-semibold leading-[1.15] text-[#242424]">
          Total
          <br />
          Revenue
        </p>

        <p className="mt-2 text-[16px] font-bold leading-none text-[#005096]">
          {formatRevenue(totalRevenue)}
        </p>

      </div>
    </div>

  </div>

  {/* ================= HOVER GROWTH BADGE ================= */}
  {hoveredItem && (
    <div
      className={`pointer-events-none absolute z-20 ${
        badgePositions[hoveredIndex]
      }`}
    >
      <div className="flex items-center gap-1 rounded-[14px] bg-white px-3 py-2 shadow-[0_4px_9px_rgba(0,0,0,0.25)] sm:px-4">

        {hoveredItem.growth > 0 && (
          <TrendingUp
            size={19}
            strokeWidth={2.8}
            className="text-[#008B68]"
          />
        )}

        <span
          className={`text-[16px] font-semibold ${
            hoveredItem.growth > 0
              ? "text-[#008B68]"
              : hoveredItem.growth < 0
              ? "text-red-500"
              : "text-gray-500"
          }`}
        >
          {hoveredItem.growth > 0
            ? `+${hoveredItem.growth}%`
            : hoveredItem.growth < 0
            ? `${hoveredItem.growth}%`
            : "0%"}
        </span>

      </div>
    </div>
  )}

</div>

        {/* ================= LEGEND ================= */}
        <div className="flex w-full flex-col gap-[23px]">
          {currentData.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4"
            >
              {/* Left */}
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-[20px] w-[20px]   lg:shrink-0 rounded-full"
                  style={{
                    backgroundColor: item.color,
                  }}
                />

                <span className="truncate text-[16px] font-medium text-[#101F35] md:text-[14 twopx]">
                  {item.label}
                </span>
              </div>

              {/* Amount */}
              <span className="shrink-0 text-[18px] font-semibold text-[#005096] md:text-[14px]">
                {formatRevenue(item.value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RevenueDistribution;