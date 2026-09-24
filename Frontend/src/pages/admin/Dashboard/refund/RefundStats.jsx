import { FileText, CircleCheck, Clock3, Ban } from "lucide-react";

const refundStats = [
  {
    id: 1,
    title: "Total Refund Requests",
    value: 186,
    subtitle: "All time",
    icon: FileText,
    iconColor: "text-[#3B82F6]",
    iconBg: "bg-[#EFF6FF]",
  },
  {
    id: 2,
    title: "Approved Refunds",
    value: 110,
    subtitle: "This month",
    icon: CircleCheck,
    iconColor: "text-[#16C35B]",
    iconBg: "bg-[#EEFCF3]",
  },
  {
    id: 3,
    title: "Pending Requests",
    value: 35,
    subtitle: "Awaiting approval",
    icon: Clock3,
    iconColor: "text-[#FF7100]",
    iconBg: "bg-[#FFF7ED]",
  },
  {
    id: 4,
    title: "Rejected Refunds",
    value: 41,
    subtitle: "This month",
    icon: Ban,
    iconColor: "text-[#A855F7]",
    iconBg: "bg-[#FAF5FF]",
  },
];

const RefundStats = () => {
  
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
      {refundStats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            className="flex h-[120px] w-full items-center gap-5 rounded-[12px] border border-[#E5E7EB] bg-white px-5 py-2 shadow-[0_1px_2px_0px_#0000000D] sm:min-h-[165px] sm:px-6 lg:h-[120px] lg:min-h-0 lg:gap-6"
          >
            <div
              className={`flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[10px] ${item.iconBg}`}
            >
              <Icon
                className={`h-[20px] w-[20px] ${item.iconColor}`}
                strokeWidth={2.2}
              />
            </div>

            <div className="min-w-0">
              <h3 className="max-w-[190px] text-[12px] font-medium leading-[20px] text-[#687386] sm:text-[20px] lg:text-[14px]">
                {item.title}
              </h3>

              <p className="mt-[2px] text-[24px] font-bold leading-[26px] text-[#111827]">
                {item.value}
              </p>

              <p className="mt-[2px] text-[12px] leading-[26px] text-[#9AA3B2]">
                {item.subtitle}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RefundStats;