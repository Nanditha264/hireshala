import { memo } from "react";

const TicketStatsCards = ({ stats, activeStatus = "All", onSelectStatus }) => {
  const statItems = [
    {
      id: "total",
      label: "Total Tickets",
      value: stats?.totalTickets || 486,
      valueColor: "text-[#2563EB]",
      statusValue: "All",
      clickable: true,
      isActive: !activeStatus || activeStatus === "All",
    },
    {
      id: "today",
      label: "Today",
      value: stats?.today || 18,
      valueColor: "text-[#0F172A]",
      clickable: false,
      isActive: false,
    },
    {
      id: "month",
      label: "This Month",
      value: stats?.thisMonth || 94,
      valueColor: "text-[#0F172A]",
      clickable: false,
      isActive: false,
    },
    {
      id: "year",
      label: "This Year",
      value: stats?.thisYear || 486,
      valueColor: "text-[#0F172A]",
      clickable: false,
      isActive: false,
    },
    {
      id: "closed",
      label: "Closed",
      value: stats?.closed || 312,
      valueColor: "text-[#059669]",
      statusValue: "Closed",
      clickable: true,
      isActive: activeStatus === "Closed",
    },
    {
      id: "pending",
      label: "Pending",
      value: stats?.pending || 174,
      valueColor: "text-[#D97706]",
      statusValue: "Pending",
      clickable: true,
      isActive: activeStatus === "Pending",
    },
  ];

  const handleCardClick = (item) => {
    if (!item.clickable || !onSelectStatus) return;
    if (activeStatus === item.statusValue && item.statusValue !== "All") {
      onSelectStatus("All");
    } else {
      onSelectStatus(item.statusValue);
    }
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 font-['Inter',sans-serif]">
      {statItems.map((item) => (
        <div
          key={item.id}
          onClick={() => handleCardClick(item)}
          role={item.clickable ? "button" : undefined}
          tabIndex={item.clickable ? 0 : undefined}
          onKeyDown={(e) => {
            if (item.clickable && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              handleCardClick(item);
            }
          }}
          className={`rounded-xl p-4 shadow-2xs select-none transition-colors duration-150 border-2 ${
            item.clickable ? "cursor-pointer" : ""
          } ${
            item.isActive
              ? "border-[#2563EB] bg-[#EFF6FF]/30"
              : item.clickable
              ? "border-[#E2E8F0] bg-white hover:border-[#93C5FD] hover:bg-slate-50/50"
              : "border-[#E2E8F0] bg-white"
          }`}
          title={item.clickable ? `Filter by ${item.label}` : undefined}
        >
          <p className="text-[11px] sm:text-xs font-semibold text-[#64748B] select-none">
            {item.label}
          </p>
          <h3 className={`mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight leading-none ${item.valueColor}`}>
            {item.value}
          </h3>
        </div>
      ))}
    </div>
  );
};

export default memo(TicketStatsCards);
