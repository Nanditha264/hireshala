import { Ticket, Check, Clock3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
const SupportTickets = () => {
  const navigate = useNavigate();
  const tickets = [
    {
      label: "Total Tickets",
      value: 145,
      icon: Ticket,
      iconBg: "bg-[#C9DDFC]",
      iconColor: "text-[#2F5BEA]",
    },
    {
      label: "Resolved",
      value: 110,
      icon: Check,
      iconBg: "bg-[#BFF1D6]",
      iconColor: "text-[#0DB765]",
    },
    {
      label: "Pending",
      value: 35,
      icon: Clock3,
      iconBg: "bg-[#F8E4C5]",
      iconColor: "text-[#F04424]",
    },
  ];

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => navigate("/admin/dashboard/support-tickets")}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate("/admin/dashboard/support-tickets");
        }
      }}
      className="w-full rounded-[20px] bg-white px-4.5 py-5 shadow-[0_4px_4px_0px_#00000040] mt-3 mb-4 pb-3 cursor-pointer"
    >
      {/* Title */}
      <h2 className="mb-4.5 text-[16px] font-medium leading-6 text-[#000000]">
        Support Tickets
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
        {tickets.map((ticket) => {
          const Icon = ticket.icon;

          return (
            <div
              key={ticket.label}
              className="flex   items-center rounded-2xl  border-2 border-[#EEEEEE] bg-white px-3 py-5 mb-4 "
            >
              {/* Icon */}
              <div
                className={`flex h-12 w-12 lg:h-10 lg:w-10 shrink-0 items-center justify-center lg:rounded-[10px] rounded-[17px] ${ticket.iconBg}`}
              >
                <Icon
                  strokeWidth={2.8}
                  className={`h-7 w-7 sm:h-8 sm:w-8 md:h-5 md:w-5 ${ticket.iconColor}`}
                />
              </div>

              {/* Text */}
              <div className="ml-5 lg:ml-4">
                <p className="whitespace-nowrap text-[16px] lg:text-[12px] font-medium leading-5 text-[#7C889B] mb-1 lg:mb-0">
                  {ticket.label}
                </p>

                <p className="  text-[18px] font-medium lg:text-[17px] leading-5 text-[#111111]">
                  {ticket.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SupportTickets;