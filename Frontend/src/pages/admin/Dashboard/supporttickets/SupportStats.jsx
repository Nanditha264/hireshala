import { useMemo } from "react";
import { Ticket, CheckCircle2, Clock3 } from "lucide-react";
import ticketData from "../data/ticketData";

const SupportStats = () => {
  const stats = useMemo(() => {
    const total = ticketData.length;
    const resolved = ticketData.filter((ticket) => ticket.status === "Resolved").length;
    const pending = ticketData.filter((ticket) => ticket.status === "Pending").length;

    return [
      { title: "Total Tickets", value: total, icon: Ticket, iconClass: "bg-[#EAF2FF] text-[#2563EB]" },
      { title: "Resolved", value: resolved, icon: CheckCircle2, iconClass: "bg-[#EAFBF1] text-[#16A34A]" },
      { title: "Pending", value: pending, icon: Clock3, iconClass: "bg-[#FFF4E8] text-[#F97316]" },
    ];
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div key={stat.title} className="flex items-center gap-5 rounded-[16px] border border-[#E5EAF2] bg-white px-6 py-5 shadow-[0_1px_4px_0px_#10245112]">
            <div className={`flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[10px] ${stat.iconClass}`}>
              <Icon size={32} strokeWidth={2} />
            </div>

            <div>
              <p className="text-[12px] font-medium text-[#64748B]">{stat.title}</p>
              <p className="mt-1 text-[26px] font-bold leading-none text-[#102451]">{stat.value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SupportStats;