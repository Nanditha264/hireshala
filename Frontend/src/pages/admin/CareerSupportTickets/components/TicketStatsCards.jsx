import { memo } from "react";
import { Ticket, Sun, Calendar, Archive, Check, Clock } from "lucide-react";

const TicketStatsCards = ({ stats }) => {
  const statItems = [
    {
      id: "total",
      label: "Total Tickets",
      value: stats?.totalTickets || 486,
      icon: Ticket,
      valueColor: "text-[#2563EB]",
    },
    {
      id: "today",
      label: "Today",
      value: stats?.today || 18,
      icon: Sun,
      valueColor: "text-[#0F172A]",
    },
    {
      id: "month",
      label: "This Month",
      value: stats?.thisMonth || 94,
      icon: Calendar,
      valueColor: "text-[#0F172A]",
    },
    {
      id: "year",
      label: "This Year",
      value: stats?.thisYear || 486,

      valueColor: "text-[#0F172A]",
    },
    {
      id: "closed",
      label: "Closed",
      value: stats?.closed || 312,

      valueColor: "text-[#0F172A]",
    },
    {
      id: "pending",
      label: "Pending",
      value: stats?.pending || 174,

      valueColor: "text-[#0F172A]",
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 font-['Inter',sans-serif]">
      {statItems.map((item) => {
        const IconComponent = item.icon;
        return (
          <div
            key={item.id}
            className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex items-center justify-between shadow-2xs hover:shadow-xs transition-all"
          >
            <div>
              <p className="text-[11px] sm:text-xs font-semibold text-[#64748B] select-none">
                {item.label}
              </p>
              <h3 className={`mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight leading-none ${item.valueColor}`}>
                {item.value}
              </h3>
            </div>

          </div>
        );
      })}
    </div>
  );
};

export default memo(TicketStatsCards);

